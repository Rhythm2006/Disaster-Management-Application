import cors from 'cors';
import express from 'express';
import careerRoutes from './routes/careerRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import authRoutes from './routes/authRoutes.js';

const app = express();

app.use(
    cors({
        origin: true,
        credentials: true
    })
);
app.use(express.json({ limit: '1mb' }));

app.use('/api', careerRoutes);
app.use('/api', reportRoutes);
app.use('/api', authRoutes);

app.use((error, _req, res, _next) => {
    const message = error instanceof Error ? error.message : 'Unexpected server error';
    res.status(500).json({ message });
});

export default app;
