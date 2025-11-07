# Project Summary

A modern, client-side resume builder built with React and TypeScript. Users can upload a resume (PDF/TXT) to extract text locally, auto-fill the editor, edit all sections via forms, preview with multiple templates, export to A4 PDF, and leverage Gemini (Google Generative AI) for AI-powered content generation and ATS-style job match analysis.

---

## Core Features (Implemented)
- **File Upload & Parsing**
  - Drag-and-drop + click-to-upload (PDF/TXT) (cci://src/components/FileUpload.tsx)
  - PDF parsing in-browser via pdfjs-dist with ESM worker and CDN fallback
  - Heuristic resume text parser to extract Personal Info, Skills, Education, Experience, Projects, Achievements (cci://src/utils/resumeParser.ts)
  - Local ATS-style metrics: presence checks, basic keyword matches, improvement suggestions
- **Forms Editor**
  - Controlled forms for all sections: Personal Info, Summary, Skills, Education, Experience, Projects, Achievements
  - CRUD helpers provided by global context (add/update/remove items) (cci://src/contexts/ResumeContext.tsx)
- **AI Assistant (Gemini)**
  - Generate/enhance resume content from current inputs (cci://src/services/AIService.ts)
  - ATS Analysis against a Job Description (paste or upload PDF) showing score, matched/missing keywords, suggestions (cci://src/components/AIAssistantPanel.tsx)
- **Live Preview & Templates**
  - Three templates: Minimal, Modern, Professional (cci://src/components/templates/*.tsx)
  - Dedicated A4 preview container with export flow (cci://src/components/ResumePreview.tsx)
- **PDF Export**
  - Client-side export via html2canvas + jsPDF (cci://src/components/ResumePreview.tsx)
- **State & Persistence**
  - Global state via React Context; auto-persist `resumeData` to localStorage (cci://src/contexts/ResumeContext.tsx)

---

## Tech Stack
- **Runtime & Framework**
  - React 19, TypeScript 5.9, Vite (alias to rolldown-vite@7.1.14) (cci://package.json, cci://vite.config.ts)
- **Styling**
  - Tailwind CSS 4, @tailwindcss/postcss, custom utility CSS (cci://tailwind.config.js, cci://postcss.config.js, cci://src/index.css)
- **AI**
  - @google/generative-ai with model `gemini-2.5-flash` (cci://src/services/AIService.ts, cci://src/config.ts)
- **PDF/Export**
  - pdfjs-dist (parse PDFs), html2canvas, jsPDF (cci://package.json)
- **State**
  - React Context + localStorage (cci://src/contexts/ResumeContext.tsx)
- **Linting**
  - ESLint (typescript-eslint, react-hooks, react-refresh) (cci://eslint.config.js)

Key dependencies (package.json):
- app: @google/generative-ai, pdfjs-dist, html2canvas, jspdf, react, react-dom, lottie-react, react-toastify, axios, @tanstack/react-query, uuid
- dev: @vitejs/plugin-react, tailwindcss, @tailwindcss/postcss, typescript, eslint, types

---

## Project Structure (tree view)
```txt
resume-builder/
├── .env
├── .gitignore
├── README.md
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── public/
│   └── (static assets)
└── src/
    ├── App.css
    ├── App.tsx
    ├── config.ts
    ├── index.css
    ├── main.tsx
    ├── animations/
    │   ├── error.json
    │   ├── success.json
    │   └── upload.json
    ├── assets/
    │   └── react.svg
    ├── components/
    │   ├── AIAssistantPanel.tsx
    │   ├── ATSScanner.tsx
    │   ├── ATSScore.tsx              # empty placeholder
    │   ├── AchievementsForm.tsx
    │   ├── EducationForm.tsx
    │   ├── ExperienceForm.tsx
    │   ├── FileUpload.css
    │   ├── FileUpload.tsx
    │   ├── PersonalInfoForm.tsx
    │   ├── ProjectsForm.tsx
    │   ├── ResumePreview.tsx
    │   ├── SkillsForm.tsx
    │   └── SummaryForm.tsx
    │   └── templates/
    │       ├── BaseTemplate.tsx
    │       ├── MinimalTemplate.tsx
    │       ├── ModernTemplate.tsx
    │       └── ProfessionalTemplate.tsx
    ├── contexts/
    │   └── ResumeContext.tsx
    ├── services/
    │   └── AIService.ts
    ├── types/
    │   ├── ai.ts
    │   ├── pdf-js.d.ts
    │   └── resume.ts
    └── utils/
        └── resumeParser.ts
```

---

## Data Flow & Key Modules
- **Upload → Parse → State**
  - FileUpload (cci://src/components/FileUpload.tsx)
    - Validates file → extracts text (pdfjs for PDF, `File.text()` for TXT)
    - `setResumeText(text)` → `parseResumeText(text)` (cci://src/utils/resumeParser.ts)
    - `setResumeData(parsed)` and displays a local ATS metric with suggestions
- **Global State & AI**
  - ResumeContext (cci://src/contexts/ResumeContext.tsx)
    - Holds `resumeData`, `resumeText`, `activeTemplate`, AI state (`aiLoading`, `aiError`, `generatedAI`, `ats`)
    - CRUD helpers: `addEducation/updateEducation/removeEducation`, `addExperience/updateExperience/removeExperience`, `addProject/updateProject/removeProject`, `addSkill/removeSkill`, `addAchievement/removeAchievement`
    - AI actions: `generateWithAI()` merges AI JSON into `resumeData`; `calculateATS(resumeText, jd)` saves `ats` result
- **AI Assistant & ATS**
  - AIAssistantPanel (cci://src/components/AIAssistantPanel.tsx)
    - JD upload/paste (PDF support) → triggers `calculateATS`
    - Displays ATS score, matched/missing keywords, and optional category breakdown
- **Preview & Export**
  - ResumePreview (cci://src/components/ResumePreview.tsx)
    - Renders selected template based on `activeTemplate`
    - Exports A4 PDF via html2canvas + jsPDF
  - Templates (cci://src/components/templates/*.tsx)
    - Minimal, Modern, Professional render the same `ResumeData` with different styles
- **AI Service**
  - AIService (cci://src/services/AIService.ts)
    - Gemini 2.5 Flash prompts for content generation and ATS scoring
    - Returns JSON-only; fenced-code extraction handled

---

## Data Models
- **ResumeData** (cci://src/types/resume.ts)
  - `personalInfo`: name, email, phone, location, linkedin?, github?, portfolio?
  - `summary: string`
  - `skills: string[]`
  - `education: { id, degree, school, startDate, endDate, description }[]`
  - `experience: { id, jobTitle, company, startDate, endDate, description }[]`
  - `projects: { id, name, description, technologies[], link? }[]`
  - `achievements: string[]`
  - `TemplateType = 'modern' | 'minimal' | 'professional'`
- **AIResumeJSON** (cci://src/types/ai.ts)
  - Structured, AI-generated fields: summary, skills, experience[], education[], achievements[], projects[]
- **ATSResult** (cci://src/types/ai.ts)
  - `ats_score: number`, `keywords_matched: string[]`, `missing_keywords: string[]`, `improvement_suggestions: string[]`, optional `ats_breakdown`

---

## How to Run Locally
1. Create `.env` at project root with:
   ```env
   VITE_GEMINI_API_KEY=your_key
   # optional
   # VITE_API_BASE_URL=http://localhost:3000/api
   # VITE_ENABLE_ANALYTICS=true
   # VITE_DEBUG_MODE=false
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start dev server:
   ```bash
   npm run dev
   # open http://localhost:5173
   ```
4. Build / Preview / Lint:
   ```bash
   npm run build
   npm run preview
   npm run lint
   ```

---

## Gaps, Mismatches & Backlog
- **README mismatches** (cci://README.md)
  - Mentions React Hook Form, React PDF, Framer Motion, Prettier, Husky, Commitlint, and extra scripts (format/type-check) — not present in code/package.json
- **Unused/underused deps** (cci://package.json)
  - `@tanstack/react-query`, `axios`, `react-toastify`, `html2pdf.js`, `lottie-react` (animations JSON exist in `src/animations`, but not wired into components)
- **Incomplete/unused components**
  - `components/ATSScore.tsx` is empty (cci://src/components/ATSScore.tsx)
  - `ATSScanner.tsx` exists but is not used in `App.tsx` (cci://src/components/ATSScanner.tsx, cci://src/App.tsx)
  - App header "Download PDF" button has no handler; working export is inside `ResumePreview` (cci://src/App.tsx, cci://src/components/ResumePreview.tsx)
  - Inline `ATSScore` constant in `App.tsx` is defined but never rendered
- **Styling overlap**
  - Heavy custom utilities in `src/index.css` plus component CSS in `FileUpload.css` alongside Tailwind; potential duplication or overrides (cci://src/index.css, cci://src/components/FileUpload.css)
- **pdf.js worker reliability**
  - Uses ESM worker import with CDN fallback; offline builds may fail without bundling a local worker (cci://src/components/FileUpload.tsx, cci://src/components/AIAssistantPanel.tsx)

Prioritized backlog:
1. Wire App header "Download PDF" to the existing export logic (lift handler or expose via context)
2. Remove or integrate `ATSScanner`; delete empty `ATSScore.tsx`
3. Adopt or remove unused deps; update README to reflect actual stack (React 19, Tailwind 4, no Hook Form/Framer/React PDF)
4. Consolidate styling: prefer Tailwind, move custom utilities into Tailwind layers, reduce duplication
5. Improve export fidelity: fonts, margins, multipage handling
6. Add JSON import/export for resume data; consider backend save (then `axios`/`react-query` become justified)
7. Bundle a local pdf.js worker for offline reliability (Vite worker config)
8. Add lightweight validation and helper tips for better bullet formatting and dates

---

## Security / Privacy Notes
- Resume/JD content is sent to Gemini when using AI features; avoid sending sensitive data
- All parsing runs client-side; no backend storage is present
- API key read from `import.meta.env.VITE_GEMINI_API_KEY`; never commit `.env`

---

## Final Summary
This codebase delivers a functional, client-side resume builder with upload/parse → edit → preview → export, plus Gemini-powered generation and ATS analysis. The architecture is simple and extensible: `FileUpload` → `ResumeContext` → `AIAssistantPanel`/`ResumePreview`, with clean TypeScript models and context-managed state. A short cleanup (dependencies, unused components) and a few UX/linking tweaks will make it production-ready and easier to extend (template customization, persistence, export fidelity).
