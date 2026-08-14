// ============================================================================
// ResumeForge — Master Resume JSON Schema
// Shared between client and server. This is the single source of truth.
// ============================================================================

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------
export interface ContactInfo {
  fullName: string;
  email: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
}

// ---------------------------------------------------------------------------
// Experience
// ---------------------------------------------------------------------------
export interface ExperienceEntry {
  id: string;
  company: string;
  title: string;
  location?: string;
  startDate: string;
  endDate?: string; // undefined | "" = "Present"
  bullets: string[];
}

// ---------------------------------------------------------------------------
// Education
// ---------------------------------------------------------------------------
export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  graduationDate?: string;
  gpa?: string;
  honors?: string[];
}

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------
export interface SkillCategory {
  id: string;
  category: string; // e.g. "Programming Languages", "Frameworks"
  items: string[];
}

// ---------------------------------------------------------------------------
// Certifications
// ---------------------------------------------------------------------------
export interface CertificationEntry {
  id: string;
  name: string;
  issuer?: string;
  date?: string;
}

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------
export interface ProjectEntry {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  url?: string;
  bullets: string[];
}

// ---------------------------------------------------------------------------
// Complete Resume
// ---------------------------------------------------------------------------
export interface ResumeData {
  contact: ContactInfo;
  summary: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skills: SkillCategory[];
  certifications: CertificationEntry[];
  projects: ProjectEntry[];
}

// ---------------------------------------------------------------------------
// API Response Types
// ---------------------------------------------------------------------------

/** Part 4 — ATS Score */
export interface ATSScoreResult {
  overallScore: number; // 0–100
  keywordMatch: {
    found: string[];
    missing: string[];
    score: number;
  };
  formatting: {
    issues: string[];
    score: number;
  };
  impact: {
    strong: string[];
    weak: string[];
    score: number;
  };
  suggestions: string[];
}

/** Part 3 — Tailor */
export interface TailoringNote {
  section: string;
  change: string;
  reason: string;
}

export interface TailorResult {
  tailoredResume: ResumeData;
  tailoringNotes: TailoringNote[];
}

/** Part 5 — Cover Letter */
export interface CoverLetterResult {
  coverLetter: string;
  paragraphs: string[];
}

// ---------------------------------------------------------------------------
// Template IDs
// ---------------------------------------------------------------------------
export type TemplateId = 'professional' | 'modern' | 'minimal';

// ---------------------------------------------------------------------------
// API Request Bodies
// ---------------------------------------------------------------------------

export interface ExtractRequest {
  rawText?: string;
  // file upload handled by multer, not in JSON body
}

export interface GenerateRequest {
  resume: ResumeData;
  instructions?: string;
}

export interface TailorRequest {
  resume: ResumeData;
  jobDescription: string;
}

export interface ATSScoreRequest {
  resume: ResumeData;
  jobDescription: string;
}

export interface CoverLetterRequest {
  resume: ResumeData;
  jobDescription: string;
  companyName: string;
  tone?: 'professional' | 'enthusiastic' | 'conversational';
}

export interface ExportRequest {
  resume: ResumeData;
  templateId: TemplateId;
}
