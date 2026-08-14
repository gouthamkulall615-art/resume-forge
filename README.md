

# ResumeForge

> An AI-powered resume engineering platform for creating, analyzing, and improving professional resumes.

ResumeForge combines a structured resume editor, AI-powered content processing, ATS analysis, cover-letter generation, and server-side PDF generation into a single full-stack application.

The project is designed around one principle: **AI should improve and structure the information provided by the user without fabricating qualifications, experience, or achievements.**

---

## Overview

Creating a strong resume is more than formatting text. A resume needs to be:

- Well structured
- Easy for ATS systems to parse
- Relevant to the target role
- Concise and impact-oriented
- Professionally formatted

ResumeForge addresses these requirements through a combination of deterministic application logic and AI-powered analysis.

Users can provide their resume information, let AI structure and improve it, edit the generated content through an interactive editor, analyze ATS compatibility, generate a tailored cover letter, and export the final resume as a PDF.

---

## Key Features

### AI-Powered Resume Extraction

Users can provide unstructured resume text or notes and have the information converted into structured resume data.

The AI extracts information such as:

- Contact information
- Professional summary
- Work experience
- Education
- Projects
- Skills
- Certifications
- Achievements
- Interests

The extraction process uses a strict response schema to ensure that the generated data matches the application's expected structure.

---

### Interactive Resume Builder

ResumeForge provides a complete resume editing environment with support for:

- Contact information
- Professional summary
- Experience
- Education
- Projects
- Skills
- Certifications
- Achievements
- Interests

Changes are reflected immediately in the resume preview.

The editor and preview operate from the same centralized React state, keeping the displayed resume synchronized with the user's input.

---

### AI Bullet Point Enhancement

Weak or generic resume bullet points can be rewritten using AI into clearer, impact-oriented statements.

The system is instructed to improve the wording while avoiding fabricated information.

---

### Hybrid ATS Analysis

ResumeForge combines deterministic validation with AI-based analysis.

The system evaluates:

- Resume structure
- Required information
- Missing fields
- Keyword alignment
- Job-description relevance
- ATS parsing considerations

The result includes:

- ATS score
- Keyword match percentage
- Identified issues
- Actionable recommendations

The architecture intentionally combines traditional programmatic checks with semantic AI analysis rather than relying entirely on an LLM.

---

### AI Cover Letter Generation

Users can generate a job-specific cover letter using:

- Resume information
- Target job description
- Company name
- Preferred tone

Supported tones include:

- Professional
- Enthusiastic
- Conversational

The AI is instructed to use achievements directly from the supplied resume and avoid inventing experience or qualifications.

---

### Server-Side PDF Export

The final resume can be exported as a PDF.

The export pipeline uses:

```text
Resume Data
     ↓
Handlebars Template
     ↓
Generated HTML
     ↓
Puppeteer
     ↓
PDF Buffer
     ↓
Client Download
````

This approach allows the server to generate a consistently styled document rather than relying on browser-side screenshot or canvas-based PDF generation.

---

### Modern Responsive UI

The application includes:

* Light and dark themes
* Responsive layouts
* Animated page transitions
* Interactive hover states
* Sticky navigation
* Mobile navigation
* Loading states
* Error states
* Empty states
* Reduced-motion support

The landing page uses Framer Motion and custom CSS animations to provide a modern SaaS-style interface without relying on a large component library.

---

# Architecture

ResumeForge follows a decoupled client-server architecture.

```text
┌───────────────────────────────────────────────────────────┐
│                       React Frontend                      │
│                                                           │
│  Landing Page                                             │
│  Resume Builder                                           │
│  ATS Analyzer                                             │
│  Cover Letter                                             │
│  Resume Preview                                           │
│                                                           │
│                  React Context                            │
└───────────────────────────┬───────────────────────────────┘
                            │
                            │ REST API / JSON
                            ▼
┌───────────────────────────────────────────────────────────┐
│                    Express Backend                        │
│                                                           │
│  /api/extract                                             │
│  /api/generate                                             │
│  /api/ats-score                                            │
│  /api/cover-letter                                         │
│  /api/export/pdf                                           │
│                                                           │
└───────────────┬───────────────────────┬───────────────────┘
                │                       │
                │                       │
                ▼                       ▼
┌──────────────────────────┐   ┌────────────────────────────┐
│     Gemini Service       │   │     PDF Generation         │
│                          │   │                            │
│  Google Gemini API       │   │  Handlebars                │
│  Structured JSON         │   │       ↓                    │
│  Response Schemas        │   │  Generated HTML            │
│  System Instructions     │   │       ↓                    │
└──────────────┬───────────┘   │  Puppeteer                 │
               │               │       ↓                    │
               ▼               │  PDF Buffer                │
      Structured Response      └────────────────────────────┘
               │
               ▼
