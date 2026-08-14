import express from 'express';
import cors from 'cors';

import extractRouter from './routes/extract.js';
import generateRouter from './routes/generate.js';
import atsScoreRouter from './routes/ats-score.js';
import coverLetterRouter from './routes/cover-letter.js';
import exportRouter from './routes/export.js';

const app = express();

// Middleware
const allowedOrigin = process.env.FRONTEND_URL || 'http://localhost:5173';
app.use(cors({ origin: allowedOrigin }));
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'ResumeForge API is running',
    });
});

// API routes
app.use('/api/extract', extractRouter);
app.use('/api/generate', generateRouter);
app.use('/api/ats-score', atsScoreRouter);
app.use('/api/cover-letter', coverLetterRouter);
app.use('/api/export', exportRouter);

export default app;