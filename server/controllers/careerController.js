import {
  fetchAllCareers,
  fetchCareerById,
  fetchCareerComparison,
  getRecommendationsForAssessment
} from '../services/recommendationService.js';

export async function getCareers(_req, res, next) {
  try {
    const data = await fetchAllCareers();
    res.json({ data });
  } catch (error) {
    next(error);
  }
}

export async function getCareerDetails(req, res, next) {
  try {
    const { careerId } = req.params;
    const data = await fetchCareerById(careerId);

    if (!data) {
      return res.status(404).json({ message: 'Career not found', data: null });
    }

    return res.json({ data });
  } catch (error) {
    return next(error);
  }
}

export async function getComparison(_req, res, next) {
  try {
    const data = await fetchCareerComparison();
    res.json({ data });
  } catch (error) {
    next(error);
  }
}

export async function postRecommendations(req, res, next) {
  try {
    const assessment = req.body?.assessment || {};
    const payload = await getRecommendationsForAssessment(assessment);
    res.json(payload);
  } catch (error) {
    next(error);
  }
}