┌───────────────────────────────────────────────────────────┐
│                    React Resume State                     │
│                                                           │
│  ResumeData                                               │
│  Preview                                                  │
│  Editor                                                   │
└───────────────────────────────────────────────────────────┘
```

## AI Request Flow

AI-powered operations follow a centralized processing pattern:

```text
User Input
    ↓
React Frontend
    ↓
Express API Route
    ↓
generateStructured()
    ↓
Google Gemini API
    ↓
Schema-Constrained JSON
    ↓
TypeScript Object
    ↓
React Context
    ↓
UI Update
```

Centralizing AI calls in `generateStructured()` allows the application to maintain consistent structured-output behavior across multiple AI features.

---

# Structured AI Output

One of the key technical decisions in ResumeForge is the use of schema-constrained AI responses.

Instead of asking the model for arbitrary text and attempting to parse it afterward, the backend provides a response schema and requests JSON output.

```text
Gemini Prompt
     +
System Instructions
     +
Response Schema
     ↓
Structured JSON
     ↓
TypeScript Data Model
```

This reduces the dependency on fragile parsing techniques such as:

* Regular expressions
* Markdown parsing
* Manually extracting fields from generated text

The schema mirrors the shared TypeScript resume interfaces used by the application.

---

# Anti-Hallucination Design

Resume generation tools have a significant risk: an AI model can accidentally invent information.

ResumeForge addresses this through explicit system instructions.

The AI is instructed not to:

* Invent companies
* Invent job titles
* Invent dates
* Invent achievements
* Invent metrics
* Invent skills
* Add unsupported qualifications

The intended behavior is:

```text
User Information
      ↓
AI
      ↓
Structure / Rewrite / Analyze
      ↓
Preserve Original Facts
```

rather than:

```text
User Information
      ↓
AI
      ↓
Generate New Facts
```

This makes the AI function primarily as a **structuring and improvement layer**, rather than a source of fictional resume information.

---

# Hybrid ATS Architecture

The ATS analyzer does not rely exclusively on AI.

It combines two layers:

```text
                 Resume Data
                     │
          ┌──────────┴──────────┐
          ▼                     ▼
Deterministic Validation    Gemini Analysis
          │                     │
          │                     │
Missing fields             Keyword alignment
Missing dates              Semantic relevance
Structural issues           Job description
          │                     │
          └──────────┬──────────┘
                     ▼
              Final ATS Analysis
                     │
          ┌──────────┴──────────┐
          ▼                     ▼
       ATS Score          Recommendations
```

The deterministic layer handles predictable validation while the AI layer handles semantic analysis.

This hybrid approach provides more control than relying entirely on an LLM.

---

# PDF Export Architecture

ResumeForge generates PDFs on the server.

```text
React Resume State
        ↓
POST /api/export/pdf
        ↓
Express Route
        ↓
Select Handlebars Template
        ↓
Generate HTML
        ↓
Puppeteer
        ↓
Render HTML
        ↓
Generate PDF
        ↓
Return Binary PDF
```

The current backend contains the functional `professional.hbs` template.

---

# Technology Stack

| Layer             | Technology        |
| ----------------- | ----------------- |
| Frontend          | React 19          |
| Language          | TypeScript        |
| Build Tool        | Vite              |
| Styling           | Tailwind CSS v4   |
| Animation         | Framer Motion     |
| Icons             | Lucide React      |
| Backend           | Node.js + Express |
| AI                | Google Gemini API |
| Gemini SDK        | `@google/genai`   |
| AI Output         | JSON Schema       |
| State Management  | React Context     |
| Templates         | Handlebars        |
| PDF Generation    | Puppeteer         |
| API Communication | REST / JSON       |

---

# Project Structure

```text
resume-forge/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── builder/
│   │   │   │   ├── IntakeForm.tsx
│   │   │   │   ├── ResumeEditor.tsx
│   │   │   │   └── ResumePreview.tsx
│   │   │   │
│   │   │   └── layout/
│   │   │
│   │   ├── context/
│   │   │   ├── ResumeContext.tsx
│   │   │   └── ThemeProvider.tsx
│   │   │
│   │   ├── hooks/
│   │   │   └── useResumeApi.ts
│   │   │
│   │   ├── pages/
│   │   │   ├── LandingPage.tsx
│   │   │   ├── BuilderPage.tsx
│   │   │   ├── ATSPage.tsx
│   │   │   └── CoverLetterPage.tsx
│   │   │
│   │   └── ...
│   │
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── lib/
│   │   │   └── gemini.ts
│   │   │
│   │   ├── routes/
│   │   │   ├── extract.ts
│   │   │   ├── generate.ts
│   │   │   ├── ats-score.ts
│   │   │   ├── cover-letter.ts
│   │   │   └── export.ts
│   │   │
│   │   ├── schemas/
│   │   │   └── resumeSchema.ts
│   │   │
│   │   ├── templates/
│   │   │   └── professional.hbs
│   │   │
│   │   └── index.ts
│   │
│   └── package.json
│
├── shared/
│   └── types/
│       └── resume.ts
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

