import { Router } from 'express';
import { generateStructured } from '../lib/gemini.js';
import { resumeSchema } from '../schemas/resumeSchema.js';
import { ResumeData } from '../../../shared/types/resume.js';

const router = Router();

/**
 * POST /api/extract
 * Part 1: Extracts structured resume data from raw text or OCR.
 * 
 * Rules: Never let the model invent employers, dates, titles, or skills 
 * the user didn't provide.
 */
router.post('/', async (req, res) => {
  try {
    const { rawText } = req.body;

    if (!rawText) {
      return res.status(400).json({ error: 'rawText is required' });
    }

    const systemInstruction = `You are an expert ATS (Applicant Tracking System) parser.
Your task is to extract structured resume data from the provided text.

CRITICAL RULES - READ CAREFULLY:
1. NO FABRICATION: Do NOT invent, hallucinate, or guess any information. 
2. Do not invent employers, dates, job titles, or skills that are not explicitly stated in the text.
3. If a section is missing from the text (e.g., no certifications), return an empty array for that section.
4. For ID fields, generate a short random alphanumeric string (e.g. "exp1", "edu1").
5. Format dates consistently where possible, but do not invent dates. Use "" for present if endDate is missing but it is current.
6. Clean up messy formatting and typos, but retain the original meaning.`;

    const prompt = `Extract the resume data from the following text:\n\n${rawText}`;

    console.log('Calling Gemini API to extract resume data...');
    
    const extractedData = await generateStructured<ResumeData>(
      systemInstruction,
      prompt,
      resumeSchema
    );

    return res.json(extractedData);
  } catch (error) {
    console.error('Error in /api/extract:', error);
    return res.status(500).json({ error: 'Failed to extract resume data' });
  }
});

export default router;
