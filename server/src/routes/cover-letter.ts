import { Router } from 'express';
import { generateStructured, Type } from '../lib/gemini.js';
import { CoverLetterResult } from '../../../shared/types/resume.js';

const router = Router();

const coverLetterSchema = {
  type: Type.OBJECT,
  properties: {
    paragraphs: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "The paragraphs of the cover letter.",
    },
  },
  required: ['paragraphs'],
};

/**
 * POST /api/cover-letter
 * Part 5: Generates a highly tailored cover letter.
 */
router.post('/', async (req, res) => {
  try {
    const { resume, jobDescription, companyName, tone } = req.body;

    if (!resume || !jobDescription || !companyName) {
      return res.status(400).json({ error: 'resume, jobDescription, and companyName are required' });
    }

    const systemInstruction = `You are an expert cover letter writer. Using the candidate's resume and the
target job description, write a concise, specific cover letter (3–4 short
paragraphs, under 300 words) that:

1. Opens with genuine interest in the specific role/company, referencing
   something concrete from the job description — not a generic opener.
2. Connects 2–3 of the candidate's strongest, most relevant achievements
   (from their actual resume) to what the role needs.
3. Uses only facts present in the candidate's resume — do not invent
   experience, skills, or accomplishments.
4. Closes with a clear, confident call to action.
5. Avoids clichés ("I am a hard worker," "team player," "passionate about").

Match a ${tone === 'professional' ? 'professional but natural tone — not overly formal, not casual' : tone + ' tone'}.`;

    const prompt = `TARGET COMPANY: ${companyName}\n\nJOB DESCRIPTION:\n${jobDescription}\n\nCANDIDATE RESUME DATA:\n${JSON.stringify(resume, null, 2)}\n\nPlease generate the cover letter.`;

    console.log('Calling Gemini API for Cover Letter...');
    
    // Request an object with an array of paragraphs from the model
    const result = await generateStructured<{ paragraphs: string[] }>(
      systemInstruction,
      prompt,
      coverLetterSchema,
      'gemini-2.5-pro',
      0.7
    );

    // Build the final response object matching what the frontend expects
    const finalResult: CoverLetterResult = {
      coverLetter: result.paragraphs.join('\n\n'),
      paragraphs: result.paragraphs
    };

    return res.json(finalResult);
  } catch (error) {
    console.error('Error in /api/cover-letter:', error);
    return res.status(500).json({ error: 'Failed to generate cover letter' });
  }
});

export default router;
