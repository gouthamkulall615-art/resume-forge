import { Router } from 'express';
import { generateStructured, Type } from '../lib/gemini.js';
import { ResumeData, ATSScoreResult } from '../../../shared/types/resume.js';

const router = Router();

const atsScoreSchema = {
  type: Type.OBJECT,
  properties: {
    score: { type: Type.NUMBER },
    structural_issues: { type: Type.ARRAY, items: { type: Type.STRING } },
    keyword_coverage: { type: Type.NUMBER },
    fixes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          issue: { type: Type.STRING },
          why_it_matters: { type: Type.STRING },
          suggested_fix: { type: Type.STRING },
        },
        required: ['issue', 'why_it_matters', 'suggested_fix'],
      },
    },
  },
  required: ['score', 'structural_issues', 'fixes'],
};

// Deterministic structural check
function performStructuralChecks(resume: ResumeData) {
  const issues = [];
  
  if (!resume.contact.email) issues.push('Missing email address.');
  if (!resume.contact.phone) issues.push('Missing phone number.');
  if (!resume.summary || resume.summary.length < 50) issues.push('Professional summary is too short or missing.');
  
  if (!resume.experience || resume.experience.length === 0) {
    issues.push('No work experience listed.');
  } else {
    resume.experience.forEach((exp, idx) => {
      if (!exp.startDate) issues.push(`Missing start date for experience: ${exp.jobTitle || 'Role ' + (idx+1)}`);
      if (exp.bullets.length === 0) issues.push(`No bullet points for experience: ${exp.jobTitle || 'Role ' + (idx+1)}`);
    });
  }

  if (!resume.education || resume.education.length === 0) {
    issues.push('No education listed.');
  }

  return {
    hasStandardSections: !!(resume.experience?.length && resume.education?.length && resume.skills?.length),
    issuesFound: issues
  };
}

/**
 * POST /api/ats-score
 * Part 4: Score resume for ATS compatibility and keyword alignment.
 */
router.post('/', async (req, res) => {
  try {
    const { resume, jobDescription } = req.body;

    if (!resume) {
      return res.status(400).json({ error: 'resume object is required' });
    }

    const structuralChecks = performStructuralChecks(resume);

    const systemInstruction = `You are an ATS (Applicant Tracking System) compatibility reviewer. Given a
resume (and optionally a target job description), evaluate:

1. Keyword coverage: how well the resume's language reflects the terms an ATS
   would be scanning for, based on the job description if provided.
2. Clarity for automated parsing: flag vague section content, inconsistent
   date formats, or missing standard information (contact info, clear job
   titles/dates) that could confuse a parser.

For every issue found, explain briefly why it matters for ATS parsing or
recruiter screening, and give one concrete, specific fix — not generic
advice like "add more keywords." Name the actual keyword or phrase to add
and where.

Output must strictly match the provided JSON schema. No prose outside JSON.`;

    const prompt = `RESUME DATA:\n${JSON.stringify(resume, null, 2)}
    
${jobDescription ? `\nJOB DESCRIPTION:\n${jobDescription}` : ''}

STRUCTURAL CHECK RESULTS (already evaluated by system):
${JSON.stringify(structuralChecks, null, 2)}

Please evaluate keyword coverage and structural clarity based on these inputs.`;

    console.log('Calling Gemini API for ATS Score...');
    
    const result = await generateStructured<ATSScoreResult>(
      systemInstruction,
      prompt,
      atsScoreSchema,
      'gemini-3.6-flash',
      0.3
    );

    return res.json(result);
  } catch (error) {
    console.error('Error in /api/ats-score:', error);
    return res.status(500).json({ error: 'Failed to calculate ATS score' });
  }
});

export default router;