# API Endpoints

| Endpoint                 | Purpose                               |
| ------------------------ | ------------------------------------- |
| `GET /api/health`        | Server health check                   |
| `POST /api/extract`      | Extract structured resume information |
| `POST /api/generate`     | Generate or improve resume content    |
| `POST /api/ats-score`    | Analyze ATS compatibility             |
| `POST /api/cover-letter` | Generate a job-specific cover letter  |
| `POST /api/export/pdf`   | Generate a resume PDF                 |

---

# Getting Started

## Prerequisites

Make sure the following are installed:

* Node.js
* npm
* A Google Gemini API key

---

## Installation

Clone the repository:

```bash
git clone <YOUR_REPOSITORY_URL>
cd resume-forge
```

Install dependencies:

```bash
npm install
```

Install client dependencies:

```bash
cd client
npm install
```

Install server dependencies:

```bash
cd ../server
npm install
```

---

# Environment Variables

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=3001
```

Never commit the real `.env` file.

The repository provides `.env.example` as a reference.

---

# Running the Application

From the project root:

```bash
npm run dev
```

The development setup starts the frontend and backend together.

Typical development URLs:

```text
Frontend:
http://localhost:5173

Backend:
http://localhost:3001
```

The exact ports may depend on the local Vite and server configuration.

---

# Current Limitations

ResumeForge is currently a working project with several planned extensions.

### Document Upload

The UI currently displays PDF/DOCX upload functionality as coming soon.

The current extraction implementation accepts raw text rather than parsing uploaded PDF/DOCX files.

### Multiple Resume Templates

The UI contains template selection, but only the `professional.hbs` backend template is currently implemented.

Additional templates require corresponding Handlebars templates and export support.

### Persistence

Resume data is currently maintained in React state.

There is no database-backed persistence, meaning the current resume state can be lost after a browser refresh.

### Production Hardening

The current development configuration uses permissive CORS and does not include API rate limiting.

Before production deployment, the backend should implement:

* Restricted CORS origins
* API rate limiting
* Strong request validation
* Production environment configuration
* Appropriate Puppeteer deployment configuration

---

# Future Roadmap

Planned improvements include:

* PDF and DOCX resume upload
* Multiple professionally designed resume templates
* Persistent resume storage
* Authentication
* Improved request validation
* API rate limiting
* Production deployment configuration
* Additional resume customization options

---

# Security Considerations

ResumeForge keeps the Gemini API key on the server.

The frontend communicates with the backend through API endpoints rather than directly exposing the Gemini credentials.

```text
Browser
   │
   │ Resume Data
   ▼
Backend
   │
   │ API Key
   ▼
Gemini API
```

The API key should never be placed inside frontend environment variables or committed to Git.

---

# Development Principles

ResumeForge follows several engineering principles:

### Structured AI over Free-form AI

AI responses are constrained using schemas wherever structured data is required.

### Shared Types

Client and server share TypeScript interfaces to reduce inconsistencies between frontend state and backend responses.

### Separation of Concerns

The application separates:

* UI components
* State management
* API routes
* AI services
* Schemas
* Templates
* Shared types

### AI with Guardrails

AI is used to structure, improve, and analyze user-provided information rather than fabricate qualifications.

### Deterministic + AI Processing

Where possible, predictable validation is handled programmatically while semantic tasks are delegated to the AI model.

---

# Why ResumeForge?

ResumeForge is not simply an AI text-generation interface.

The application combines:

1. A structured resume data model
2. Schema-constrained AI responses
3. A centralized AI service layer
4. Interactive resume editing
5. Hybrid ATS analysis
6. Server-side document generation
7. A responsive animated frontend

This creates a complete workflow from raw resume information to an editable, analyzable, and exportable professional document.

---

# Project Status

**Current Status:** Active Development

Core functionality is implemented, including:

* AI resume extraction
* Resume editing
* Live resume preview
* AI content enhancement
* ATS analysis
* Cover-letter generation
* PDF export
* Responsive UI
* Dark/light mode

Several advanced features remain on the roadmap, particularly document uploads, additional templates, persistence, and production hardening.

---

# License

This project is currently intended for educational and portfolio purposes.

Add an appropriate open-source license if the project is intended to be distributed publicly.

---

## Author

**Goutham M**

Computer Science & Engineering Student

Built as a full-stack project exploring modern React development, Node.js APIs, structured LLM integration, document generation, and AI-assisted developer tooling.

```


