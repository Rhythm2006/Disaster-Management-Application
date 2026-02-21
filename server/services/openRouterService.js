import { env } from '../config/env.js';
import { safeParseJSON } from '../utils/json.js';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 64);
}

function extractMessageContent(message) {
  const content = message?.content;

  if (typeof content === 'string') return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (typeof part === 'string') return part;
        if (part && typeof part.text === 'string') return part.text;
        return '';
      })
      .join(' ')
      .trim();
  }

  return '';
}

async function callOpenRouter(payload) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const response = await fetch(`${env.openRouterBaseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.openRouterApiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': env.appUrl,
        'X-Title': env.appName
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    const result = await response.json();
    if (!response.ok) {
      const errorText = result?.error?.message || result?.message || response.statusText;
      throw new Error(`OpenRouter request failed: ${errorText}`);
    }

    return result;
  } finally {
    clearTimeout(timeout);
  }
}

function buildAssessmentPrompt(assessment) {
  return [
    'Analyze this person and decide the best careers for them.',
    'You are NOT limited to tech jobs; recommend whatever career family truly fits the profile.',
    'If someone is chef/culinary/hospitality oriented, you should recommend chef/hospitality roles when appropriate.',
    'Input profile:',
    JSON.stringify(assessment, null, 2)
  ].join('\n');
}

function buildFinalJsonPrompt() {
  const schema = {
    recommendations: [
      {
        id: 'career-slug',
        title: 'Career Title',
        compatibilityScore: 85,
        reason: 'One concise sentence tied to profile evidence.',
        summary: '2-3 sentences explaining role fit.',
        requiredSkills: ['Skill 1', 'Skill 2', 'Skill 3', 'Skill 4', 'Skill 5'],
        skillGaps: [
          { skill: 'Skill 1', current: 45, target: 80 },
          { skill: 'Skill 2', current: 55, target: 85 },
          { skill: 'Skill 3', current: 60, target: 88 }
        ],
        salaryInsights: {
          usMedian: '$110,000',
          topPercentile: '$160,000+',
          entryRange: '$70,000 - $90,000'
        },
        growthOutlook: 'One sentence on demand outlook.',
        roadmap: ['Step 1', 'Step 2', 'Step 3', 'Step 4'],
        actionSteps: ['Action 1', 'Action 2', 'Action 3']
      }
    ],
    narrative: '2-3 sentence summary tailored to this user.',
    detailedAnalysis: 'Markdown with headings and bullets grounded in profile evidence.'
  };

  return [
    'Return STRICT JSON only (no markdown outside JSON).',
    'Follow this schema exactly:',
    JSON.stringify(schema, null, 2),
    'Rules:',
    '- Return exactly 3 recommendations sorted by compatibilityScore descending.',
    '- compatibilityScore must be 0..100 and meaningfully different.',
    '- id must be lowercase hyphen slug.',
    '- recommendations should reflect profile fit, not default tech bias.'
  ].join('\n');
}

function normalizeRecommendation(raw) {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Invalid AI recommendation item.');
  }

  const title = String(raw.title || '').trim();
  const summary = String(raw.summary || '').trim();
  const reason = String(raw.reason || '').trim();

  if (!title || !summary) {
    throw new Error('AI response missing required career fields (title/summary).');
  }

  const id = slugify(raw.id || title);
  if (!id) {
    throw new Error('AI response produced an invalid career id.');
  }

  const requiredSkills = Array.isArray(raw.requiredSkills)
    ? raw.requiredSkills.map((value) => String(value || '').trim()).filter(Boolean)
    : [];

  if (requiredSkills.length < 3) {
    throw new Error(`AI response for ${title} has insufficient requiredSkills.`);
  }

  const skillGaps = Array.isArray(raw.skillGaps)
    ? raw.skillGaps
        .map((gap) => ({
          skill: String(gap?.skill || '').trim(),
          current: clamp(Number(gap?.current) || 0, 0, 100),
          target: clamp(Number(gap?.target) || 0, 0, 100)
        }))
        .filter((gap) => gap.skill)
    : [];

  const roadmap = Array.isArray(raw.roadmap) ? raw.roadmap.map((step) => String(step || '').trim()).filter(Boolean) : [];
  const actionSteps = Array.isArray(raw.actionSteps)
    ? raw.actionSteps.map((step) => String(step || '').trim()).filter(Boolean)
    : [];

  if (roadmap.length < 2 || actionSteps.length < 2) {
    throw new Error(`AI response for ${title} has insufficient roadmap/actionSteps.`);
  }

  return {
    id,
    title,
    compatibilityScore: clamp(Number(raw.compatibilityScore) || 0, 0, 100),
    summary,
    requiredSkills,
    skillGaps,
    salaryInsights: {
      usMedian: String(raw.salaryInsights?.usMedian || 'Market-dependent'),
      topPercentile: String(raw.salaryInsights?.topPercentile || 'Market-dependent'),
      entryRange: String(raw.salaryInsights?.entryRange || 'Market-dependent')
    },
    growthOutlook: String(raw.growthOutlook || 'Varies by region and specialization.'),
    roadmap,
    actionSteps,
    aiReason: reason || 'Generated by AI based on your profile details.'
  };
}

function normalizeResponse(parsed) {
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('AI output was not valid JSON.');
  }

  if (!Array.isArray(parsed.recommendations) || parsed.recommendations.length === 0) {
    throw new Error('AI output missing recommendations array.');
  }

  const recommendations = parsed.recommendations
    .map(normalizeRecommendation)
    .sort((a, b) => b.compatibilityScore - a.compatibilityScore)
    .slice(0, 3);

  return {
    recommendations,
    narrative: String(parsed.narrative || '').trim(),
    detailedAnalysis: String(parsed.detailedAnalysis || '').trim()
  };
}

export async function generateAiCareerRanking(assessment) {
  if (!env.openRouterApiKey) {
    throw new Error('Missing OPENROUTER_API_KEY. AI-only mode cannot run without it.');
  }

  const firstPrompt = buildAssessmentPrompt(assessment);

  const firstCall = await callOpenRouter({
    model: env.openRouterModel,
    messages: [
      {
        role: 'user',
        content: firstPrompt
      }
    ],
    reasoning: { enabled: true }
  });

  const firstMessage = firstCall?.choices?.[0]?.message;
  if (!firstMessage) {
    throw new Error('OpenRouter first call returned no assistant message.');
  }

  const assistantMessage = {
    role: 'assistant',
    content: extractMessageContent(firstMessage)
  };

  if (firstMessage.reasoning_details) {
    assistantMessage.reasoning_details = firstMessage.reasoning_details;
  }

  const secondCall = await callOpenRouter({
    model: env.openRouterModel,
    messages: [
      {
        role: 'user',
        content: firstPrompt
      },
      assistantMessage,
      {
        role: 'user',
        content: buildFinalJsonPrompt()
      }
    ]
  });

  const secondMessage = secondCall?.choices?.[0]?.message;
  const rawContent = extractMessageContent(secondMessage);
  const parsed = safeParseJSON(rawContent);

  if (!parsed) {
    throw new Error('OpenRouter second call did not return valid JSON output.');
  }

  const normalized = normalizeResponse(parsed);

  return {
    ...normalized,
    usedReasoning: Boolean(firstMessage.reasoning_details),
    parseSuccess: true,
    model: env.openRouterModel,
    skipped: false
  };
}
