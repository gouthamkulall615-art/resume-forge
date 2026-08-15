import express from 'express';
import cors from 'cors';

import extractRouter from './routes/extract.js';
import generateRouter from './routes/generate.js';
import atsScoreRouter from './routes/ats-score.js';
import coverLetterRouter from './routes/cover-letter.js';
import exportRouter from './routes/export.js';

const app = express();

// Middleware — CORS
const allowedOrigins = [
  'http://localhost:5173',
  'https://resume-forge-dusky-beta.vercel.app',
];

// Also allow any origin set via env var (e.g. a preview deploy URL)
if (process.env.FRONTEND_URL) {
  allowedOrigins.push(process.env.FRONTEND_URL);
}

app.use(cors({
  origin(origin, callback) {
    // Allow requests with no origin (server-to-server, curl, health checks)
    if (!origin) return callback(null, true);
    if (
      allowedOrigins.includes(origin) ||
      /\.vercel\.app$/.test(origin)
    ) {
      return callback(null, true);
    }
    return callback(new Error(`CORS: origin ${origin} not allowed`));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
}));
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