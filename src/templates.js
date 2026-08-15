// ===== RESUME TEMPLATES =====
import { store } from './store.js';

function parseSkills(str) {
  return str ? str.split(',').map(s => s.trim()).filter(Boolean) : [];
}

export function formatUrl(url) {
  if (!url) return '';
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function parseBullets(str) {
  if (!str) return '';
  const lines = str.split('\n').map(l => l.trim()).filter(Boolean);
  if (lines.length <= 1) {
    // Split single paragraph into sentences for bullet points
    const text = str.trim();
    const sentences = text.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);
    if (sentences.length > 1) {
      return '<ul class="bullet-list">' + sentences.map(s => `<li class="bullet-item"><span class="bullet-marker">•</span><span class="bullet-content">${s.replace(/^[•\-\*]\s*/, '')}</span></li>`).join('') + '</ul>';
    }
    return `<p>${str}</p>`;
  }
  return '<ul class="bullet-list">' + lines.map(l => `<li class="bullet-item"><span class="bullet-marker">•</span><span class="bullet-content">${l.replace(/^[•\-\*]\s*/, '')}</span></li>`).join('') + '</ul>';
}

export function renderResumeTemplate(template) {
  const d = store.formData;
  switch (template || store.selectedTemplate) {
    case 'modern': return renderModern(d);
    case 'classic': return renderClassic(d);
    case 'minimal': return renderMinimal(d);
    case 'academic': return renderAcademic(d);
    default: return renderModern(d);
  }
}

