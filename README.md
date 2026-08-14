# ResumeForge 🚀

**An AI-Powered Resume Generator built with the Gemini API.**

ResumeForge is a full-stack application that leverages Google's Gemini AI to help users build, enhance, and tailor their resumes to land their dream jobs.

![ResumeForge Hero](https://via.placeholder.com/1200x600?text=ResumeForge)

## Features

- ✨ **Smart Extraction**: Paste messy notes or an old resume. Gemini extracts and structures it perfectly.
- 🪄 **AI Enhancement**: Automatically rewrite weak bullet points into high-impact, action-oriented achievements.
- 🎯 **Job Tailoring**: Paste a job description. The AI rewrites your summary, reorders skills, and aligns your bullets to match the JD keywords perfectly.
- 📊 **ATS Score Checker**: See how well your resume matches a job description in the eyes of an Applicant Tracking System.
- 🖋️ **Cover Letter Generator**: Generate a highly personalized cover letter in seconds.
- 📄 **PDF Export**: Generate pixel-perfect PDF resumes using Handlebars and Puppeteer.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS v4, React Router, Lucide Icons.
- **Backend**: Node.js, Express, TypeScript, Puppeteer, Handlebars.
- **AI**: `@google/genai` SDK (Gemini 2.5 Flash), enforcing **Structured JSON Output** via `responseSchema` for 100% deterministic parsing.

## Getting Started

### Prerequisites
- Node.js (v18+)
- Gemini API Key (get one at [Google AI Studio](https://aistudio.google.com/apikey))

### Installation

1. Clone the repository and install dependencies:
   ```bash
   npm run install:all
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Add your `GEMINI_API_KEY` to the `.env` file.

3. Start the development servers:
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173` and the backend at `http://localhost:3001`.

## AI Architecture Note

This project strictly enforces **No Hallucination** policies. The system instructions for every endpoint (`/extract`, `/generate`, `/tailor`) explicitly forbid the model from inventing dates, employers, job titles, or skills. The AI acts exclusively as an editor, structurer, and aligner, ensuring the user's data remains factually accurate.
