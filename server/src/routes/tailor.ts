import { Router } from 'express';
import { generateStructured, Type } from '../lib/gemini.js';
import { resumeSchema } from '../schemas/resumeSchema.js';
import { TailorResult } from '../../../shared/types/resume.js';

const router = Router();

// Schema for TailorResult
const tailorSchema = {
  type: Type.OBJECT,
  properties: {
    tailoredResume: resumeSchema,
    tailoringNotes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          section: { type: Type.STRING },
          change: { type: Type.STRING },
          reason: { type: Type.STRING },
        },
        required: ['section', 'change', 'reason'],
      },
    },
  },
  required: ['tailoredResume', 'tailoringNotes'],
};

/**
 * POST /api/tailor
 * Part 3: Tailor a resume to a specific job description.
 */
router.post('/', async (req, res) => {
  try {
    const { resume, jobDescription } = req.body;

    if (!resume || !jobDescription) {
      return res.status(400).json({ error: 'resume and jobDescription are required' });
    }

    const systemInstruction = `You are a world-class executive recruiter and resume tailoring expert.
Your task is to tailor a given resume to a specific job description.

CRITICAL RULES - READ CAREFULLY:
1. NO FABRICATION: Do NOT invent, hallucinate, or guess any information.
2. Do not add employers, dates, job titles, or skills that the user does not possess.
3. You MAY reorder existing skills to put relevant ones first.
4. You MAY rewrite bullet points to highlight relevant experiences using keywords from the job description, BUT only if the original bullet point supports it.
5. You MAY rewrite the professional summary to align with the job description.
6. Provide an array of 'tailoringNotes' explaining the specific changes you made and why (e.g., "Reordered skills to prioritize React as requested in JD").`;

    const prompt = `JOB DESCRIPTION:\n${jobDescription}\n\nCURRENT RESUME DATA:\n${JSON.stringify(resume, null, 2)}\n\nPlease provide the tailored resume and the tailoring notes.`;

    console.log('Calling Gemini API to tailor resume...');
    
    // We use gemini-2.5-pro here for higher reasoning quality if preferred, but flash is default
    const result = await generateStructured<TailorResult>(
      systemInstruction,
      prompt,
      tailorSchema,
      'gemini-2.5-flash' // Could use gemini-2.5-pro
    );

    return res.json(result);
  } catch (error) {
    console.error('Error in /api/tailor:', error);
    return res.status(500).json({ error: 'Failed to tailor resume' });
  }
});

export default router;