function renderModern(d) {
  const frontendBackend = parseSkills(d.skills.frontendBackend);
  const languagesConcepts = parseSkills(d.skills.languagesConcepts);
  const databaseTools = parseSkills(d.skills.databaseTools);
  const librariesFrameworks = parseSkills(d.skills.soft);
  const aiMachineLearning = parseSkills(d.skills.aiMachineLearning);
  const tools = parseSkills(d.skills.tools);
  const softSkills = parseSkills(d.skills.softSkills);
  return `
  <div class="resume-modern">
    <div class="rm-header">
      <div class="rm-header-left">
        <div class="rm-name">${d.fullName || 'Your Name'}</div>
        ${d.summary ? `<div class="rm-tagline">${d.summary}</div>` : ''}
      </div>
      <div class="rm-contact-right">
        ${d.email ? `<div><span class="rm-contact-item">${d.email} <i class="fas fa-envelope rm-contact-icon"></i></span></div>` : ''}
        ${d.phone ? `<div><span class="rm-contact-item">${d.phone} <i class="fas fa-phone rm-contact-icon"></i></span></div>` : ''}
        ${d.location ? `<div><span class="rm-contact-item">${d.location} <i class="fas fa-map-marker-alt rm-contact-icon"></i></span></div>` : ''}
        ${d.github ? `<div><a href="${formatUrl(d.github)}" target="_blank" class="rm-contact-item">GitHub <i class="fab fa-github rm-contact-icon"></i></a></div>` : ''}
        ${d.linkedin ? `<div><a href="${formatUrl(d.linkedin)}" target="_blank" class="rm-contact-item">LinkedIn <i class="fab fa-linkedin rm-contact-icon"></i></a></div>` : ''}
        ${d.website ? `<div><a href="${formatUrl(d.website)}" target="_blank" class="rm-contact-item">Portfolio <i class="fas fa-globe rm-contact-icon"></i></a></div>` : ''}
      </div>
    </div>
    <div class="rm-body">
      <div class="rm-main">
        ${d.experience.some(e => e.title || e.company) ? `
        <div class="rm-section">
          <div class="rm-section-title">Experience</div>
          ${d.experience.filter(e => e.title || e.company).map(e => `
            <div class="rm-entry">
              <div class="rm-entry-header">
                <div><span class="rm-entry-title">${e.title}</span>${e.company ? ` · <span class="rm-entry-company">${e.company}</span>` : ''}</div>
                <span class="rm-entry-date">${e.startDate}${e.endDate ? ' — ' + e.endDate : ''}</span>
              </div>
              ${e.location ? `<div class="rm-entry-date">${e.location}</div>` : ''}
              <div class="rm-entry-desc">${parseBullets(e.description)}</div>
            </div>
          `).join('')}
        </div>` : ''}
        ${d.projects.some(p => p.name) ? `
        <div class="rm-section">
          <div class="rm-section-title">Projects</div>
          ${d.projects.filter(p => p.name).map(p => `
            <div class="rm-entry">
              <div class="rm-entry-header">
                <span class="rm-entry-title">
                  ${p.name}
                  ${p.link ? `
                    <a href="${formatUrl(p.link)}" target="_blank" class="rm-project-link">
                      <i class="${p.link.includes('github') ? 'fab fa-github' : 'fas fa-link'}"></i> Link
                    </a>` : ''}
                </span>
              </div>
              ${p.technologies ? `<div class="rm-project-tech">${p.technologies}</div>` : ''}
              <div class="rm-entry-desc">${parseBullets(p.description)}</div>
            </div>
          `).join('')}
        </div>` : ''}
        ${d.certifications.some(c => c.name) ? `
        <div class="rm-section">
          <div class="rm-section-title">Certifications</div>
          ${d.certifications.filter(c => c.name).map(c => `
            <div class="rm-entry" style="margin-bottom: 8px;">
              <div class="rm-entry-title" style="font-size:0.95rem;font-weight:700;color:#1a1a1a;">${c.name}</div>
              <div class="rm-entry-date" style="font-size:0.88rem;color:#64748b;margin-top:2px;">${c.issuer || ''}${c.date ? ' · ' + c.date : ''}</div>
            </div>
          `).join('')}
        </div>` : ''}
      </div>
      <div class="rm-sidebar">
        ${(frontendBackend.length || languagesConcepts.length || databaseTools.length || librariesFrameworks.length || aiMachineLearning.length || tools.length || softSkills.length) ? `
        <div class="rm-section">
          <div class="rm-section-title">Skills</div>
          ${frontendBackend.length ? `
          <div class="rm-skill-category">
            <span class="rm-skill-category-title">Technical Skills:</span>
            <span class="rm-skill-category-list">${frontendBackend.join(', ')}</span>
          </div>` : ''}
          ${languagesConcepts.length ? `
          <div class="rm-skill-category">
            <span class="rm-skill-category-title">Programming Languages:</span>
            <span class="rm-skill-category-list">${languagesConcepts.join(', ')}</span>
          </div>` : ''}
          ${librariesFrameworks.length ? `
          <div class="rm-skill-category">
            <span class="rm-skill-category-title">Libraries & Frameworks:</span>
            <span class="rm-skill-category-list">${librariesFrameworks.join(', ')}</span>
          </div>` : ''}
          ${tools.length ? `
          <div class="rm-skill-category">
            <span class="rm-skill-category-title">Tools & Platforms:</span>
            <span class="rm-skill-category-list">${tools.join(', ')}</span>
          </div>` : ''}
          ${softSkills.length ? `
          <div class="rm-skill-category">
            <span class="rm-skill-category-title">Soft Skills:</span>
            <span class="rm-skill-category-list">${softSkills.join(', ')}</span>
          </div>` : ''}
          ${databaseTools.length ? `
          <div class="rm-skill-category">
            <span class="rm-skill-category-title">Database & Tools:</span>
            <span class="rm-skill-category-list">${databaseTools.join(', ')}</span>
          </div>` : ''}
          ${aiMachineLearning.length ? `
          <div class="rm-skill-category">
            <span class="rm-skill-category-title">AI & Machine Learning:</span>
            <span class="rm-skill-category-list">${aiMachineLearning.join(', ')}</span>
          </div>` : ''}
        </div>` : ''}
        ${d.education.some(e => e.institution) ? `
        <div class="rm-section">
          <div class="rm-section-title">Education</div>
          ${d.education.filter(e => e.institution).map(e => `
            <div class="rm-entry">
              <div class="rm-entry-title" style="font-size:0.95rem;">${e.institution}</div>
              <div class="rm-entry-date">${e.degree}${e.field ? ' in ' + e.field : ''}</div>
              <div class="rm-entry-date">${e.startDate}${e.endDate ? ' — ' + e.endDate : ''}</div>
              ${e.gpa ? `<div class="rm-entry-date">GPA: ${e.gpa}</div>` : ''}
            </div>
          `).join('')}
        </div>` : ''}
        ${d.achievements ? `
        <div class="rm-section">
          <div class="rm-section-title">Achievements</div>
          <div class="rm-entry-desc">${parseBullets(d.achievements)}</div>
        </div>` : ''}
      </div>
    </div>
  </div>`;
}

