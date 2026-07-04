import { useEffect, useRef, useState } from 'react';
import './index.css';
import './App.css';

/* ── Data ───────────────────────────────────── */
const SKILLS = [
  {
    icon: '🌐',
    title: 'Web Development',
    desc: 'Building responsive, modern websites using HTML, CSS, JavaScript, and React.',
    level: 0.82,
  },
  {
    icon: '🤖',
    title: 'AI & Machine Learning',
    desc: 'Exploring AI tools, prompt engineering, and machine learning fundamentals.',
    level: 0.72,
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    desc: 'Designing clean, user-centered interfaces with a focus on accessibility.',
    level: 0.68,
  },
  {
    icon: '📊',
    title: 'Data Analysis',
    desc: 'Analysing datasets and creating visual insights using Python and spreadsheets.',
    level: 0.65,
  },
  {
    icon: '✍️',
    title: 'Content Creation',
    desc: 'Writing blog posts, social media content, and technical documentation.',
    level: 0.78,
  },
  {
    icon: '🚀',
    title: 'Project Management',
    desc: 'Coordinating tasks, timelines, and teams using agile workflows.',
    level: 0.60,
  },
];

const SKILL_TAGS = [
  { label: 'HTML5', color: 'tag-amber' },
  { label: 'CSS3', color: 'tag-indigo' },
  { label: 'JavaScript', color: 'tag-amber' },
  { label: 'TypeScript', color: 'tag-indigo' },
  { label: 'React', color: 'tag-cyan' },
  { label: 'Node.js', color: 'tag-green' },
  { label: 'Python', color: 'tag-purple' },
  { label: 'Figma', color: 'tag-indigo' },
  { label: 'Prompt Engineering', color: 'tag-purple' },
  { label: 'ChatGPT', color: 'tag-green' },
  { label: 'Wix AI', color: 'tag-cyan' },
  { label: 'Canva AI', color: 'tag-pink' },
  { label: 'Google Workspace', color: 'tag-amber' },
  { label: 'MS Office', color: 'tag-indigo' },
  { label: 'Notion', color: 'tag-purple' },
];

const AI_TOOLS = [
  { icon: '🤖', name: 'ChatGPT', category: 'Conversational AI' },
  { icon: '🎨', name: 'Midjourney', category: 'Image Generation' },
  { icon: '📝', name: 'Grammarly AI', category: 'Writing Assistant' },
  { icon: '🌐', name: 'Wix ADI', category: 'Website Builder' },
  { icon: '🎵', name: 'Suno AI', category: 'Music Generation' },
  { icon: '🧠', name: 'Google Gemini', category: 'AI Assistant' },
  { icon: '📊', name: 'Tableau AI', category: 'Data Viz' },
  { icon: '🎬', name: 'Runway ML', category: 'Video Generation' },
];

