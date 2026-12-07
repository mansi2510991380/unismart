import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/landing.css';

const MODULES = [
  {
    id: 'dashboard',
    title: 'Smart Dashboard',
    description:
      'Personalized student overview with attendance, CGPA, upcoming lectures, and pending tasks in one place.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="9" rx="1" />
        <rect x="14" y="3" width="7" height="5" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="16" width="7" height="5" rx="1" />
      </svg>
    ),
  },
  {
    id: 'attendance',
    title: 'Attendance Calculator',
    description:
      'Track subject-wise attendance, check 75% eligibility status, and calculate exact classes needed to stay safe.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    id: 'timetable',
    title: 'Weekly Timetable',
    description:
      'Organized weekly class schedule with faculty names, room numbers, current day highlight, and next-class alerts.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    id: 'academics',
    title: 'Academic Progress',
    description:
      'Analyze subject-wise marks, semester GPA trends, grade calculations, and visual performance charts.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    id: 'planner',
    title: 'Study Planner',
    description:
      'Create, edit, search, and filter study tasks with deadlines and persistent LocalStorage synchronization.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    id: 'ai-doubt',
    title: 'AI Doubt Solver',
    description:
      'Interactive academic assistant with conversation history, loading states, and built-in demo mode.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    id: 'productivity',
    title: 'Focus Timer & Files',
    description:
      'Built-in Pomodoro focus timer alongside a validated academic file manager for notes and assignments.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    id: 'voice',
    title: 'AI Voice & Alerts',
    description:
      'Read study notes aloud with browser SpeechSynthesis and stay on track with smart toast notifications.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
    ),
  },
];