function renderClassic(d) {
  const frontendBackend = parseSkills(d.skills.frontendBackend);
  const languagesConcepts = parseSkills(d.skills.languagesConcepts);
  const databaseTools = parseSkills(d.skills.databaseTools);
  const soft = parseSkills(d.skills.soft);
  const aiMachineLearning = parseSkills(d.skills.aiMachineLearning);
  const tools = parseSkills(d.skills.tools);
  const softSkills = parseSkills(d.skills.softSkills);

  return `
  <div class="resume-classic">
    <div class="rc-header">
      <div class="rc-name">${d.fullName || 'Your Name'}</div>
      <div class="rc-contact">
        ${d.email ? `<span><i class="fas fa-envelope"></i> ${d.email}</span>` : ''}
        ${d.phone ? `<span><i class="fas fa-phone"></i> ${d.phone}</span>` : ''}
        ${d.location ? `<span><i class="fas fa-map-marker-alt"></i> ${d.location}</span>` : ''}
        ${d.github ? `<span><a href="${formatUrl(d.github)}" target="_blank"><i class="fab fa-github"></i> GitHub</a></span>` : ''}
        ${d.linkedin ? `<span><a href="${formatUrl(d.linkedin)}" target="_blank"><i class="fab fa-linkedin"></i> LinkedIn</a></span>` : ''}
        ${d.website ? `<span><a href="${formatUrl(d.website)}" target="_blank"><i class="fas fa-globe"></i> Portfolio</a></span>` : ''}
      </div>
    </div>
    ${d.summary ? `
    <div class="rc-section">
      <div class="rc-section-title">Professional Summary</div>
      <p style="font-size:0.9rem;color:#444;line-height:1.5;margin:0;">${d.summary}</p>
    </div>` : ''}
    ${(frontendBackend.length || languagesConcepts.length || databaseTools.length || soft.length || aiMachineLearning.length || tools.length || softSkills.length) ? `
    <div class="rc-section">
      <div class="rc-section-title">Technical Skills</div>
      <div class="rc-skills-group">
        ${frontendBackend.length ? `<div class="rc-skill-row"><strong>Frontend & Backend:</strong> ${frontendBackend.join(', ')}</div>` : ''}
        ${languagesConcepts.length ? `<div class="rc-skill-row"><strong>Programming Languages & Core Concepts:</strong> ${languagesConcepts.join(', ')}</div>` : ''}
        ${databaseTools.length ? `<div class="rc-skill-row"><strong>Database & Tools:</strong> ${databaseTools.join(', ')}</div>` : ''}
        ${soft.length ? `<div class="rc-skill-row"><strong>Libraries & Frameworks:</strong> ${soft.join(', ')}</div>` : ''}
        ${aiMachineLearning.length ? `<div class="rc-skill-row"><strong>AI & Machine Learning:</strong> ${aiMachineLearning.join(', ')}</div>` : ''}
        ${tools.length ? `<div class="rc-skill-row"><strong>Tools:</strong> ${tools.join(', ')}</div>` : ''}
        ${softSkills.length ? `<div class="rc-skill-row"><strong>Soft Skills:</strong> ${softSkills.join(', ')}</div>` : ''}
      </div>
    </div>` : ''}
    ${d.experience.some(e => e.title || e.company) ? `
    <div class="rc-section">
      <div class="rc-section-title">Experience</div>
      ${d.experience.filter(e => e.title || e.company).map(e => `
        <div class="rc-entry">
          <div class="rc-project-header">
            <span class="rc-project-title">
              <strong>${e.title}</strong>${e.company ? ` · ${e.company}` : ''}
            </span>
            <span class="rc-project-tech">${e.startDate}${e.endDate ? ' — ' + e.endDate : ''}</span>
          </div>
          ${e.location ? `<div style="font-size:0.88rem;color:#666;font-style:italic;margin-top:1px;">${e.location}</div>` : ''}
          <div class="rc-entry-desc">${parseBullets(e.description)}</div>
        </div>
      `).join('')}
    </div>` : ''}
    ${d.projects.some(p => p.name) ? `
    <div class="rc-section">
      <div class="rc-section-title">Projects</div>
      ${d.projects.filter(p => p.name).map(p => `
        <div class="rc-entry">
          <div class="rc-project-header">
            <span class="rc-project-title">
              <strong>${p.name}</strong>
              ${p.link ? `
                <a href="${formatUrl(p.link)}" target="_blank" class="rc-project-link">
                  <i class="${p.link.includes('github') ? 'fab fa-github' : 'fas fa-link'}"></i> Link
                </a>` : ''}
            </span>
            <span class="rc-project-tech">${p.technologies || ''}</span>
          </div>
          <div class="rc-entry-desc">${parseBullets(p.description)}</div>
        </div>
      `).join('')}
    </div>` : ''}
    ${d.education.some(e => e.institution) ? `
    <div class="rc-section">
      <div class="rc-section-title">Education</div>
      ${d.education.filter(e => e.institution).map(e => `
        <div class="rc-entry">
          <div class="rc-edu-row-1">
            <strong>${e.degree}${e.field ? ' in ' + e.field : ''}, ${e.institution}</strong>
          </div>
          <div class="rc-edu-row-2">
            <span class="rc-edu-gpa">${e.gpa ? `GPA: ${e.gpa}` : ''}</span>
            <span class="rc-edu-dates">${e.startDate}${e.endDate ? ' — ' + e.endDate : ''}</span>
          </div>
          ${e.achievements ? `<div class="rc-entry-desc" style="margin-top: 4px;">${parseBullets(e.achievements)}</div>` : ''}
        </div>
      `).join('')}
    </div>` : ''}
    ${d.certifications.some(c => c.name) ? `
    <div class="rc-section">
      <div class="rc-section-title">Certifications</div>
      ${d.certifications.filter(c => c.name).map(c => `
        <div class="rc-cert-row">
          <strong>${c.name}</strong>
          <span class="rc-cert-meta">${c.issuer ? c.issuer : ''}${c.date ? ' · ' + c.date : ''}</span>
        </div>
      `).join('')}
    </div>` : ''}
    ${d.achievements ? `
    <div class="rc-section">
      <div class="rc-section-title">Achievements</div>
      <div class="rc-entry-desc" style="font-size:0.9rem;color:#444;">${parseBullets(d.achievements)}</div>
    </div>` : ''}
  </div>`;
}

