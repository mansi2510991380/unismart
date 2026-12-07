# UniSmart – Smart Campus Portal

A modern, responsive SaaS-grade student portal built with **React 19, Vite, React Router DOM, Context API, Redux Toolkit, Axios, Jest, and React Testing Library**.

---

## 1. Key Modules

- **Landing Page (`/`)**: Semantic HTML5, CSS3 Grid & Flexbox, GPU-accelerated animations, responsive mobile drawer.
- **Authentication (`/login`, `/register`)**: Controlled forms with validation, instant Demo Student Login, and `ProtectedRoute` guard.
  > **Academic Security Note:** Authentication uses browser `LocalStorage` for frontend demonstration only—not production security.
- **Dashboard (`/dashboard`)**: Personalized greeting, overall attendance & CGPA KPIs, subject performance bars, today's schedule, pending tasks, and live REST API campus announcements with offline fallback.
- **Student Profile (`/profile`)**: Edit name, roll number, course, semester, section, bio, and upload avatar photo—persisted in `LocalStorage`.
- **Weekly Timetable (`/timetable`)**: Monday–Saturday schedule with automatic current-day highlighting, faculty names, and classroom numbers.
- **Attendance Calculator (`/attendance`)**: Subject-wise attendance, 75% threshold badge, exact classes needed to reach 75% (`3t - 4a`), safe bunk margin, quick Present/Absent buttons, and edit/add subject modals.
- **Academic Progress (`/academics`)**: Interactive marks simulator, automatic 10-point B.Tech grade mapping (`O`, `A+`, `A`, `B+`, `B`, `C`, `F`), real-time SGPA & CGPA calculation, and semester trend chart.
- **Study Planner (`/planner`)**: Full CRUD with modals, debounced search, status filter (`All` / `Pending` / `Completed`), priority/deadline sorting, and pagination.
- **AI Doubt Solver (`/ai-doubt-solver`)**: Chat interface with conversation history, quick prompts, loading indicator, error handling, and safe Demo Mode (no API keys exposed).
- **Productivity Tools (`/productivity`)**:
  - **Focus Timer**: Customizable Pomodoro countdown with Start/Pause/Reset.
  - **File Manager**: Upload files with MIME type & 5 MB size validation.
  - **AI Voice Reader**: Browser `SpeechSynthesis` API text-to-speech with Play & Stop controls.
- **Settings (`/settings`) & 404 (`/not-found`)**: Reset demo defaults or clear `LocalStorage`, plus a custom 404 page.

---

## 2. Installation & Running Locally

```bash
npm install
npm run dev
```

---

## 3. Running Tests (Jest & React Testing Library)

```bash
npm test
```

Tests cover:
- Attendance percentage, 75% threshold, and exact classes-needed calculations (`src/tests/calculations.test.js`)
- Grade, SGPA, and CGPA calculations (`src/tests/calculations.test.js`)
- Login, Registration, Study Planner, and File Upload validation (`src/tests/validators.test.js`)
- Reusable UI components & Study Planner Redux workflow (`src/tests/components.test.jsx`)

---

## 4. Production Build & Deployment

```bash
npm run build
```

- **Netlify**: Deploy the `dist/` folder (`public/_redirects` handles SPA client-side routing).
- **Vercel**: Import the repository (`vercel.json` handles SPA rewrites automatically).
