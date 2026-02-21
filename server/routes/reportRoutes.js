import { Router } from 'express';
import { getReports, postReport } from '../controllers/reportController.js';
import { optionalAuth } from '../services/authService.js';

const router = Router();

router.get('/reports', getReports);
router.post('/reports', optionalAuth, postReport);

// Geocoding proxy to avoid CORS issues with Nominatim
router.get('/geocode', async (req, res) => {
    const q = req.query.q;
    if (!q || typeof q !== 'string' || q.trim().length < 2) {
        return res.json([]);
    }
    try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&limit=6&countrycodes=in`;
        const response = await fetch(url, {
            headers: { 'User-Agent': 'DisasterIntelGrid/1.0' }
        });
        const data = await response.json();
        res.json(data);
    } catch (err) {
        console.error('Geocode proxy error:', err);
        res.json([]);
    }
});

export default router;