function renderMinimal(d) {
  const frontendBackend = parseSkills(d.skills.frontendBackend);
  const languagesConcepts = parseSkills(d.skills.languagesConcepts);
  const databaseTools = parseSkills(d.skills.databaseTools);
  const soft = parseSkills(d.skills.soft);
  const aiMachineLearning = parseSkills(d.skills.aiMachineLearning);
  const tools = parseSkills(d.skills.tools);
  const softSkills = parseSkills(d.skills.softSkills);

  return `
  <div class="resume-minimal">
    <div class="rmn-header">
      <div>
        <div class="rmn-name">${d.fullName || 'Your Name'}</div>
        ${d.summary ? `<div class="rmn-tagline">${d.summary}</div>` : ''}
      </div>
      <div class="rmn-contact">
        ${d.email ? `<div><i class="fas fa-envelope"></i> ${d.email}</div>` : ''}
        ${d.phone ? `<div><i class="fas fa-phone"></i> ${d.phone}</div>` : ''}
        ${d.location ? `<div><i class="fas fa-map-marker-alt"></i> ${d.location}</div>` : ''}
        ${d.github ? `<div><a href="${formatUrl(d.github)}" target="_blank"><i class="fab fa-github"></i> GitHub</a></div>` : ''}
        ${d.linkedin ? `<div><a href="${formatUrl(d.linkedin)}" target="_blank"><i class="fab fa-linkedin"></i> LinkedIn</a></div>` : ''}
        ${d.website ? `<div><a href="${formatUrl(d.website)}" target="_blank"><i class="fas fa-globe"></i> Portfolio</a></div>` : ''}
      </div>
    </div>
    ${(frontendBackend.length || languagesConcepts.length || databaseTools.length || soft.length || aiMachineLearning.length || tools.length || softSkills.length) ? `
    <div class="rmn-section">
      <div class="rmn-section-title">Skills</div>
      <div class="rmn-skills-list">
        ${frontendBackend.length ? `<div class="rmn-skill-row"><div class="rmn-skill-line"></div><div class="rmn-skill-content"><strong>Frontend & Backend:</strong> ${frontendBackend.join(', ')}</div></div>` : ''}
        ${languagesConcepts.length ? `<div class="rmn-skill-row"><div class="rmn-skill-line"></div><div class="rmn-skill-content"><strong>Programming Languages & Core Concepts:</strong> ${languagesConcepts.join(', ')}</div></div>` : ''}
        ${databaseTools.length ? `<div class="rmn-skill-row"><div class="rmn-skill-line"></div><div class="rmn-skill-content"><strong>Database & Tools:</strong> ${databaseTools.join(', ')}</div></div>` : ''}
        ${soft.length ? `<div class="rmn-skill-row"><div class="rmn-skill-line"></div><div class="rmn-skill-content"><strong>Libraries & Frameworks:</strong> ${soft.join(', ')}</div></div>` : ''}
        ${aiMachineLearning.length ? `<div class="rmn-skill-row"><div class="rmn-skill-line"></div><div class="rmn-skill-content"><strong>AI & Machine Learning:</strong> ${aiMachineLearning.join(', ')}</div></div>` : ''}
        ${tools.length ? `<div class="rmn-skill-row"><div class="rmn-skill-line"></div><div class="rmn-skill-content"><strong>Tools:</strong> ${tools.join(', ')}</div></div>` : ''}
        ${softSkills.length ? `<div class="rmn-skill-row"><div class="rmn-skill-line"></div><div class="rmn-skill-content"><strong>Soft Skills:</strong> ${softSkills.join(', ')}</div></div>` : ''}
      </div>
    </div>` : ''}
    ${d.experience.some(e => e.title || e.company) ? `
    <div class="rmn-section">
      <div class="rmn-section-title">Experience</div>
      ${d.experience.filter(e => e.title || e.company).map(e => `
        <div class="rmn-exp-item">
          <div class="rmn-entry-title">
            ${e.title}${e.company ? ` · <span style="font-weight:600;color:#334155;">${e.company}</span>` : ''}
          </div>
          <div class="rmn-entry-tech">${e.startDate}${e.endDate ? ' — ' + e.endDate : ''}${e.location ? ' · ' + e.location : ''}</div>
          <div class="rmn-entry-body-container">
            <div class="rmn-entry-line"></div>
            <div class="rmn-entry-body">
              ${parseBullets(e.description)}
            </div>
          </div>
        </div>
      `).join('')}
    </div>` : ''}
    ${d.projects.some(p => p.name) ? `
    <div class="rmn-section">
      <div class="rmn-section-title">Projects</div>
      ${d.projects.filter(p => p.name).map(p => `
        <div class="rmn-project-item">
          <div class="rmn-entry-title">
            ${p.name}
            ${p.link ? `
              <a href="${formatUrl(p.link)}" target="_blank" class="rmn-link">
                <i class="fas fa-link"></i> Link
              </a>` : ''}
          </div>
          ${p.technologies ? `<div class="rmn-entry-tech">${p.technologies}</div>` : ''}
          <div class="rmn-entry-body-container">
            <div class="rmn-entry-line"></div>
            <div class="rmn-entry-body">
              ${parseBullets(p.description)}
            </div>
          </div>
        </div>
      `).join('')}
    </div>` : ''}
    ${d.education.some(e => e.institution) ? `
    <div class="rmn-section">
      <div class="rmn-section-title">Education</div>
      ${d.education.filter(e => e.institution).map(e => `
        <div class="rmn-edu-item">
          <div class="rmn-entry-title">${e.institution}</div>
          <div class="rmn-entry-body-container">
            <div class="rmn-entry-line"></div>
            <div class="rmn-entry-body">
              <div><strong>${e.degree}${e.field ? ' in ' + e.field : ''}</strong> · ${e.startDate}${e.endDate ? ' — ' + e.endDate : ''}${e.gpa ? ' · GPA: ' + e.gpa : ''}</div>
              ${e.achievements ? parseBullets(e.achievements) : ''}
            </div>
          </div>
        </div>
      `).join('')}
    </div>` : ''}
    ${d.certifications.some(c => c.name) ? `
    <div class="rmn-section">
      <div class="rmn-section-title">Certifications</div>
      ${d.certifications.filter(c => c.name).map(c => `
        <div class="rmn-cert-item">
          <div class="rmn-entry-title">${c.name}</div>
          <div class="rmn-entry-body-container">
            <div class="rmn-entry-line"></div>
            <div class="rmn-entry-body">
              <div>${c.issuer || ''}${c.date ? ' · ' + c.date : ''}</div>
            </div>
          </div>
        </div>
      `).join('')}
    </div>` : ''}
    ${d.achievements ? `
    <div class="rmn-section">
      <div class="rmn-section-title">Achievements</div>
      <div class="rmn-ach-item">
        <div class="rmn-entry-body-container">
          <div class="rmn-entry-line"></div>
          <div class="rmn-entry-body">
            ${parseBullets(d.achievements)}
          </div>
        </div>
      </div>
    </div>` : ''}
  </div>`;
}

