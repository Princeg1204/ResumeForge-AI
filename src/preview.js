// ===== PREVIEW PAGE =====
import { store, navigate } from './store.js';
import { renderResumeTemplate } from './templates.js';
import html2pdf from 'html2pdf.js';

export function renderPreview() {
  return `
  <nav class="navbar" id="navbar">
    <a href="#" class="nav-logo" id="nav-logo-preview">⚡ ResumeForge</a>
    <div class="nav-links">
      <button class="btn-secondary" id="back-to-builder" style="padding:8px 16px;font-size:0.85rem;">
        <i class="fas fa-pen"></i> Edit Details
      </button>
      <button class="nav-cta" id="back-to-home-preview"><i class="fas fa-home"></i> Home</button>
    </div>
    <button class="nav-toggle" id="nav-toggle-preview"><i class="fas fa-bars"></i></button>
  </nav>
  <div class="preview-page">
    <div class="preview-container">
      <div class="preview-header">
        <h1>Your Resume & Portfolio</h1>
        <div class="preview-actions">
          <button class="btn-ai" id="btn-ai-suggest"><i class="fas fa-wand-magic-sparkles"></i> AI Suggestions</button>
          <button class="btn-primary" id="btn-download-pdf"><i class="fas fa-file-pdf"></i> Download PDF</button>
        </div>
      </div>
      <div class="preview-tabs">
        <button class="preview-tab ${store.previewTab === 'resume' ? 'active' : ''}" data-tab="resume">
          <i class="fas fa-file-lines"></i> Resume
        </button>
        <button class="preview-tab ${store.previewTab === 'portfolio' ? 'active' : ''}" data-tab="portfolio">
          <i class="fas fa-globe"></i> Portfolio
        </button>
      </div>
      <!-- Template selector -->
      <div style="display:flex;gap:8px;margin-bottom:24px;flex-wrap:wrap;">
        <span style="color:var(--text-secondary);font-size:0.9rem;align-self:center;margin-right:8px;">Template:</span>
        ${['modern', 'classic', 'minimal'].map(t => `
          <button class="btn-secondary template-switch ${store.selectedTemplate === t ? 'active' : ''}" data-tmpl="${t}"
            style="padding:6px 16px;font-size:0.8rem;text-transform:capitalize;
            ${store.selectedTemplate === t ? 'background:var(--primary);color:white;border-color:var(--primary);' : ''}">
            ${t}
          </button>
        `).join('')}
      </div>
      <div id="preview-content">
        ${store.previewTab === 'resume' ? renderResumePreview() : renderPortfolioPreview()}
      </div>
      <div id="ai-panel-container"></div>
    </div>
  </div>
  <footer class="footer"><p>© 2026 <a href="#">ResumeForge AI</a> — Built with ❤ for professionals.</p></footer>`;
}

function renderResumePreview() {
  return `
  <div class="resume-preview-wrapper">
    <div class="resume-preview" id="resume-to-pdf">
      ${renderResumeTemplate()}
    </div>
  </div>`;
}