const WORKFLOW_STEPS = [
  {
    step: '1',
    title: 'Semantic Foundation',
    desc: 'Built with clean HTML5 landmarks, CSS3 Grid & Flexbox, and accessible responsive breakpoints.',
  },
  {
    step: '2',
    title: 'Modular React Architecture',
    desc: 'Powered by reusable components, custom hooks, Context API, Redux Toolkit, and lazy-loaded routes.',
  },
  {
    step: '3',
    title: 'Production-Ready Polish',
    desc: '60fps GPU-accelerated animations, zero-lag scrolling, unit tests, and LocalStorage persistence.',
  },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="landing-page">
      {/* Semantic Header & Navigation */}
      <header className="landing-header">
        <nav className="container navbar" aria-label="Primary Navigation">
          <a href="#top" className="brand-logo">
            <span className="brand-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </span>
            <span>UniSmart</span>
          </a>

          <ul className="nav-links">
            <li>
              <a href="#modules" className="nav-link">
                Modules
              </a>
            </li>
            <li>
              <a href="#architecture" className="nav-link">
                Architecture
              </a>
            </li>
            <li>
              <a href="#preview" className="nav-link">
                Live Preview
              </a>
            </li>
          </ul>

          <div className="nav-actions">
            <Link to="/login" className="btn btn-secondary">
              Sign In
            </Link>
            <Link to="/dashboard" className="btn btn-primary">
              Launch Portal
            </Link>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile Drawer */}
        <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#modules" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            Modules
          </a>
          <a href="#architecture" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            Architecture
          </a>
          <a href="#preview" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            Live Preview
          </a>
          <Link to="/login" className="btn btn-secondary" onClick={() => setMobileMenuOpen(false)}>
            Sign In
          </Link>
          <Link to="/dashboard" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)}>
            Launch Portal
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main id="top">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="animate-fade-up">
              <div className="hero-badge">
                <span className="hero-badge-dot" aria-hidden="true" />
                <span>Phase 1 · Smart Campus Portal</span>
              </div>

              <h1 className="hero-title">
                Your entire college semester,{' '}
                <span className="hero-title-accent">organized cleanly.</span>
              </h1>

              <p className="hero-subtitle">
                UniSmart brings attendance tracking, weekly timetables, CGPA analytics,
                study planning, and AI-powered academic tools into one fast, distraction-free
                student workspace.
              </p>

              <div className="hero-cta-group">
                <Link to="/dashboard" className="btn btn-primary btn-lg">
                  Launch Student Portal
                </Link>
                <Link to="/register" className="btn btn-secondary btn-lg">
                  Create Account
                </Link>
              </div>

              <div className="hero-stats">
                <div>
                  <div className="hero-stat-value">75%+</div>
                  <div className="hero-stat-label">Attendance Guard</div>
                </div>
                <div>
                  <div className="hero-stat-value">11</div>
                  <div className="hero-stat-label">Integrated Modules</div>
                </div>
                <div>
                  <div className="hero-stat-value">60fps</div>
                  <div className="hero-stat-label">Smooth SaaS UI</div>
                </div>
              </div>
            </div>

            {/* SaaS Dashboard Preview Card */}
            <aside id="preview" className="hero-preview-card animate-fade-up delay-200" aria-label="Portal Dashboard Preview">
              <div className="preview-topbar">
                <div className="preview-dots" aria-hidden="true">
                  <span className="preview-dot active" />
                  <span className="preview-dot" />
                  <span className="preview-dot" />
                </div>
                <span className="preview-pill">Semester IV · Active</span>
              </div>

              <div className="preview-metrics-grid">
                <div className="preview-mini-card">
                  <div className="preview-mini-label">Overall Attendance</div>
                  <div className="preview-mini-value">82.4%</div>
                  <div className="preview-mini-sub">Above 75% threshold</div>
                </div>
                <div className="preview-mini-card">
                  <div className="preview-mini-label">Current CGPA</div>
                  <div className="preview-mini-value">8.92</div>
                  <div className="preview-mini-sub">+0.18 vs last sem</div>
                </div>
              </div>

              <div className="preview-schedule-box">
                <div className="preview-schedule-header">
                  <span>Next Lecture · Data Structures</span>
                  <span>10:30 AM · Room 304</span>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Weekly Goal Progress: 14 of 17 study tasks completed
                </p>
                <div className="preview-progress-track" role="progressbar" aria-valuenow={82} aria-valuemin={0} aria-valuemax={100}>
                  <div className="preview-progress-fill" />
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Core Modules Section */}
        <section id="modules" className="section modules-section">
          <div className="container">
            <header className="section-header animate-fade-up">
              <span className="section-eyebrow">Campus Suite</span>
              <h2 className="section-title">Everything a B.Tech student needs</h2>
              <p className="section-desc">
                Designed with a calm, professional interface so you can focus on academics
                without clutter.
              </p>
            </header>

            <div className="modules-grid">
              {MODULES.map((mod, index) => (
                <article
                  key={mod.id}
                  className={`module-card animate-fade-up delay-${((index % 4) + 1) * 100}`}
                >
                  <div className="module-icon-wrap">{mod.icon}</div>
                  <h3 className="module-title">{mod.title}</h3>
                  <p className="module-desc">{mod.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Architecture & Engineering Section */}
        <section id="architecture" className="section">
          <div className="container">
            <header className="section-header">
              <span className="section-eyebrow">Front End Engineering II</span>
              <h2 className="section-title">Built step-by-step with modern standards</h2>
              <p className="section-desc">
                Structured across 10 progressive phases—from semantic HTML5 and CSS3 to
                Redux Toolkit, REST APIs, and unit testing.
              </p>
            </header>

            <div className="workflow-grid">
              {WORKFLOW_STEPS.map((item) => (
                <article key={item.step} className="workflow-card">
                  <span className="workflow-step-num">{item.step}</span>
                  <h3 className="workflow-title">{item.title}</h3>
                  <p className="workflow-desc">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Semantic Footer */}
      <footer className="landing-footer">
        <div className="container footer-inner">
          <p className="footer-note">
            © {CURRENT_YEAR} UniSmart – Smart Campus Portal. Built for Front End Engineering-II.
          </p>
          <div className="footer-links">
            <a href="#top">Back to top</a>
            <a href="#modules">Modules</a>
            <a href="#architecture">Architecture</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
