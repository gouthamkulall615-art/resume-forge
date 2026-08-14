import { Router } from 'express';
import { generateStructured, Type } from '../lib/gemini.js';
import { resumeSchema } from '../schemas/resumeSchema.js';
import { ResumeData } from '../../../shared/types/resume.js';

const router = Router();

const bulletsSchema = {
  type: Type.OBJECT,
  properties: {
    bullets: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
  required: ['bullets'],
};

/**
 * POST /api/generate
 * Part 2: Generates, rephrases, or enhances existing resume content.
 */
router.post('/', async (req, res) => {
  try {
    const { resume, bullets, targetRole, instructions } = req.body;

    if (!resume && !bullets) {
      return res.status(400).json({ error: 'Either resume or bullets must be provided' });
    }

    const systemInstruction = `You are an expert resume writer. Rewrite the given resume content following
these rules:

1. Every bullet point should follow an impact-first structure: strong action
   verb + what was done + measurable result, where a result is available
   (e.g., "Reduced page load time by 40% by redesigning the caching layer").
2. Never invent metrics, tools, or outcomes that were not provided or clearly
   implied by the user's input. If no metric exists, write a strong
   qualitative bullet instead of fabricating a number.
3. Eliminate filler phrases ("responsible for," "worked on," "helped with").
4. Use consistent verb tense: present tense for the current role, past tense
   for all previous roles.
5. Keep each bullet to one line where possible, two lines maximum.
6. No first-person pronouns ("I", "my").
7. Write a 2–3 sentence professional summary at the top that reflects the
   target role: ${targetRole || 'Not provided'}, if provided.
8. Preserve every factual detail (company names, dates, titles) exactly as
   given — you are only improving the writing, not the facts.

Output must strictly match the provided JSON schema. No prose outside JSON.`;

    let prompt = '';
    if (resume) {
      prompt = `Here is the current resume data (JSON format):\n${JSON.stringify(resume, null, 2)}`;
    } else {
      prompt = `Here are the bullet points to rewrite:\n${JSON.stringify(bullets, null, 2)}`;
    }
    
    if (instructions) {
      prompt += `\n\nInstructions from user: ${instructions}`;
    }

    console.log('Calling Gemini API to generate/rephrase resume content...');
    
    const schemaToUse = resume ? resumeSchema : bulletsSchema;
    
    const enhancedData = await generateStructured<any>(
      systemInstruction,
      prompt,
      schemaToUse,
      'gemini-2.5-pro',
      0.7
    );

    return res.json(enhancedData);
  } catch (error) {
    console.error('Error in /api/generate:', error);
    return res.status(500).json({ error: 'Failed to generate resume data' });
  }
});

export default router;