/* ── Scroll Animation Hook ──────────────────── */
function useScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* ── Toast Hook ─────────────────────────────── */
function useToast() {
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([]);
  const show = (msg: string) => {
    const id = Date.now();
    setToasts((p) => [...p, { id, msg }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3200);
  };
  return { toasts, show };
}

/* ── Main App ───────────────────────────────── */
export default function App() {
  useScrollReveal();
  const { toasts, show: showToast } = useToast();
  const contactRef = useRef<HTMLElement>(null);

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setForm({ name: '', email: '', message: '' });
      showToast('✅ Message sent! I will get back to you soon.');
    }, 1400);
  };

  return (
    <>
      {/* Animated Background */}
      <div className="bg-canvas">
        <div className="bg-blob bg-blob-1" />
        <div className="bg-blob bg-blob-2" />
        <div className="bg-blob bg-blob-3" />
      </div>
      <div className="bg-grid" />

      {/* Navigation */}
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <div className="navbar-inner">
          <span className="nav-logo">Saranya ✦</span>
          <ul className="nav-links">
            {['About', 'Skills', 'AI Tools', 'Contact'].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase().replace(' ', '-')}`}>{item}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ── HERO ───────────────────────────── */}
      <section className="hero-section" id="hero">
        <div className="site-wrapper">
          <div className="hero-inner">
            <div className="hero-content">
              <div className="hero-badge">
                <span className="hero-badge-dot" />
                Available for Opportunities
              </div>
              <h1 className="hero-name">
                Hi, I'm{' '}
                <span className="gradient-text">Saranya</span>
              </h1>
              <p className="hero-tagline">
                Python Developer · IoT Engineer · ML Enthusiast
              </p>
              <p className="hero-description">
                I'm a <strong>Python Developer</strong> and{' '}
                <strong>IoT Engineer</strong> with hands-on experience building
                scalable web applications, ML pipelines, and IoT-integrated
                systems — from Django/Flask backends to real-time sensor
                dashboards.
              </p>
              <div className="hero-actions">
                <a
                  className="btn-cta btn-cta-primary"
                  href="#contact"
                  id="hero-contact-btn"
                >
                  💬 Get in Touch
                </a>
                <a
                  className="btn-cta btn-cta-secondary"
                  href="#skills"
                  id="hero-skills-btn"
                >
                  🚀 View My Skills
                </a>
              </div>
            </div>

            {/* Decorative Illustration (no photo) */}
            <div className="hero-avatar-container">
              <div className="avatar-frame avatar-frame--empty">
                <div className="avatar-initials">SK</div>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="stats-bar animate-on-scroll">
            <div className="stat-item">
              <span className="stat-number">10+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">AI Tools Explored</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">Passion & Drive</span>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── ABOUT ──────────────────────────── */}
      <section id="about">
        <div className="site-wrapper">
          <div className="animate-on-scroll">
            <span className="section-label">◆ About Me</span>
            <h2 className="section-title">Who I Am</h2>
            <p className="section-subtitle">
              A little background about my journey, interests, and what drives me.
            </p>
          </div>

          <div className="about-grid animate-on-scroll">
            <div className="glass-card about-main-card">
              <p className="about-intro-text">
                I am <strong>Saranya Kadava</strong>, a Python Developer and IoT Engineer
                pursuing my B.Tech in Computer Science Engineering (IoT) at Malla Reddy
                University, Hyderabad. My journey began with a fascination for how software
                and connected devices work together — and I've been building ever since.
                <br /><br />
                As a <strong>Machine Learning Intern</strong> at RVNS Solutions, I built and
                deployed end-to-end ML pipelines in Python, and I've shipped projects spanning
                <strong> Django/Flask backend systems</strong>, real-time IoT dashboards, and
                a voice-controlled robotics platform.
                <br /><br />
                When I'm not coding, I enjoy exploring new web development technologies, sharpening my ML
                skills, and connecting with the tech community.
              </p>
            </div>

            <div className="glass-card about-info-card">
              <p className="about-info-title">🗂️ Quick Info</p>
              <ul className="info-list">
                <li>
                  <span>Name</span><span>Saranya Kadava</span>
                </li>
                <li>
                  <span>Role</span><span>Software Developer &amp; Web Developer</span>
                </li>
                <li>
                  <span>Education</span><span>Malla Reddy University</span>
                </li>
                <li>
                  <span>Focus</span><span>Software &amp; Web Development</span>
                </li>
                <li>
                  <span>Status</span><span>🟢 Open to Opportunities</span>
                </li>
              </ul>
            </div>

            <div className="glass-card about-info-card">
              <p className="about-info-title">🎯 My Goals</p>
              <ul className="info-list">
                <li>
                  <span>Short-term</span><span>Become a proficient Software Developer</span>
                </li>
                <li>
                  <span>Mid-term</span><span>Build full-stack web applications</span>
                </li>
                <li>
                  <span>Long-term</span><span>Lead innovative web development projects</span>
                </li>
                <li>
                  <span>Learning</span><span>React, Node.js &amp; Cloud Deployment</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── SKILLS ─────────────────────────── */}
      <section id="skills">
        <div className="site-wrapper">
          <div className="animate-on-scroll">
            <span className="section-label">◆ My Skills</span>
            <h2 className="section-title">What I Bring to the Table</h2>
            <p className="section-subtitle">
              A blend of technical skills, creative abilities, and a passion for continuous growth.
            </p>
          </div>

          <div className="skills-grid">
            {SKILLS.map((skill, i) => (
              <div
                key={skill.title}
                className="glass-card skill-card animate-on-scroll"
                style={{ transitionDelay: `${i * 0.07}s` }}
              >
                <span className="skill-card-icon">{skill.icon}</span>
                <h3 className="skill-card-title">{skill.title}</h3>
                <p className="skill-card-desc">{skill.desc}</p>
                <div className="skill-progress-bar">
                  <div
                    className="skill-progress-fill"
                    style={{ width: `${skill.level * 100}%` }}
                  />
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px', textAlign: 'right' }}>
                  {Math.round(skill.level * 100)}%
                </p>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="skills-tags animate-on-scroll">
            {SKILL_TAGS.map((tag) => (
              <span key={tag.label} className={`skill-tag ${tag.color}`}>
                {tag.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── AI TOOLS ───────────────────────── */}
      <section id="ai-tools">
        <div className="site-wrapper">
          <div className="animate-on-scroll">
            <span className="section-label">◆ AI Tools I Use</span>
            <h2 className="section-title">Powered by Artificial Intelligence</h2>
            <p className="section-subtitle">
              I leverage cutting-edge AI platforms to enhance creativity, productivity, and problem-solving.
            </p>
          </div>

          <div className="ai-tools-grid">
            {AI_TOOLS.map((tool, i) => (
              <div
                key={tool.name}
                className="glass-card ai-tool-card animate-on-scroll"
                style={{ transitionDelay: `${i * 0.06}s` }}
              >
                <span className="ai-tool-icon">{tool.icon}</span>
                <p className="ai-tool-name">{tool.name}</p>
                <p className="ai-tool-category">{tool.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── CONTACT ────────────────────────── */}
      <section id="contact" ref={contactRef as React.RefObject<HTMLElement>}>
        <div className="site-wrapper">
          <div className="animate-on-scroll">
            <span className="section-label">◆ Contact</span>
            <h2 className="section-title">Let's Connect</h2>
            <p className="section-subtitle">
              Have a project idea, internship opportunity, or just want to say hi? I'd love to hear from you!
            </p>
          </div>

          <div className="contact-wrapper animate-on-scroll">
            {/* Contact Info */}
            <div className="glass-card contact-info-card">
              <div className="contact-item">
                <div className="contact-icon-wrap">📧</div>
                <div>
                  <p className="contact-label">Email</p>
                  <a href="mailto:sharanyakadava6@gmail.com" className="contact-value">
                    sharanyakadava6@gmail.com
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon-wrap">📱</div>
                <div>
                  <p className="contact-label">Phone</p>
                  <a href="tel:+919347832642" className="contact-value">
                    +91 9347832642
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon-wrap">📍</div>
                <div>
                  <p className="contact-label">Location</p>
                  <span className="contact-value">Hyderabad, India 🇮🇳</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon-wrap">🌐</div>
                <div>
                  <p className="contact-label">Social Media</p>
                  <div className="social-links">
                    <a
                      href="https://www.linkedin.com/in/sharanya-kadava-3a3351314/"
                      className="social-btn"
                      id="linkedin-btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      💼 LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass-card contact-form-card">
              <p className="contact-form-title">✉️ Send a Message</p>
              <form onSubmit={handleSend} id="contact-form">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    className="form-input"
                    placeholder="John Doe"
                    required
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    className="form-input"
                    placeholder="john@example.com"
                    required
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    className="form-textarea"
                    placeholder="Tell me about your project or opportunity..."
                    required
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  />
                </div>
                <button
                  id="contact-submit-btn"
                  type="submit"
                  className="btn-submit"
                  disabled={sending}
                >
                  {sending ? '⏳ Sending...' : '🚀 Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <span className="footer-logo">Saranya ✦</span>
        <p>Personal Profile Website · Built with React</p>
        <p style={{ marginTop: '8px', fontSize: '12px' }}>© 2026 Saranya Kadava. All rights reserved.</p>
      </footer>

      {/* Toast Portal */}
      <div className="toast-portal">
        {toasts.map((t) => (
          <div key={t.id} className="toast-msg">
            <span className="toast-check">✓</span>
            {t.msg}
          </div>
        ))}
      </div>
    </>
  );
}