function renderPortfolioPreview() {
  const d = store.formData;
  const allSkills = [...parseSkillsList(d.skills.technical), ...parseSkillsList(d.skills.languages),
    ...parseSkillsList(d.skills.tools), ...parseSkillsList(d.skills.soft), ...parseSkillsList(d.skills.softSkills)];
  return `
  <div class="portfolio-preview">
    <div class="portfolio-frame">
      <div class="pf-hero">
        <h1>${d.fullName || 'Your Name'}</h1>
        <p>${d.summary || 'Your professional tagline goes here'}</p>
      </div>
      ${d.summary ? `
      <div class="pf-section">
        <h2><i class="fas fa-user"></i> About Me</h2>
        <p class="pf-about">${d.summary}</p>
      </div>` : ''}
      ${allSkills.length ? `
      <div class="pf-section">
        <h2><i class="fas fa-code"></i> Skills</h2>
        <div class="pf-skills-grid">
          ${allSkills.map(s => `<span class="pf-skill">${s}</span>`).join('')}
        </div>
      </div>` : ''}
      ${d.projects.some(p => p.name) ? `
      <div class="pf-section">
        <h2><i class="fas fa-diagram-project"></i> Projects</h2>
        <div class="pf-project-grid">
          ${d.projects.filter(p => p.name).map(p => `
            <div class="pf-project">
              <h3>${p.name}</h3>
              ${p.technologies ? `<div style="font-size:0.8rem;color:#4F46E5;margin-bottom:8px;">${p.technologies}</div>` : ''}
              <p>${p.description || 'No description provided.'}</p>
              ${p.link ? `<a href="${p.link}" style="color:#4F46E5;font-size:0.85rem;font-weight:600;margin-top:8px;display:inline-block;">View Project →</a>` : ''}
            </div>
          `).join('')}
        </div>
      </div>` : ''}
      ${d.experience.some(e => e.title || e.company) ? `
      <div class="pf-section">
        <h2><i class="fas fa-briefcase"></i> Experience</h2>
        <div class="pf-exp-list">
          ${d.experience.filter(e => e.title || e.company).map(e => `
            <div class="pf-exp-item">
              <h3>${e.title}${e.company ? ' at ' + e.company : ''}</h3>
              <div class="pf-exp-meta">${e.location ? e.location + ' · ' : ''}${e.startDate}${e.endDate ? ' — ' + e.endDate : ''}</div>
              <p>${e.description || ''}</p>
            </div>
          `).join('')}
        </div>
      </div>` : ''}
      ${d.education.some(e => e.institution) ? `
      <div class="pf-section">
        <h2><i class="fas fa-graduation-cap"></i> Education</h2>
        <div class="pf-exp-list">
          ${d.education.filter(e => e.institution).map(e => `
            <div class="pf-exp-item">
              <h3>${e.institution}</h3>
              <div class="pf-exp-meta">${e.degree}${e.field ? ' in ' + e.field : ''} · ${e.startDate}${e.endDate ? ' — ' + e.endDate : ''}</div>
            </div>
          `).join('')}
        </div>
      </div>` : ''}
      <div class="pf-contact">
        <h2><i class="fas fa-envelope"></i> Contact</h2>
        <div class="pf-contact-info">
          ${d.email ? `<div class="pf-contact-item"><i class="fas fa-envelope"></i> ${d.email}</div>` : ''}
          ${d.phone ? `<div class="pf-contact-item"><i class="fas fa-phone"></i> ${d.phone}</div>` : ''}
          ${d.location ? `<div class="pf-contact-item"><i class="fas fa-location-dot"></i> ${d.location}</div>` : ''}
          ${d.linkedin ? `<div class="pf-contact-item"><i class="fab fa-linkedin"></i> LinkedIn</div>` : ''}
          ${d.github ? `<div class="pf-contact-item"><i class="fab fa-github"></i> GitHub</div>` : ''}
        </div>
      </div>
    </div>
  </div>`;
}

function parseSkillsList(str) {
  return str ? str.split(',').map(s => s.trim()).filter(Boolean) : [];
}

function getAISuggestions() {
  const d = store.formData;
  const suggestions = [];
  if (!d.summary || d.summary.length < 50) {
    suggestions.push({ title: 'Add a Stronger Summary', text: 'Your professional summary is too short. Aim for 2-3 sentences highlighting your key skills, years of experience, and career goals. Example: "Results-driven software engineer with 3+ years of experience building scalable web applications using React and Node.js."' });
  }
  if (!d.skills.technical) {
    suggestions.push({ title: 'Add Technical Skills', text: 'Technical skills are crucial. List specific technologies, frameworks, and tools you\'re proficient in (e.g., React, Python, AWS, Docker).' });
  }
  if (d.experience.every(e => !e.description || e.description.length < 30)) {
    suggestions.push({ title: 'Expand Experience Descriptions', text: 'Use action verbs and quantify achievements. Instead of "Worked on projects," try "Led development of 3 customer-facing features, improving user engagement by 25%."' });
  }
  if (d.projects.every(p => !p.description || p.description.length < 20)) {
    suggestions.push({ title: 'Describe Your Projects Better', text: 'Explain what each project does, what technologies you used, and what you learned. Quantify impact where possible.' });
  }
  if (!d.linkedin && !d.github && !d.website) {
    suggestions.push({ title: 'Add Online Profiles', text: 'Include links to your LinkedIn, GitHub, or personal website. Recruiters often look for these to verify your work.' });
  }
  if (d.certifications.every(c => !c.name)) {
    suggestions.push({ title: 'Consider Adding Certifications', text: 'Relevant industry certifications (AWS, Google, Microsoft, etc.) can significantly boost your resume and differentiate you from other candidates.' });
  }
  if (suggestions.length === 0) {
    suggestions.push({ title: '✨ Great Job!', text: 'Your resume looks comprehensive. Consider having a friend review it for typos and clarity. Remember to tailor it for each job application.' });
  }
  return suggestions;
}

