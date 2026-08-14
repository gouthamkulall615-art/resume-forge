import { Router } from 'express';
import { generateStructured, Type } from '../lib/gemini.js';
import { resumeSchema } from '../schemas/resumeSchema.js';
import { TailorResult } from '../../../shared/types/resume.js';

const router = Router();

// Schema for TailorResult
const tailorSchema = {
  type: Type.OBJECT,
  properties: {
    matched_keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
    missing_keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
    gap_notes: { type: Type.ARRAY, items: { type: Type.STRING } },
    tailored_resume: resumeSchema,
    bullet_change_log: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          section: { type: Type.STRING },
          before: { type: Type.STRING },
          after: { type: Type.STRING },
          reason: { type: Type.STRING },
        },
        required: ['section', 'before', 'after', 'reason'],
      },
    },
  },
  required: ['matched_keywords', 'missing_keywords', 'gap_notes', 'tailored_resume', 'bullet_change_log'],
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

    const systemInstruction = `You are a career strategist helping a candidate tailor their resume to a
specific job description, without misrepresenting their experience.

Given a candidate's resume JSON and a job description, do the following:

1. Extract the key required/preferred skills, tools, and qualifications from
   the job description.
2. Compare them against the candidate's resume and list which are clearly
   matched, and which are genuinely missing.
3. For matched skills/experience that are underemphasized in the current
   resume wording, rewrite the relevant bullets to surface that alignment
   more clearly — using only facts already present in the resume.
4. For missing skills or qualifications, do NOT add them to the resume or
   pretend the candidate has them. Instead, list them plainly in
   "gap_notes" so the candidate knows what to address (e.g., in a cover
   letter, or by upskilling).
5. Reorder or reprioritize existing bullets/sections if it would better match
   the role, but never fabricate new experience, employers, or skills.
6. Log every bullet you changed in "bullet_change_log" with a short reason,
   so the candidate can see exactly what changed and why.

This is a trust-critical task: a fabricated qualification could cost the
candidate a job offer or their credibility in an interview. When in doubt,
leave the resume unchanged and note the gap instead of inventing a fix.

Output must strictly match the provided JSON schema. No prose outside JSON.`;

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
