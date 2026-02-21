import { Router } from 'express';
import { getCareers, getCareerDetails, getComparison, postRecommendations } from '../controllers/careerController.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

router.get('/careers', getCareers);
router.get('/careers/comparison', getComparison);
router.get('/careers/:careerId', getCareerDetails);
router.post('/recommendations', postRecommendations);

export default router;
