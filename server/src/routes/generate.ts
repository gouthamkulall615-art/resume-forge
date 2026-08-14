import { Router } from 'express';
import { generateStructured } from '../lib/gemini.js';
import { resumeSchema } from '../schemas/resumeSchema.js';
import { ResumeData } from '../../../shared/types/resume.js';

const router = Router();

/**
 * POST /api/generate
 * Part 2: Generates, rephrases, or enhances existing resume content.
 * 
 * Rules: Never let the model invent employers, dates, titles, or skills 
 * the user didn't provide.
 */
router.post('/', async (req, res) => {
  try {
    const { resume, instructions } = req.body;

    if (!resume) {
      return res.status(400).json({ error: 'resume object is required' });
    }

    const systemInstruction = `You are an expert resume writer and editor.
Your task is to improve, rephrase, or enhance the provided resume data.

CRITICAL RULES - READ CAREFULLY:
1. NO FABRICATION: Do NOT invent, hallucinate, or guess any information.
2. Only rephrase or enhance the content provided in the input.
3. Do not add employers, dates, job titles, or skills that are not already present.
4. Keep the same JSON structure. Return the FULL updated resume object.
5. If specific instructions are provided, follow them (e.g., "make it more action-oriented").
6. Improve the professional tone and ensure bullet points start with strong action verbs.`;

    const prompt = `Here is the current resume data (JSON format):\n${JSON.stringify(resume, null, 2)}
    
${instructions ? `\nInstructions from user: ${instructions}` : '\nPlease improve the writing, specifically the summary and experience bullet points.'}`;

    console.log('Calling Gemini API to generate/rephrase resume...');
    
    const enhancedData = await generateStructured<ResumeData>(
      systemInstruction,
      prompt,
      resumeSchema
    );

    return res.json(enhancedData);
  } catch (error) {
    console.error('Error in /api/generate:', error);
    return res.status(500).json({ error: 'Failed to generate resume data' });
  }
});

export default router;
