import { mockCareers, careerComparisons } from '../data/mockCareerData';
import { apiGet, apiPost } from './apiClient';

export async function getCareerRecommendations(assessment) {
  return apiPost('/recommendations', { assessment });
}

export async function getCareerById(careerId) {
  try {
    return await apiGet(`/careers/${careerId}`);
  } catch (_error) {
    const career = mockCareers.find((item) => item.id === careerId) || null;
    return { data: career };
  }
}

export async function getCareerComparison() {
  try {
    return await apiGet('/careers/comparison');
  } catch (_error) {
    return { data: careerComparisons };
  }
}