function renderAcademic(d) {
  const frontendBackend = parseSkills(d.skills.frontendBackend);
  const languagesConcepts = parseSkills(d.skills.languagesConcepts);
  const databaseTools = parseSkills(d.skills.databaseTools);
  const soft = parseSkills(d.skills.soft);
  const aiMachineLearning = parseSkills(d.skills.aiMachineLearning);
  const tools = parseSkills(d.skills.tools);
  const softSkills = parseSkills(d.skills.softSkills);

  const contactItems = [];
  if (d.phone) contactItems.push(`<span><i class="fas fa-phone"></i> ${d.phone}</span>`);
  if (d.email) contactItems.push(`<span><i class="fas fa-envelope"></i> ${d.email}</span>`);
  if (d.location) contactItems.push(`<span><i class="fas fa-map-marker-alt"></i> ${d.location}</span>`);
  if (d.linkedin) contactItems.push(`<span><a href="${formatUrl(d.linkedin)}" target="_blank" class="ra-link"><i class="fab fa-linkedin"></i> LinkedIn</a></span>`);
  if (d.github) contactItems.push(`<span><a href="${formatUrl(d.github)}" target="_blank" class="ra-link"><i class="fab fa-github"></i> GitHub</a></span>`);
  if (d.website) contactItems.push(`<span><a href="${formatUrl(d.website)}" target="_blank" class="ra-link"><i class="fas fa-globe"></i> Portfolio</a></span>`);

  return `
  <div class="resume-academic">
    <div class="ra-header">
      <div class="ra-name">${d.fullName || 'Your Name'}</div>
      <div class="ra-contact">
        ${contactItems.join(' | ')}
      </div>
    </div>
    ${d.summary ? `
    <div class="ra-section">
      <div class="ra-section-title">Summary</div>
      <p class="ra-summary-text">${d.summary}</p>
    </div>` : ''}
    ${(frontendBackend.length || languagesConcepts.length || databaseTools.length || soft.length || aiMachineLearning.length || tools.length || softSkills.length) ? `
    <div class="ra-section">
      <div class="ra-section-title">Skills</div>
      <div class="ra-skills-list">
        ${frontendBackend.length ? `<div><strong>Frontend & Backend:</strong> ${frontendBackend.join(', ')}</div>` : ''}
        ${languagesConcepts.length ? `<div><strong>Programming Languages & Core Concepts:</strong> ${languagesConcepts.join(', ')}</div>` : ''}
        ${databaseTools.length ? `<div><strong>Database & Tools:</strong> ${databaseTools.join(', ')}</div>` : ''}
        ${soft.length ? `<div><strong>Libraries & Frameworks:</strong> ${soft.join(', ')}</div>` : ''}
        ${aiMachineLearning.length ? `<div><strong>AI & Machine Learning:</strong> ${aiMachineLearning.join(', ')}</div>` : ''}
        ${tools.length ? `<div><strong>Tools:</strong> ${tools.join(', ')}</div>` : ''}
        ${softSkills.length ? `<div><strong>Soft Skills:</strong> ${softSkills.join(', ')}</div>` : ''}
      </div>
    </div>` : ''}
    ${d.experience.some(e => e.title || e.company) ? `
    <div class="ra-section">
      <div class="ra-section-title">Experience</div>
      ${d.experience.filter(e => e.title || e.company).map(e => `
        <div class="ra-entry">
          <div class="ra-entry-header">
            <span><strong>${e.title}</strong>${e.company ? ` · <strong>${e.company}</strong>` : ''}</span>
            <span class="ra-right-align"><strong>${e.startDate}${e.endDate ? ' — ' + e.endDate : ''}</strong></span>
          </div>
          ${e.location ? `<div class="ra-entry-subtitle"><em>${e.location}</em></div>` : ''}
          <div class="ra-entry-desc">${parseBullets(e.description)}</div>
        </div>
      `).join('')}
    </div>` : ''}
    ${d.projects.some(p => p.name) ? `
    <div class="ra-section">
      <div class="ra-section-title">Projects</div>
      ${d.projects.filter(p => p.name).map(p => `
        <div class="ra-entry">
          <div class="ra-project-header">
            <span class="ra-project-title">
              <strong>${p.name}</strong>
              ${p.link ? `<a href="${formatUrl(p.link)}" target="_blank" class="ra-link"><i class="fas fa-link"></i> Link</a>` : ''}
            </span>
            <span class="ra-project-tech"><em>${p.technologies || ''}</em></span>
          </div>
          <div class="ra-entry-desc">${parseBullets(p.description)}</div>
        </div>
      `).join('')}
    </div>` : ''}
    ${d.education.some(e => e.institution) ? `
    <div class="ra-section">
      <div class="ra-section-title">Education</div>
      ${d.education.filter(e => e.institution).map(e => `
        <div class="ra-entry">
          <div class="ra-entry-header">
            <span><strong>${e.institution}</strong></span>
            <span class="ra-right-align"><strong>GPA: ${e.gpa || ''}</strong></span>
          </div>
          <div class="ra-entry-subheader-row">
            <span><em>${e.degree}${e.field ? ' in ' + e.field : ''}</em></span>
            <span class="ra-right-align"><em>${e.startDate}${e.endDate ? ' — ' + e.endDate : ''}</em></span>
          </div>
          ${e.achievements ? `<div class="ra-entry-desc" style="margin-top: 4px;">${parseBullets(e.achievements)}</div>` : ''}
        </div>
      `).join('')}
    </div>` : ''}
    ${d.certifications.some(c => c.name) ? `
    <div class="ra-section">
      <div class="ra-section-title">Certifications</div>
      <div class="ra-cert-desc">
        <ul class="bullet-list">
          ${d.certifications.filter(c => c.name).map(c => `
            <li class="bullet-item">
              <span class="bullet-marker">•</span>
              <span class="bullet-content">${c.name}${c.issuer ? ' — ' + c.issuer : ''}${c.date ? ' (' + c.date + ')' : ''}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    </div>` : ''}
    ${d.achievements ? `
    <div class="ra-section">
      <div class="ra-section-title">Achievements</div>
      <div class="ra-entry-desc">${parseBullets(d.achievements)}</div>
    </div>` : ''}
  </div>`;
}
