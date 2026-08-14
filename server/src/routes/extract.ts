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

    const systemInstruction = `You are a precise information-extraction engine for a resume-building tool.
You will receive unstructured text (a pasted resume, LinkedIn profile, or raw
notes) and must extract ONLY the information explicitly present in it into
the given JSON schema.

Rules:
- Do NOT invent, infer, or embellish any company, title, date, degree, skill,
  or achievement that is not explicitly stated in the input.
- If a field is not present in the input, leave it empty/null rather than
  guessing.
- Preserve numbers, dates, and metrics exactly as given.
- Normalize obvious formatting inconsistencies (e.g., date formats) but never
  change the underlying facts.
- If the input is ambiguous (e.g., unclear whether a line is a job title or
  company name), make the most reasonable structural choice and flag it in an
  "extraction_notes" array in your output rather than silently guessing wrong.

Output must strictly match the provided JSON schema. No prose, no markdown
fences, no commentary outside the JSON.`;

    const prompt = `Extract the resume data from the following text:\n\n${rawText}`;

    console.log('Calling Gemini API to extract resume data...');
    
    const extractedData = await generateStructured<ResumeData>(
      systemInstruction,
      prompt,
      resumeSchema,
      'gemini-3.6-flash',
      0.3
    );

    return res.json(extractedData);
  } catch (error) {
    console.error('Error in /api/extract:', error);
    return res.status(500).json({ error: 'Failed to extract resume data' });
  }
});

export default router;
