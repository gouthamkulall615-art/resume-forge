import { Router } from 'express';
import { generateStructured, Type } from '../lib/gemini.js';
import { ATSScoreResult } from '../../../shared/types/resume.js';

const router = Router();

const atsScoreSchema = {
  type: Type.OBJECT,
  properties: {
    overallScore: { type: Type.INTEGER },
    keywordMatch: {
      type: Type.OBJECT,
      properties: {
        found: { type: Type.ARRAY, items: { type: Type.STRING } },
        missing: { type: Type.ARRAY, items: { type: Type.STRING } },
        score: { type: Type.INTEGER },
      },
      required: ['found', 'missing', 'score'],
    },
    formatting: {
      type: Type.OBJECT,
      properties: {
        issues: { type: Type.ARRAY, items: { type: Type.STRING } },
        score: { type: Type.INTEGER },
      },
      required: ['issues', 'score'],
    },
    impact: {
      type: Type.OBJECT,
      properties: {
        strong: { type: Type.ARRAY, items: { type: Type.STRING } },
        weak: { type: Type.ARRAY, items: { type: Type.STRING } },
        score: { type: Type.INTEGER },
      },
      required: ['strong', 'weak', 'score'],
    },
    suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ['overallScore', 'keywordMatch', 'formatting', 'impact', 'suggestions'],
};

/**
 * POST /api/ats-score
 * Part 4: ATS Score evaluator
 */
router.post('/', async (req, res) => {
  try {
    const { resume, jobDescription } = req.body;

    if (!resume || !jobDescription) {
      return res.status(400).json({ error: 'resume and jobDescription are required' });
    }

    const systemInstruction = `You are a strict and analytical Applicant Tracking System (ATS).
Your task is to score a resume against a job description.
Be critical but fair. Provide specific keywords found/missing, formatting issues (based on standard ATS parsability logic), and impact of bullet points (metrics vs tasks).
Provide concrete suggestions for improvement. Output a valid score between 0 and 100.`;

    const prompt = `JOB DESCRIPTION:\n${jobDescription}\n\nRESUME DATA:\n${JSON.stringify(resume, null, 2)}\n\nPlease provide a detailed ATS score analysis.`;

    console.log('Calling Gemini API for ATS Score...');
    
    const result = await generateStructured<ATSScoreResult>(
      systemInstruction,
      prompt,
      atsScoreSchema
    );

    return res.json(result);
  } catch (error) {
    console.error('Error in /api/ats-score:', error);
    return res.status(500).json({ error: 'Failed to calculate ATS score' });
  }
});

export default router;