export function bindPreviewEvents() {
  document.getElementById('nav-logo-preview')?.addEventListener('click', (e) => {
    e.preventDefault(); navigate('landing');
  });
  document.getElementById('back-to-home-preview')?.addEventListener('click', () => navigate('landing'));
  document.getElementById('back-to-builder')?.addEventListener('click', () => navigate('builder'));

  // Mobile toggle
  document.getElementById('nav-toggle-preview')?.addEventListener('click', () => {
    const links = document.querySelector('.nav-links');
    if (links) links.classList.toggle('open');
  });

  // Tabs
  document.querySelectorAll('.preview-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      store.previewTab = tab.dataset.tab;
      document.querySelectorAll('.preview-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const content = document.getElementById('preview-content');
      if (content) {
        content.innerHTML = store.previewTab === 'resume' ? renderResumePreview() : renderPortfolioPreview();
      }
    });
  });

  // Template switcher
  document.querySelectorAll('.template-switch').forEach(btn => {
    btn.addEventListener('click', () => {
      store.selectedTemplate = btn.dataset.tmpl;
      // Re-render entire preview page
      const app = document.getElementById('app');
      app.innerHTML = renderPreview();
      bindPreviewEvents();
    });
  });

  // PDF Download
  document.getElementById('btn-download-pdf')?.addEventListener('click', () => {
    // Make sure we're on resume tab
    store.previewTab = 'resume';
    const app = document.getElementById('app');
    app.innerHTML = renderPreview();
    bindPreviewEvents();

    setTimeout(() => {
      const element = document.getElementById('resume-to-pdf');
      if (!element) { showToast('Please switch to Resume tab first', 'error'); return; }
      showToast('Generating PDF...', 'success');

      // Temporarily ensure white background for PDF capture
      const originalBg = element.style.background;
      element.style.background = 'white';

      const opt = {
        margin: 0,
        filename: `${store.formData.fullName || 'resume'}_resume.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      html2pdf().set(opt).from(element).outputPdf('blob').then((blob) => {
        // Restore original background
        element.style.background = originalBg;

        // Create a proper download link and trigger it
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${store.formData.fullName || 'resume'}_resume.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showToast('PDF downloaded successfully!', 'success');
      }).catch((err) => {
        element.style.background = originalBg;
        console.error('PDF generation error:', err);
        showToast('Failed to generate PDF. Please try again.', 'error');
      });
    }, 300);
  });

  // AI Suggestions
  document.getElementById('btn-ai-suggest')?.addEventListener('click', () => {
    const container = document.getElementById('ai-panel-container');
    if (!container) return;
    const suggestions = getAISuggestions();
    container.innerHTML = `
      <div class="ai-panel animate-fadeInUp">
        <div class="ai-panel-header">
          <i class="fas fa-wand-magic-sparkles"></i>
          <h3>AI Resume Suggestions</h3>
        </div>
        ${suggestions.map(s => `
          <div class="ai-suggestion">
            <h4>${s.title}</h4>
            <p>${s.text}</p>
          </div>
        `).join('')}
        <button class="btn-secondary" id="close-ai-panel" style="margin-top:8px;width:100%;justify-content:center;">
          <i class="fas fa-times"></i> Close
        </button>
      </div>`;
    document.getElementById('close-ai-panel')?.addEventListener('click', () => {
      container.innerHTML = '';
    });
    // Scroll to AI panel
    container.scrollIntoView({ behavior: 'smooth' });
  });
}

function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i> ${message}`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
