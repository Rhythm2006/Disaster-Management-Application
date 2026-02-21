import Report from '../models/Report.js';
import { env } from '../config/env.js';
import { safeParseJSON } from '../utils/json.js';

const DISASTER_TYPES = new Set(['Flood', 'Earthquake', 'Fire', 'Cyclone']);
const clamp = (value, min, max) => Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));

function haversineKm(lat1, lng1, lat2, lng2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const earthRadiusKm = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return earthRadiusKm * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function confidenceFromCluster(clusterCount) {
    if (clusterCount <= 1) return 20;
    if (clusterCount === 2) return 40;
    if (clusterCount === 3) return 60;
    if (clusterCount === 4) return 75;
    if (clusterCount === 5) return 88;
    return 95;
}

// ── Reverse-geocode to get a city/region name for news search ──
async function reverseGeocode(lat, lng) {
    try {
        const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10&addressdetails=1`;
        const res = await fetch(url, {
            headers: { 'User-Agent': 'DisasterIntelGrid/1.0' }
        });
        const data = await res.json();
        const addr = data?.address || {};
        return addr.city || addr.town || addr.state_district || addr.state || addr.county || 'India';
    } catch {
        return 'India';
    }
}

// ── Fetch recent news from Google News RSS ──
async function fetchRecentNews(disasterType, locationName) {
    try {
        const query = encodeURIComponent(`${disasterType} ${locationName} India`);
        const url = `https://news.google.com/rss/search?q=${query}&hl=en-IN&gl=IN&ceid=IN:en`;

        const res = await fetch(url, {
            headers: { 'User-Agent': 'DisasterIntelGrid/1.0' }
        });
        const xml = await res.text();

        // Simple XML parsing — extract <title> tags from <item> elements
        const items = xml.split('<item>').slice(1, 8); // Take up to 7 recent articles
        const headlines = items
            .map(item => {
                const titleMatch = item.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>/) ||
                    item.match(/<title>(.*?)<\/title>/);
                const dateMatch = item.match(/<pubDate>(.*?)<\/pubDate>/);
                if (!titleMatch) return null;
                const title = titleMatch[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
                const date = dateMatch ? dateMatch[1] : '';
                return { title, date };
            })
            .filter(Boolean);

        return headlines;
    } catch (err) {
        console.warn('[News Search] Failed:', err.message);
        return [];
    }
}

/**
 * Two-call AI validation with LIVE NEWS VERIFICATION.
 *
 * 1. Reverse-geocode the coordinates to get a location name
 * 2. Search Google News for recent headlines about this disaster + location
 * 3. Call 1: Send report + news headlines to AI with reasoning enabled
 * 4. Call 2: Get structured JSON verdict with preserved reasoning_details
 */
async function runAiValidation({ disasterType, severity, description, latitude, longitude }) {
    if (!env.openRouterApiKey) {
        return null;
    }

    const model = env.openRouterModel || 'nvidia/nemotron-3-nano-30b-a3b:free';
    const apiKey = env.openRouterApiKey;

    // Step 1: Get location name
    const locationName = await reverseGeocode(latitude, longitude);
    console.log(`[AI Validation] Location resolved: ${locationName}`);

    // Step 2: Fetch current news
    const newsHeadlines = await fetchRecentNews(disasterType, locationName);
    console.log(`[AI Validation] Found ${newsHeadlines.length} recent news articles`);

    const currentDate = new Date().toLocaleDateString('en-IN', {
        day: 'numeric', month: 'long', year: 'numeric'
    });

    // Build the news context
    let newsContext;
    if (newsHeadlines.length > 0) {
        const headlinesList = newsHeadlines
            .map((h, i) => `  ${i + 1}. "${h.title}" (${h.date})`)
            .join('\n');
        newsContext = `RECENT NEWS SEARCH RESULTS for "${disasterType} ${locationName} India":\n${headlinesList}`;
    } else {
        newsContext = `RECENT NEWS SEARCH RESULTS for "${disasterType} ${locationName} India":\n  ❌ NO recent news articles found about this disaster in this region.`;
    }

    const analysisPrompt = [
        `You are a disaster intelligence verification AI for India.`,
        `Today's date: ${currentDate}`,
        ``,
        `A citizen submitted this disaster report:`,
        `- Disaster type: ${disasterType}`,
        `- Severity: ${severity}/5`,
        `- Description: "${description || 'No description provided'}"`,
        `- Location: ${locationName} (${latitude.toFixed(4)}°N, ${longitude.toFixed(4)}°E)`,
        ``,
        `${newsContext}`,
        ``,
        `CRITICAL INSTRUCTIONS:`,
        `- You MUST cross-reference the report against the news search results above.`,
        `- If there are NO recent news articles confirming this disaster, the report is very likely FALSE.`,
        `- A report claiming a disaster with NO supporting news should get credibility_score of 1-3 (very low).`,
        `- Only give high credibility (7-10) if news headlines clearly confirm the same disaster.`,
        `- If the description contains absurd/impossible claims (aliens, zombies, dinosaurs), it is always false regardless of news.`,
        ``,
        `Think through your reasoning step by step.`
    ].join('\n');

    const MAX_RETRIES = 3;

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
        try {
            // ── CALL 1: Reasoning-enabled analysis ──
            console.log(`[AI Validation] Call 1: reasoning analysis (${model}) — attempt ${attempt}/${MAX_RETRIES}...`);

            let response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    "model": model,
                    "messages": [
                        { "role": "user", "content": analysisPrompt }
                    ],
                    "reasoning": { "enabled": true }
                })
            });

            if (!response.ok) {
                const errText = await response.text();
                throw new Error(`Call 1 HTTP ${response.status}: ${errText.slice(0, 300)}`);
            }

            const result = await response.json();
            response = result.choices[0].message;

            if (!response || typeof response.content !== 'string') {
                throw new Error('Call 1: no assistant message returned');
            }

            console.log('[AI Validation] Call 1 complete. Reasoning preserved.');

            // ── CALL 2: Structured JSON with preserved reasoning ──
            const confirmPrompt = [
                'Based on your analysis and the news search results, return ONLY a valid JSON object:',
                '{',
                '  "disaster_match": true/false,',
                '  "severity_score": 1-5,',
                '  "credibility_score": 1-10,',
                '  "panic_flag": true/false,',
                '  "verdict": "A natural sentence. If no news confirms it say: This appears to be a false report — there are no current news reports of a [disaster type] in [location]. If news confirms say: This report is corroborated by recent news reports and appears credible."',
                '}',
                '',
                'REMEMBER: If the news search returned NO results confirming this disaster, credibility_score MUST be 1-3.',
                'Return ONLY the JSON. No explanations, no markdown, no code fences.'
            ].join('\n');

            const messages = [
                {
                    role: 'user',
                    content: analysisPrompt,
                },
                {
                    role: 'assistant',
                    content: response.content,
                    reasoning_details: response.reasoning_details,
                },
                {
                    role: 'user',
                    content: confirmPrompt,
                },
            ];

            console.log('[AI Validation] Call 2: requesting structured JSON verdict...');

            const response2 = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    "model": model,
                    "messages": messages
                })
            });

            if (!response2.ok) {
                const errText = await response2.text();
                throw new Error(`Call 2 HTTP ${response2.status}: ${errText.slice(0, 300)}`);
            }

            const result2 = await response2.json();
            const content2 = result2?.choices?.[0]?.message?.content;

            if (!content2 || typeof content2 !== 'string') {
                throw new Error('Call 2: response missing content');
            }

            console.log('[AI Validation] Call 2 raw:', content2.slice(0, 400));

            const parsed = safeParseJSON(content2);
            if (!parsed) {
                throw new Error('Could not parse JSON from model output');
            }

            console.log('[AI Validation] ✓ Successfully validated report');

            return {
                disaster_match: Boolean(parsed.disaster_match),
                severity_score: clamp(Number(parsed.severity_score || severity), 1, 5),
                credibility_score: clamp(Number(parsed.credibility_score || 1), 1, 10),
                panic_flag: Boolean(parsed.panic_flag),
                verdict: String(parsed.verdict || parsed.short_summary || '')
            };
        } catch (error) {
            const msg = error?.message || String(error);
            const isRateLimit = msg.includes('429') || msg.includes('rate') || msg.includes('quota');

            if (isRateLimit && attempt < MAX_RETRIES) {
                const waitSec = 25 * attempt;
                console.warn(`[AI Validation] Rate limited — retrying in ${waitSec}s (attempt ${attempt}/${MAX_RETRIES})...`);
                await new Promise((resolve) => setTimeout(resolve, waitSec * 1000));
                continue;
            }

            console.error('[AI Validation] Error:', msg.slice(0, 200));
            throw error;
        }
    }

    return null;
}

