import AssessmentResult from '../models/AssessmentResult.js';
import Career from '../models/Career.js';
import { generateAiCareerRanking } from './openRouterService.js';
import { mockCareers } from '../../src/data/mockCareerData.js';

const FIELD_KEYS = [
  'currentRole',
  'topSkills',
  'softSkills',
  'interests',
  'values',
  'shortTermGoals',
  'longTermVision',
  'challenges',
  'learningStyle',
  'compensation',
  'environment',
  'culture',
  'leadership',
  'location',
  'hobbies'
];

function normalizeAssessment(rawAssessment = {}) {
  const normalized = {};

  for (const key of FIELD_KEYS) {
    normalized[key] = typeof rawAssessment[key] === 'string' ? rawAssessment[key].trim() : '';
  }

  return normalized;
}

export async function seedCareersIfEmpty() {
  const total = await Career.estimatedDocumentCount();
  if (total > 0) return;
  await Career.insertMany(mockCareers);
}

export async function fetchAllCareers() {
  return Career.find().sort({ compatibilityScore: -1 }).lean();
}

export async function fetchCareerById(careerId) {
  return Career.findOne({ id: careerId }).lean();
}

export async function fetchCareerComparison() {
  const careers = await Career.find().sort({ compatibilityScore: -1 }).limit(3).lean();

  if (!careers.length) return [];

  const [a, b, c] = careers;
  const cols = [a, b, c].filter(Boolean);

  const row = (metric, getter) => {
    const out = { metric };
    for (const career of cols) {
      out[career.title] = getter(career);
    }
    return out;
  };

  return [
    row('Median Salary', (career) => career.salaryInsights?.usMedian || 'N/A'),
    row('Growth Outlook', (career) => career.growthOutlook || 'N/A'),
    row('Top Required Skill', (career) => career.requiredSkills?.[0] || 'N/A')
  ];
}

export async function getRecommendationsForAssessment(rawAssessment) {
  const assessment = normalizeAssessment(rawAssessment);

  const aiResponse = await generateAiCareerRanking(assessment);
  const rankedCareers = aiResponse.recommendations;

  await Promise.all(
    rankedCareers.map((career) =>
      Career.findOneAndUpdate({ id: career.id }, career, {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true
      })
    )
  );

  await AssessmentResult.create({
    assessment,
    recommendations: rankedCareers.map((career) => ({
      careerId: career.id,
      compatibilityScore: career.compatibilityScore,
      reason: career.aiReason || ''
    })),
    narrative: aiResponse.narrative || '',
    detailedAnalysis: aiResponse.detailedAnalysis || '',
    aiMeta: {
      model: aiResponse.model,
      usedReasoning: aiResponse.usedReasoning,
      parseSuccess: aiResponse.parseSuccess
    }
  });

  return {
    timestamp: new Date().toISOString(),
    data: rankedCareers,
    aiMeta: {
      model: aiResponse.model,
      usedReasoning: aiResponse.usedReasoning,
      parseSuccess: aiResponse.parseSuccess,
      skipped: false
    },
    narrative: aiResponse.narrative || '',
    detailedAnalysis: aiResponse.detailedAnalysis || ''
  };
}
