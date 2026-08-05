// ===== PREVIEW PAGE =====
import { store, navigate } from './store.js';
import { renderResumeTemplate, parseBullets, formatUrl } from './templates.js';
import html2pdf from 'html2pdf.js';

export function renderPreview() {
  return `
  <nav class="navbar print-hide" id="navbar">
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
      <div class="preview-header print-hide">
        <h1>Your Resume</h1>
        <div class="preview-actions">
          <button class="btn-ai" id="btn-ai-suggest"><i class="fas fa-wand-magic-sparkles"></i> AI Suggestions</button>
          <button class="btn-primary" id="btn-download-pdf"><i class="fas fa-file-pdf"></i> Download PDF</button>
        </div>
      </div>
      <!-- Template selector -->
      <div class="template-selector-container print-hide" style="display:flex;gap:8px;margin-bottom:24px;flex-wrap:wrap;">
        <span style="color:var(--text-secondary);font-size:0.9rem;align-self:center;margin-right:8px;">Template:</span>
        ${['modern', 'classic', 'minimal', 'academic'].map(t => `
          <button class="btn-secondary template-switch ${store.selectedTemplate === t ? 'active' : ''}" data-tmpl="${t}"
            style="padding:6px 16px;font-size:0.8rem;text-transform:capitalize;
            ${store.selectedTemplate === t ? 'background:var(--primary);color:white;border-color:var(--primary);' : ''}">
            ${t}
          </button>
        `).join('')}
      </div>
      <div id="preview-content">
        ${renderResumePreview()}
      </div>
      <div id="ai-panel-container" class="print-hide"></div>
    </div>
  </div>
  <footer class="footer print-hide"><p>© 2026 <a href="#">ResumeForge AI</a> — Built with ❤ for professionals.</p></footer>`;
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
  const jobHeadline = d.designation || '';
  return `
  <div class="portfolio-preview">
    <div class="portfolio-frame" id="portfolio-to-pdf">
      <div class="pf-hero">
        <h1>${d.fullName || 'Your Name'}</h1>
        ${jobHeadline ? `<p>${jobHeadline}</p>` : ''}
      </div>
      ${d.summary ? `
      <div class="pf-section">
        <h2><i class="fas fa-user"></i> About Me</h2>
        <p class="pf-about">${d.summary}</p>
      </div>` : ''}
      ${(d.skills.frontendBackend || d.skills.languagesConcepts || d.skills.databaseTools || d.skills.soft || d.skills.aiMachineLearning || d.skills.tools || d.skills.softSkills) ? `
      <div class="pf-section">
        <h2><i class="fas fa-code"></i> Skills</h2>
        <div class="pf-skills-categorized" style="font-size:0.75rem;color:#475569;line-height:1.25;display:flex;flex-direction:column;gap:4px;">
          ${d.skills.frontendBackend ? `<div><strong style="color: #4F46E5;">Frontend & Backend:</strong> ${parseSkillsList(d.skills.frontendBackend).join(', ')}</div>` : ''}
          ${d.skills.languagesConcepts ? `<div><strong style="color: #4F46E5;">Programming Languages & Core Concepts:</strong> ${parseSkillsList(d.skills.languagesConcepts).join(', ')}</div>` : ''}
          ${d.skills.databaseTools ? `<div><strong style="color: #4F46E5;">Database & Tools:</strong> ${parseSkillsList(d.skills.databaseTools).join(', ')}</div>` : ''}
          ${d.skills.soft ? `<div><strong style="color: #4F46E5;">Libraries & Frameworks:</strong> ${parseSkillsList(d.skills.soft).join(', ')}</div>` : ''}
          ${d.skills.aiMachineLearning ? `<div><strong style="color: #4F46E5;">AI & Machine Learning:</strong> ${parseSkillsList(d.skills.aiMachineLearning).join(', ')}</div>` : ''}
          ${d.skills.tools ? `<div><strong style="color: #4F46E5;">Tools:</strong> ${parseSkillsList(d.skills.tools).join(', ')}</div>` : ''}
          ${d.skills.softSkills ? `<div><strong style="color: #4F46E5;">Soft Skills:</strong> ${parseSkillsList(d.skills.softSkills).join(', ')}</div>` : ''}
        </div>
      </div>` : ''}
      ${d.projects.some(p => p.name) ? `
      <div class="pf-section">
        <h2><i class="fas fa-diagram-project"></i> Projects</h2>
        <div class="pf-project-grid">
          ${d.projects.filter(p => p.name).map(p => `
            <div class="pf-project">
              <h3>${p.name}</h3>
              ${p.technologies ? `<div style="font-size:0.7rem;color:#4F46E5;margin-bottom:2px;">${p.technologies}</div>` : ''}
              <p>${p.description || 'No description provided.'}</p>
              ${p.link ? `<a href="${formatUrl(p.link)}" target="_blank" style="color:#4F46E5;font-size:0.75rem;font-weight:600;margin-top:4px;display:inline-block;">View Project →</a>` : ''}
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
      
      ${(d.education.some(e => e.institution) || d.certifications.some(c => c.name) || d.achievements) ? `
      <div class="pf-columns-grid">
        ${d.education.some(e => e.institution) ? `
        <div class="pf-col-section">
          <h2><i class="fas fa-graduation-cap"></i> Education</h2>
          <div class="pf-exp-list">
            ${d.education.filter(e => e.institution).map(e => `
              <div class="pf-exp-item">
                <h3>${e.institution}</h3>
                <div class="pf-exp-meta">
                  ${e.degree}${e.field ? ' in ' + e.field : ''}
                  ${e.gpa ? ' · GPA: ' + e.gpa : ''}
                  ${(e.startDate || e.endDate) ? ' · ' + (e.startDate ? e.startDate + (e.endDate ? ' — ' + e.endDate : '') : e.endDate) : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>` : ''}
        ${d.certifications.some(c => c.name) ? `
        <div class="pf-col-section">
          <h2><i class="fas fa-certificate"></i> Certifications</h2>
          <div class="pf-exp-list">
            ${d.certifications.filter(c => c.name).map(c => `
              <div class="pf-exp-item" style="border-left-color: #06B6D4;">
                <h3>${c.name}</h3>
                <div class="pf-exp-meta">${c.issuer || ''}${c.date ? ' · ' + c.date : ''}</div>
              </div>
            `).join('')}
          </div>
        </div>` : ''}
        ${d.achievements ? `
        <div class="pf-col-section">
          <h2><i class="fas fa-trophy"></i> Achievements</h2>
          <div class="pf-about">
            ${parseBullets(d.achievements)}
          </div>
        </div>` : ''}
      </div>` : ''}
      
      <div class="pf-contact">
        <div class="pf-contact-info">
          ${d.email ? `<a href="mailto:${d.email}" class="pf-contact-item"><i class="fas fa-envelope"></i> ${d.email}</a>` : ''}
          ${d.phone ? `<div class="pf-contact-item"><i class="fas fa-phone"></i> ${d.phone}</div>` : ''}
          ${d.location ? `<div class="pf-contact-item"><i class="fas fa-location-dot"></i> ${d.location}</div>` : ''}
          ${d.linkedin ? `<a href="${formatUrl(d.linkedin)}" target="_blank" class="pf-contact-item"><i class="fab fa-linkedin"></i> LinkedIn</a>` : ''}
          ${d.github ? `<a href="${formatUrl(d.github)}" target="_blank" class="pf-contact-item"><i class="fab fa-github"></i> GitHub</a>` : ''}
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
  if (!d.skills.frontendBackend && !d.skills.languagesConcepts && !d.skills.databaseTools && !d.skills.soft && !d.skills.softSkills) {
    suggestions.push({ title: 'Add Skills', text: 'Skills are crucial. List specific technologies, frameworks, and concepts under the skills categories.' });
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

  // PDF Download (Direct Download)
  document.getElementById('btn-download-pdf')?.addEventListener('click', () => {
    generateDirectPDF();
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

function generateDirectPDF() {
  const isPortfolio = store.previewTab === 'portfolio';
  const elementId = isPortfolio ? 'portfolio-to-pdf' : 'resume-to-pdf';
  const filename = isPortfolio 
    ? `${store.formData.fullName || 'portfolio'}_portfolio.pdf` 
    : `${store.formData.fullName || 'resume'}_resume.pdf`;

  const element = document.getElementById(elementId);
  if (!element) {
    showToast('Element to generate PDF not found.', 'error');
    return;
  }

  showToast('Generating PDF...', 'success');

  // Add pdf-mode class to body to prevent responsive/mobile styles from triggering
  document.body.classList.add('pdf-mode');

  // Create a temporary container off-screen to hold the clone at fixed width
  const tempContainer = document.createElement('div');
  tempContainer.className = 'pdf-render-container';
  tempContainer.style.position = 'absolute';
  tempContainer.style.left = '-9999px';
  tempContainer.style.top = '0';
  tempContainer.style.width = '800px';
  tempContainer.style.background = 'white';
  tempContainer.style.boxSizing = 'border-box';
  tempContainer.style.margin = '0';
  tempContainer.style.padding = '0';

  // Clone the target element
  const clone = element.cloneNode(true);
  
  // Ensure the clone behaves nicely
  clone.style.width = '800px';
  clone.style.margin = '0';
  clone.style.boxShadow = 'none';
  clone.style.borderRadius = '0';
  clone.style.background = 'white';

  const contactEl = clone.querySelector('.pf-contact');

  if (isPortfolio) {
    clone.style.minHeight = 'auto';
    if (contactEl) {
      contactEl.style.marginTop = '0px';
    }
    
    // We append it first to compute scrollHeight
    tempContainer.appendChild(clone);
    document.body.appendChild(tempContainer);

    const contentHeight = clone.scrollHeight;
    const pageHeight = 1122.5; // CSS pixels for A4 height
    const pageCount = Math.ceil(contentHeight / pageHeight);
    const targetHeight = pageCount * pageHeight;
    const extraSpace = targetHeight - contentHeight;

    clone.style.minHeight = `${targetHeight}px`;
    if (contactEl && extraSpace > 0) {
      contactEl.style.marginTop = `${extraSpace}px`;
    }
  } else {
    tempContainer.appendChild(clone);
    document.body.appendChild(tempContainer);
    
    // Ensure the resume matches height increments to prevent cuts
    const contentHeight = clone.scrollHeight;
    const pageHeight = 1122.5; // CSS pixels for A4 height
    const pageCount = Math.ceil(contentHeight / pageHeight);
    const targetHeight = pageCount * pageHeight;
    clone.style.minHeight = `${targetHeight}px`;
  }

  const opt = {
    margin: 0,
    filename: filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['css', 'legacy'] }
  };

  html2pdf().set(opt).from(clone).save().then(() => {
    // Cleanup
    if (tempContainer.parentNode) {
      document.body.removeChild(tempContainer);
    }
    document.body.classList.remove('pdf-mode');
    showToast('PDF downloaded successfully!', 'success');
  }).catch((err) => {
    // Cleanup on error
    if (tempContainer.parentNode) {
      document.body.removeChild(tempContainer);
    }
    document.body.classList.remove('pdf-mode');
    console.error('PDF generation error:', err);
    showToast('Failed to generate PDF. Please try again.', 'error');
  });
}