export async function processReport(reportDoc) {
    const { disasterType, latitude, longitude, severity, description, createdAt } = reportDoc;

    if (!DISASTER_TYPES.has(disasterType)) return;

    const matchingReports = await Report.find({ disasterType }).limit(500).lean();

    let nearbyCount = 0;
    let nearbyRecentCount = 0;
    const reportTime = createdAt || new Date();

    for (const candidate of matchingReports) {
        if (!Number.isFinite(candidate.latitude) || !Number.isFinite(candidate.longitude)) continue;
        const distanceKm = haversineKm(latitude, longitude, candidate.latitude, candidate.longitude);
        if (distanceKm > 1) continue;

        nearbyCount += 1;

        const candidateTime = candidate.createdAt;
        if (!candidateTime) continue;
        const minutesDelta = Math.abs(reportTime.getTime() - candidateTime.getTime()) / 60000;
        if (minutesDelta <= 10) nearbyRecentCount += 1;
    }

    const clusterCount = nearbyCount;
    const confidenceScore = confidenceFromCluster(clusterCount);
    const emergingZone = nearbyRecentCount > 5;

    let aiResult;
    try {
        aiResult = await runAiValidation({ disasterType, severity, description, latitude, longitude });
    } catch (error) {
        console.error('[AI Validation] ✗ Failed:', error.message);
        await Report.findByIdAndUpdate(reportDoc._id, {
            clusterCount,
            confidenceScore,
            emergingZone,
            aiValidated: false,
            validationError: `ai_error: ${error.message?.slice(0, 100) || 'unknown'}`
        });
        return;
    }

    if (aiResult) {
        await Report.findByIdAndUpdate(reportDoc._id, {
            severity: clamp(aiResult.severity_score, 1, 5),
            credibilityScore: clamp(aiResult.credibility_score, 1, 10),
            panicFlag: aiResult.panic_flag,
            confidenceScore,
            aiValidated: true,
            clusterCount,
            emergingZone,
            aiSummary: aiResult.verdict.slice(0, 300),
            disasterMatch: aiResult.disaster_match,
            validationError: ''
        });
        console.log(`[AI Validation] Report ${reportDoc._id} → validated | credibility: ${aiResult.credibility_score} | match: ${aiResult.disaster_match}`);
        console.log(`[AI Validation] Verdict: ${aiResult.verdict}`);
    } else {
        await Report.findByIdAndUpdate(reportDoc._id, {
            clusterCount,
            confidenceScore,
            emergingZone,
            aiValidated: false,
            validationError: 'no_api_key'
        });
    }
}

export async function fetchReports({ limit: maxResults = 300 } = {}) {
    return Report.find().sort({ createdAt: -1 }).limit(maxResults).lean();
}

export async function createReport(data) {
    const report = await Report.create({
        disasterType: data.disasterType,
        severity: clamp(Number(data.severity || 1), 1, 5),
        description: String(data.description || '').trim().slice(0, 500),
        latitude: Number(data.latitude),
        longitude: Number(data.longitude),
        submittedBy: data.userId || null,
        confidenceScore: 0,
        credibilityScore: 0,
        panicFlag: false,
        aiValidated: false,
        clusterCount: 0,
        emergingZone: false
    });

    processReport(report).catch((err) =>
        console.error('[AI Validation] Background processing error:', err.message)
    );

    return report;
}
