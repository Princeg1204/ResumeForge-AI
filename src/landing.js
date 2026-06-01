// ===== LANDING PAGE =====
import { navigate } from './store.js';

export function renderLanding() {
  return `
    ${renderNav()}
    ${renderHero()}
    ${renderFeatures()}
    ${renderHowItWorks()}
    ${renderCTA()}
    ${renderFooter()}
  `;
}

function renderNav() {
  return `
  <nav class="navbar" id="navbar">
    <a href="#" class="nav-logo" id="nav-logo">⚡ ResumeForge</a>
    <div class="nav-links" id="nav-links">
      <a href="#features">Features</a>
      <a href="#how-it-works">How It Works</a>
      <button class="nav-cta" id="nav-get-started">Get Started Free</button>
    </div>
    <button class="nav-toggle" id="nav-toggle"><i class="fas fa-bars"></i></button>
  </nav>`;
}

function renderHero() {
  return `
  <section class="hero" id="hero">
    <div class="hero-content">
      <div class="hero-badge animate-fadeInUp">
        <i class="fas fa-sparkles"></i> AI-Powered Resume Builder
      </div>
      <h1 class="animate-fadeInUp delay-1">
        Build Your Dream<br/><span class="gradient-text">Resume & Portfolio</span>
      </h1>
      <p class="animate-fadeInUp delay-2">
        Create stunning professional resumes and personal portfolio websites in minutes.
        Simply fill in your details and let our AI craft the perfect presentation for you.
      </p>
      <div class="hero-buttons animate-fadeInUp delay-3">
        <button class="btn-primary" id="hero-start-btn">
          <i class="fas fa-rocket"></i> Build Your Resume
        </button>
        <button class="btn-secondary" id="hero-preview-btn">
          <i class="fas fa-eye"></i> See Examples
        </button>
      </div>
      <div class="hero-stats animate-fadeInUp delay-4">
        <div class="hero-stat">
          <h3>10K+</h3><p>Resumes Created</p>
        </div>
        <div class="hero-stat">
          <h3>3</h3><p>Pro Templates</p>
        </div>
        <div class="hero-stat">
          <h3>100%</h3><p>Free to Use</p>
        </div>
      </div>
    </div>
  </section>`;
}

function renderFeatures() {
  const features = [
    { icon: 'fa-wand-magic-sparkles', title: 'AI-Powered Suggestions', desc: 'Get intelligent recommendations to improve your resume content, phrasing, and structure.' },
    { icon: 'fa-palette', title: 'Multiple Templates', desc: 'Choose from Modern, Classic, and Minimal resume templates designed by professionals.' },
    { icon: 'fa-file-pdf', title: 'PDF Download', desc: 'Download your polished resume as a high-quality PDF file, ready to send to employers.' },
    { icon: 'fa-globe', title: 'Portfolio Website', desc: 'Automatically generate a beautiful personal portfolio website from your resume data.' },
    { icon: 'fa-mobile-screen', title: 'Mobile-Friendly', desc: 'Responsive design that works perfectly on all devices — desktop, tablet, and mobile.' },
    { icon: 'fa-bolt', title: 'Instant Preview', desc: 'See real-time preview of your resume and portfolio as you fill in your information.' }
  ];
  return `
  <section class="section" id="features">
    <div class="section-header">
      <div class="section-badge">Features</div>
      <h2>Everything You Need</h2>
      <p>Powerful tools to create professional resumes and portfolios that stand out.</p>
    </div>
    <div class="features-grid">
      ${features.map((f, i) => `
        <div class="feature-card animate-fadeInUp delay-${(i % 4) + 1}">
          <div class="feature-icon"><i class="fas ${f.icon}"></i></div>
          <h3>${f.title}</h3>
          <p>${f.desc}</p>
        </div>
      `).join('')}
    </div>
  </section>`;
}

function renderHowItWorks() {
  const steps = [
    { num: 1, title: 'Fill in Your Details', desc: 'Enter your information step by step — name, education, skills, experience, projects, and more.' },
    { num: 2, title: 'Choose a Template', desc: 'Select from our collection of beautifully designed professional resume templates.' },
    { num: 3, title: 'Preview & Customize', desc: 'Preview your resume and portfolio in real-time. Use AI suggestions to enhance your content.' },
    { num: 4, title: 'Download & Share', desc: 'Download your resume as a PDF or share your auto-generated portfolio website.' }
  ];
  return `
  <section class="section" id="how-it-works">
    <div class="section-header">
      <div class="section-badge">How It Works</div>
      <h2>Four Simple Steps</h2>
      <p>From blank page to professional resume in minutes.</p>
    </div>
    <div class="steps-grid">
      ${steps.map((s, i) => `
        <div class="step-item animate-fadeInUp delay-${i + 1}">
          <div class="step-number">${s.num}</div>
          <div>
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
          </div>
        </div>
      `).join('')}
    </div>
  </section>`;
}

function renderCTA() {
  return `
  <section class="section" style="text-align:center;">
    <h2 style="font-size:2.5rem;font-weight:900;margin-bottom:16px;">Ready to Build Your Resume?</h2>
    <p style="color:var(--text-secondary);font-size:1.1rem;margin-bottom:32px;max-width:500px;margin-left:auto;margin-right:auto;">
      Join thousands of professionals who've created stunning resumes with ResumeForge.
    </p>
    <button class="btn-primary" id="cta-start-btn" style="font-size:1.1rem;padding:16px 40px;">
      <i class="fas fa-rocket"></i> Start Building Now
    </button>
  </section>`;
}

function renderFooter() {
  return `
  <footer class="footer">
    <p>© 2026 <a href="#">ResumeForge AI</a> — Built with ❤ for professionals everywhere.</p>
  </footer>`;
}

export function bindLandingEvents() {
  // Scroll effect for navbar
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Mobile nav toggle
  const toggle = document.getElementById('nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      document.getElementById('nav-links')?.classList.toggle('open');
    });
  }

  // Navigation buttons
  ['hero-start-btn', 'nav-get-started', 'cta-start-btn'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => navigate('builder'));
  });

  document.getElementById('hero-preview-btn')?.addEventListener('click', () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('nav-logo')?.addEventListener('click', (e) => {
    e.preventDefault();
    navigate('landing');
  });

  // Intersection observer for scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-fadeInUp, .animate-slideInLeft').forEach(el => {
    observer.observe(el);
  });
}
