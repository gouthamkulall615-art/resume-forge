import { Router } from 'express';
import { generateStructured, Type } from '../lib/gemini.js';
import { CoverLetterResult } from '../../../shared/types/resume.js';

const router = Router();

const coverLetterSchema = {
  type: Type.OBJECT,
  properties: {
    coverLetter: { type: Type.STRING },
    paragraphs: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ['coverLetter', 'paragraphs'],
};

/**
 * POST /api/cover-letter
 * Part 5: Generate a Cover Letter
 */
router.post('/', async (req, res) => {
  try {
    const { resume, jobDescription, companyName, tone = 'professional' } = req.body;

    if (!resume || !jobDescription || !companyName) {
      return res.status(400).json({ error: 'resume, jobDescription, and companyName are required' });
    }

    const systemInstruction = `You are an expert career coach helping a client write a highly effective cover letter.

CRITICAL RULES - READ CAREFULLY:
1. NO FABRICATION: Do NOT invent, hallucinate, or guess any information.
2. Only reference experiences, skills, and achievements present in the resume data.
3. Tailor the content specifically to the job description and the company name provided.
4. Keep the tone as requested (e.g., ${tone}).
5. Structure the letter with a strong opening, body paragraphs highlighting fit, and a professional closing.
6. Provide the full text as well as an array of the paragraphs for easier frontend rendering.`;

    const prompt = `COMPANY: ${companyName}\nTONE: ${tone}\n\nJOB DESCRIPTION:\n${jobDescription}\n\nRESUME DATA:\n${JSON.stringify(resume, null, 2)}\n\nPlease generate the cover letter.`;

    console.log('Calling Gemini API to generate Cover Letter...');
    
    const result = await generateStructured<CoverLetterResult>(
      systemInstruction,
      prompt,
      coverLetterSchema
    );

    return res.json(result);
  } catch (error) {
    console.error('Error in /api/cover-letter:', error);
    return res.status(500).json({ error: 'Failed to generate cover letter' });
  }
});

export default router;
