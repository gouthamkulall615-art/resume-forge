import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import { generateStructured } from './lib/gemini.js';
// We'll import routes here as we build them

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Set up file uploads
const upload = multer({ dest: 'uploads/' });

import extractRouter from './routes/extract.js';
import generateRouter from './routes/generate.js';
import tailorRouter from './routes/tailor.js';
import atsScoreRouter from './routes/ats-score.js';
import coverLetterRouter from './routes/cover-letter.js';
import exportRouter from './routes/export.js';

// Basic health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'ResumeForge API is running' });
});

// API Routes
app.use('/api/extract', extractRouter);
app.use('/api/generate', generateRouter);
app.use('/api/tailor', tailorRouter);
app.use('/api/ats-score', atsScoreRouter);
app.use('/api/cover-letter', coverLetterRouter);
app.use('/api/export', exportRouter);

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
