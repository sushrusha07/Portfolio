import React, { useState, useEffect, useRef } from 'react';
import './App.css';

/* ─── DATA ─────────────────────────────────────────────────── */
const NAV_LINKS = ['about', 'projects', 'skills', 'experience', 'contact'];

const PROJECTS = [
  {
    id: 1,
    title: 'SaarthiAI',
    subtitle: 'AI-Powered Resume & Portfolio Builder',
    tags: ['React.js', 'Node.js', 'MongoDB', 'OpenAI API'],
    description:
      'AI-driven resume builder with JD-based personalization, real-time portfolio updates, analytics dashboard, and an intelligent job-matching pipeline for recruiter shortlisting.',
    highlights: [
      'OpenAI API integration for personalized JD matching',
      'RESTful APIs + MongoDB schema design',
      'Analytics dashboard with application tracking',
    ],
    github: 'https://github.com/sushrusha07',
    color: '#e8d5a3',
    num: '01',
  },
  {
    id: 2,
    title: 'CodeSync',
    subtitle: 'Real-Time Code Collaboration Platform',
    tags: ['React.js', 'Node.js', 'Socket.IO', 'Judge0 API'],
    description:
      'Multi-user collaborative code editor with room-based architecture, WebSocket sync, in-browser code execution across multiple languages, and rich UX via CodeMirror.',
    highlights: [
      'WebSocket real-time sync with user presence tracking',
      'Judge0 REST API for live code execution',
      'CodeMirror editor + dynamic theme customization',
    ],
    github: 'https://github.com/sushrusha07/CodeSync',
    color: '#7fb3d3',
    num: '02',
  },
  {
    id: 3,
    title: 'AI Interview Assistant',
    subtitle: 'Mock Interview & Feedback Tool',
    tags: ['React', 'Node.js', 'Express', 'Gemini API', 'Tailwind'],
    description:
      'Full-stack AI interview platform with dynamic question generation, resume parsing, asynchronous answer evaluation, and persistent session management for multi-step interviews.',
    highlights: [
      'Gemini API for dynamic question generation',
      'Event-driven architecture with async evaluation',
      'Tailwind + Ant Design UI with persistent sessions',
    ],
    github: 'https://github.com/sushrusha07/ai-interview-platform',
    color: '#7fba8a',
    num: '03',
  },
];

const SKILLS = {
  Languages: ['Python', 'Java', 'JavaScript', 'SQL'],
  'Web & Cloud': ['React.js', 'Node.js', 'HTML5', 'CSS3', 'Firebase', 'REST APIs', 'WebSockets'],
  'Data & DevOps': ['MySQL', 'MongoDB', 'Docker', 'CI/CD'],
  Tools: ['Git', 'GitHub', 'GitLab', 'Linux', 'Agile', 'SDLC'],
};

const CERTS = [
  { name: 'Cloud Computing Fundamentals', issuer: 'IBM SkillsBuild' },
  { name: 'Cybersecurity Essentials', issuer: 'Cisco Networking Academy' },
  { name: 'CCNA: Introduction to Networks', issuer: 'Cisco Networking Academy' },
  { name: 'Java Full-Stack', issuer: 'Wipro TalentNext' },
];

/* ─── HOOKS ─────────────────────────────────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function useTypewriter(words, speed = 80, pause = 1800) {
  const [text, setText] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause);
        } else {
          setCharIdx(c => c + 1);
        }
      } else {
        setText(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setWordIdx(i => (i + 1) % words.length);
          setCharIdx(0);
        } else {
          setCharIdx(c => c - 1);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [text, charIdx, deleting, wordIdx, words, speed, pause]);

  return text;
}

/* ─── COMPONENTS ────────────────────────────────────────────── */

function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a href="#hero" className="nav-logo">SP<span className="accent-dot">.</span></a>
      <ul className={`nav-links ${open ? 'open' : ''}`}>
        {NAV_LINKS.map(l => (
          <li key={l}>
            <a
              href={`#${l}`}
              className={active === l ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {l}
            </a>
          </li>
        ))}
      </ul>
      <button className="hamburger" onClick={() => setOpen(o => !o)} aria-label="menu">
        <span /><span /><span />
      </button>
    </nav>
  );
}

