import { fetchReports, createReport } from '../services/disasterService.js';

export async function getReports(_req, res, next) {
    try {
        const reports = await fetchReports();
        const data = reports.map((r) => ({
            id: r._id.toString(),
            disasterType: r.disasterType,
            severity: r.severity,
            description: r.description || '',
            latitude: r.latitude,
            longitude: r.longitude,
            timestamp: r.createdAt || null,
            confidenceScore: r.confidenceScore || 0,
            credibilityScore: r.credibilityScore || 0,
            panicFlag: Boolean(r.panicFlag),
            aiValidated: Boolean(r.aiValidated),
            clusterCount: r.clusterCount || 0,
            emergingZone: Boolean(r.emergingZone),
            aiSummary: r.aiSummary || '',
            disasterMatch: Boolean(r.disasterMatch)
        }));
        res.json({ data });
    } catch (error) {
        next(error);
    }
}

export async function postReport(req, res, next) {
    try {
        const { disasterType, severity, description, latitude, longitude } = req.body;

        if (!disasterType || latitude == null || longitude == null) {
            return res.status(400).json({ message: 'Missing required fields: disasterType, latitude, longitude' });
        }

        const report = await createReport({
            disasterType,
            severity,
            description,
            latitude,
            longitude,
            userId: req.user?.id || null
        });

        return res.status(201).json({
            id: report._id.toString(),
            disasterType: report.disasterType,
            severity: report.severity,
            description: report.description,
            latitude: report.latitude,
            longitude: report.longitude,
            timestamp: report.createdAt,
            confidenceScore: report.confidenceScore,
            credibilityScore: report.credibilityScore,
            panicFlag: report.panicFlag,
            aiValidated: report.aiValidated,
            clusterCount: report.clusterCount,
            emergingZone: report.emergingZone
        });
    } catch (error) {
        return next(error);
    }
}
