import app from '../server/app.js';
import { connectDatabase } from '../server/config/db.js';
import { validateRequiredEnv } from '../server/config/env.js';
import { seedCareersIfEmpty } from '../server/services/recommendationService.js';

let isConnected = false;

// Connect to MongoDB and seed but only once per cold start to prevent overwhelming connections
async function initDatabase() {
    if (isConnected) return;
    validateRequiredEnv();
    await connectDatabase();
    await seedCareersIfEmpty();
    isConnected = true;
}

export default async function handler(req, res) {
    try {
        await initDatabase();
    } catch (error) {
        console.error('Failed to connect to database in Vercel Function:', error);
        return res.status(500).json({ message: 'Internal Server Error during database initialization' });
    }

    // Vercel serverless functions natively support the Express app adapter
    app(req, res);
}