function Hero() {
  const role = useTypewriter([
    'Full Stack Developer',
    'MERN Specialist',
    'AI Application Builder',
    'CS Undergraduate',
  ]);

  return (
    <section id="hero" className="hero">
      <div className="hero-bg-grid" />
      <div className="hero-content">
        <p className="hero-eyebrow animate-fade-up delay-1">
          <span className="mono-tag">{'< '}</span>
          Hello, World
          <span className="mono-tag">{' />'}</span>
        </p>
        <h1 className="hero-name animate-fade-up delay-2">
          Sushrusha<br />
          <span className="hero-name-italic">Palla</span>
        </h1>
        <div className="hero-role animate-fade-up delay-3">
          <span className="role-text">{role}</span>
          <span className="cursor-blink">|</span>
        </div>
        <p className="hero-bio animate-fade-up delay-4">
          CS undergrad @ Anurag University · Building intelligent, full-stack experiences
          with React, Node.js, and AI APIs. GPA 8.45/10.
        </p>
        <div className="hero-cta animate-fade-up delay-5">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a
            href="https://github.com/sushrusha07"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost"
          >
            GitHub ↗
          </a>
        </div>
        <div className="hero-links animate-fade-up delay-6">
          <a href="mailto:Sushrusha2005@gmail.com" className="social-link">Email</a>
          <span className="dot" />
          <a href="https://github.com/sushrusha07" target="_blank" rel="noreferrer" className="social-link">GitHub</a>
          <span className="dot" />
          <span className="social-link muted">6305605739</span>
        </div>
      </div>
      <div className="hero-scroll-hint">
        <span>scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}

function SectionLabel({ num, label }) {
  return (
    <div className="section-label">
      <span className="section-num">{num}</span>
      <span className="section-divider" />
      <span className="section-name">{label}</span>
    </div>
  );
}

function About() {
  const [ref, visible] = useInView();
  return (
    <section id="about" className="section about" ref={ref}>
      <SectionLabel num="00" label="About" />
      <div className={`about-grid ${visible ? 'in-view' : ''}`}>
        <div className="about-text">
          <h2 className="section-heading">
            Crafting software that<br />
            <em>actually matters.</em>
          </h2>
          <p>
            I'm a final-year Computer Science student at Anurag University, Hyderabad,
            passionate about building reliable, high-impact software at the intersection
            of full-stack development and AI.
          </p>
          <p>
            My stack centers on the MERN ecosystem — I enjoy architecting clean REST APIs,
            designing scalable MongoDB schemas, and shipping polished React UIs. Lately
            I've been integrating LLM APIs (OpenAI, Gemini) to add intelligent features
            to web applications.
          </p>
          <p>
            Outside of code I explore NLP, contribute to hackathons, and chase
            certifications in cloud and networking fundamentals.
          </p>
          <div className="about-stats">
            {[
              { val: '3+', label: 'Production Projects' },
              { val: '8.45', label: 'GPA / 10.0' },
              { val: '4', label: 'Certifications' },
            ].map(s => (
              <div key={s.label} className="stat">
                <span className="stat-val">{s.val}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="about-card">
          <div className="about-card-inner">
            <div className="card-row">
              <span className="card-key">Currently</span>
              <span className="card-val green">B.Tech CSE · Anurag University</span>
            </div>
            <div className="card-row">
              <span className="card-key">Graduation</span>
              <span className="card-val">May 2026</span>
            </div>
            <div className="card-row">
              <span className="card-key">Location</span>
              <span className="card-val">Hyderabad, TS</span>
            </div>
            <div className="card-row">
              <span className="card-key">Focus</span>
              <span className="card-val">Full-Stack · AI Apps</span>
            </div>
            <div className="card-row">
              <span className="card-key">Open to</span>
              <span className="card-val green">Internships / FTE</span>
            </div>
            <div className="card-courses">
              <span className="card-key">Coursework</span>
              <div className="tag-list">
                {['DSA', 'Java', 'OS', 'OOP', 'DBMS', 'Software Eng', 'Computer Org'].map(c => (
                  <span key={c} className="tag">{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const [ref, visible] = useInView(0.1);
  return (
    <div
      ref={ref}
      className={`project-card ${visible ? 'in-view' : ''}`}
      style={{ animationDelay: `${index * 0.12}s` }}
    >
      <div className="project-header">
        <span className="project-num" style={{ color: project.color }}>{project.num}</span>
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="project-github-link"
          aria-label="GitHub"
        >
          <GithubIcon />
        </a>
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-subtitle">{project.subtitle}</p>
      <p className="project-desc">{project.description}</p>
      <ul className="project-highlights">
        {project.highlights.map((h, i) => (
          <li key={i}><span style={{ color: project.color }}>→</span> {h}</li>
        ))}
      </ul>
      <div className="project-tags">
        {project.tags.map(t => (
          <span key={t} className="proj-tag">{t}</span>
        ))}
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="section projects">
      <SectionLabel num="01" label="Projects" />
      <h2 className="section-heading">Things I've built</h2>
      <div className="projects-grid">
        {PROJECTS.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
      </div>
    </section>
  );
}

function Skills() {
  const [ref, visible] = useInView();
  return (
    <section id="skills" className="section skills" ref={ref}>
      <SectionLabel num="02" label="Skills" />
      <h2 className="section-heading">Tech I work with</h2>
      <div className={`skills-grid ${visible ? 'in-view' : ''}`}>
        {Object.entries(SKILLS).map(([cat, items], ci) => (
          <div key={cat} className="skill-group" style={{ animationDelay: `${ci * 0.1}s` }}>
            <h4 className="skill-cat">{cat}</h4>
            <div className="skill-items">
              {items.map(s => (
                <span key={s} className="skill-pill">{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={`certs-row ${visible ? 'in-view' : ''}`}>
        <h4 className="certs-heading">Certifications</h4>
        <div className="certs-grid">
          {CERTS.map(c => (
            <div key={c.name} className="cert-card">
              <span className="cert-icon">✦</span>
              <div>
                <p className="cert-name">{c.name}</p>
                <p className="cert-issuer">{c.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const [ref, visible] = useInView();
  return (
    <section id="experience" className="section experience" ref={ref}>
      <SectionLabel num="03" label="Experience" />
      <h2 className="section-heading">Virtual Experience <br /><em>& Hackathons</em></h2>
      <div className={`exp-list ${visible ? 'in-view' : ''}`}>
        <div className="exp-item">
          <div className="exp-left">
            <span className="exp-tag blue">Virtual Experience</span>
            <p className="exp-when">Forage</p>
          </div>
          <div className="exp-right">
            <h3 className="exp-title">Deloitte — Data Analytics Job Simulation</h3>
            <p className="exp-desc">
              Performed data cleaning, analysis, and visualization for real-world business
              use cases. Derived insights from complex datasets and communicated findings
              in a consulting-style format.
            </p>
            <div className="exp-skills">
              {['Data Cleaning', 'Data Visualization', 'Business Analysis'].map(s => (
                <span key={s} className="tag">{s}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="exp-item">
          <div className="exp-left">
            <span className="exp-tag green">Hackathon</span>
            <p className="exp-when">February 2025</p>
          </div>
          <div className="exp-right">
            <h3 className="exp-title">TechXcelerate — Fake News Detection System</h3>
            <p className="exp-desc">
              Built an NLP-based classification model to detect real vs. fake news articles.
              Collaborated in a team to train, evaluate, and present a working prototype
              under competition constraints.
            </p>
            <div className="exp-skills">
              {['NLP', 'Python', 'Machine Learning', 'Team Collaboration'].map(s => (
                <span key={s} className="tag">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [ref, visible] = useInView();
  return (
    <section id="contact" className="section contact" ref={ref}>
      <SectionLabel num="04" label="Contact" />
      <div className={`contact-inner ${visible ? 'in-view' : ''}`}>
        <h2 className="contact-heading">
          Let's build something<br />
          <em>together.</em>
        </h2>
        <p className="contact-sub">
          I'm actively looking for internship or full-time opportunities. Whether you have a
          project in mind, a role to discuss, or just want to connect — my inbox is open.
        </p>
        <a href="mailto:Sushrusha2005@gmail.com" className="btn-primary contact-btn">
          Say Hello ↗
        </a>
        <div className="contact-links">
          <a href="https://github.com/sushrusha07" target="_blank" rel="noreferrer" className="contact-link">
            <GithubIcon /> GitHub
          </a>
          <a href="mailto:Sushrusha2005@gmail.com" className="contact-link">
            <MailIcon /> Sushrusha2005@gmail.com
          </a>
          <span className="contact-link muted">
            <PhoneIcon /> 6305605739
          </span>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span>Designed & Built by <span className="accent">Sushrusha Palla</span></span>
      <span className="footer-copy">© 2025</span>
    </footer>
  );
}

/* ─── ICONS ─────────────────────────────────────────────────── */
function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 8l10 6 10-6" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.9a16 16 0 006.19 6.19l1.27-.81a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

/* ─── ACTIVE SECTION TRACKER ────────────────────────────────── */
function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const sections = NAV_LINKS.map(id => document.getElementById(id)).filter(Boolean);
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);
  return active;
}

/* ─── APP ───────────────────────────────────────────────────── */
export default function App() {
  const active = useActiveSection();
  return (
    <div className="app">
      <Navbar active={active} />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}
