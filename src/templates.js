// ===== RESUME TEMPLATES =====
import { store } from './store.js';

function parseSkills(str) {
  return str ? str.split(',').map(s => s.trim()).filter(Boolean) : [];
}

function parseBullets(str) {
  if (!str) return '';
  const lines = str.split('\n').filter(l => l.trim());
  if (lines.length <= 1) {
    // Split single paragraph into sentences for bullet points
    const text = str.trim();
    const sentences = text.split(/(?<=[.!?])\s+/).filter(s => s.trim());
    if (sentences.length > 1) {
      return '<ul>' + sentences.map(s => `<li>${s.replace(/^[•\-\*]\s*/, '').trim()}</li>`).join('') + '</ul>';
    }
    return `<p>${str}</p>`;
  }
  return '<ul>' + lines.map(l => `<li>${l.replace(/^[•\-\*]\s*/, '')}</li>`).join('') + '</ul>';
}

export function renderResumeTemplate(template) {
  const d = store.formData;
  switch (template || store.selectedTemplate) {
    case 'modern': return renderModern(d);
    case 'classic': return renderClassic(d);
    case 'minimal': return renderMinimal(d);
    default: return renderModern(d);
  }
}

function renderModern(d) {
  const technicalSkills = parseSkills(d.skills.technical);
  const programmingLangs = parseSkills(d.skills.languages);
  const librariesFrameworks = parseSkills(d.skills.soft);
  const toolsPlatforms = parseSkills(d.skills.tools);
  const softSkills = parseSkills(d.skills.softSkills);
  return `
  <div class="resume-modern">
    <div class="rm-header">
      <div class="rm-header-left">
        <div class="rm-name">${d.fullName || 'Your Name'}</div>
        ${d.summary ? `<div class="rm-tagline">${d.summary}</div>` : ''}
      </div>
      <div class="rm-contact-right">
        ${d.email ? `<div>${d.email}</div>` : ''}
        ${d.phone ? `<div>${d.phone}</div>` : ''}
        ${d.github ? `<div><a href="${d.github}">${d.github.replace(/^https?:\/\//, '')}</a></div>` : ''}
        ${d.linkedin ? `<div><a href="${d.linkedin}">${d.linkedin.replace(/^https?:\/\//, '')}</a></div>` : ''}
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
                <span class="rm-entry-title">${p.name}</span>
                ${p.technologies ? `<span class="rm-entry-date">${p.technologies}</span>` : ''}
              </div>
              <div class="rm-entry-desc">${parseBullets(p.description)}</div>
            </div>
          `).join('')}
        </div>` : ''}
        ${d.certifications.some(c => c.name) ? `
        <div class="rm-section">
          <div class="rm-section-title">Certifications</div>
          ${d.certifications.filter(c => c.name).map(c => `
            <div class="rm-entry">
              <div class="rm-entry-header">
                <span class="rm-entry-title">${c.name}</span>
                <span class="rm-entry-date">${c.issuer || ''}${c.date ? ' · ' + c.date : ''}</span>
              </div>
            </div>
          `).join('')}
        </div>` : ''}
        ${d.achievements ? `
        <div class="rm-section">
          <div class="rm-section-title">Achievements</div>
          <div class="rm-entry-desc">${parseBullets(d.achievements)}</div>
        </div>` : ''}
      </div>
      <div class="rm-sidebar">
        ${(technicalSkills.length || programmingLangs.length || librariesFrameworks.length || toolsPlatforms.length || softSkills.length) ? `
        <div class="rm-section">
          <div class="rm-section-title">Skills</div>
          ${technicalSkills.length ? `
          <div class="rm-skill-category">
            <span class="rm-skill-category-title">Technical Skills:</span>
            <span class="rm-skill-category-list">${technicalSkills.join(', ')}</span>
          </div>` : ''}
          ${programmingLangs.length ? `
          <div class="rm-skill-category">
            <span class="rm-skill-category-title">Programming Languages:</span>
            <span class="rm-skill-category-list">${programmingLangs.join(', ')}</span>
          </div>` : ''}
          ${librariesFrameworks.length ? `
          <div class="rm-skill-category">
            <span class="rm-skill-category-title">Libraries & Frameworks:</span>
            <span class="rm-skill-category-list">${librariesFrameworks.join(', ')}</span>
          </div>` : ''}
          ${toolsPlatforms.length ? `
          <div class="rm-skill-category">
            <span class="rm-skill-category-title">Tools & Platforms:</span>
            <span class="rm-skill-category-list">${toolsPlatforms.join(', ')}</span>
          </div>` : ''}
          ${softSkills.length ? `
          <div class="rm-skill-category">
            <span class="rm-skill-category-title">Soft Skills:</span>
            <span class="rm-skill-category-list">${softSkills.join(', ')}</span>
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
      </div>
    </div>
  </div>`;
}

function renderClassic(d) {
  const allSkills = [...parseSkills(d.skills.technical), ...parseSkills(d.skills.languages), ...parseSkills(d.skills.tools), ...parseSkills(d.skills.soft), ...parseSkills(d.skills.softSkills)];
  return `
  <div class="resume-classic">
    <div class="rc-header">
      <div class="rc-name">${d.fullName || 'Your Name'}</div>
      <div class="rc-contact">
        ${d.email ? `<span>${d.email}</span>` : ''}
        ${d.phone ? `<span>${d.phone}</span>` : ''}
        ${d.location ? `<span>${d.location}</span>` : ''}
        ${d.website ? `<span>${d.website.replace(/^https?:\/\//, '')}</span>` : ''}
        ${d.github ? `<span>${d.github.replace(/^https?:\/\//, '')}</span>` : ''}
      </div>
    </div>
    ${d.summary ? `
    <div class="rc-section">
      <div class="rc-section-title">Professional Summary</div>
      <p style="font-size:0.9rem;color:#444;line-height:1.6;">${d.summary}</p>
    </div>` : ''}
    ${d.education.some(e => e.institution) ? `
    <div class="rc-section">
      <div class="rc-section-title">Education</div>
      ${d.education.filter(e => e.institution).map(e => `
        <div class="rc-entry">
          <div class="rc-entry-row">
            <span class="rc-entry-title">${e.degree}${e.field ? ' in ' + e.field : ''}${e.degree || e.field ? ',' : ''} ${e.institution}</span>
            <span class="rc-entry-loc">${e.location || ''}</span>
          </div>
          <div class="rc-entry-row">
            <span class="rc-entry-sub">${e.gpa ? 'GPA: ' + e.gpa : ''}</span>
            <span class="rc-entry-date">${e.startDate}${e.endDate ? ' — ' + e.endDate : ''}</span>
          </div>
          ${e.achievements ? `<div class="rc-entry-desc">${parseBullets(e.achievements)}</div>` : ''}
        </div>
      `).join('')}
    </div>` : ''}
    ${allSkills.length ? `
    <div class="rc-section">
      <div class="rc-section-title">Technical Skills</div>
      <div class="rc-skills">${allSkills.map(s => `<span class="rc-skill">${s}</span>`).join(' · ')}</div>
    </div>` : ''}
    ${d.experience.some(e => e.title || e.company) ? `
    <div class="rc-section">
      <div class="rc-section-title">Experience</div>
      ${d.experience.filter(e => e.title || e.company).map(e => `
        <div class="rc-entry">
          <div class="rc-entry-row">
            <span class="rc-entry-title">${e.title}${e.company ? ' · ' + e.company : ''}</span>
            <span class="rc-entry-loc">${e.location || ''}</span>
          </div>
          <div class="rc-entry-row">
            <span class="rc-entry-sub"></span>
            <span class="rc-entry-date">${e.startDate}${e.endDate ? ' — ' + e.endDate : ''}</span>
          </div>
          <div class="rc-entry-desc">${parseBullets(e.description)}</div>
        </div>
      `).join('')}
    </div>` : ''}
    ${d.projects.some(p => p.name) ? `
    <div class="rc-section">
      <div class="rc-section-title">Projects</div>
      ${d.projects.filter(p => p.name).map(p => `
        <div class="rc-entry">
          <div class="rc-entry-row">
            <span class="rc-entry-title">${p.name}</span>
            <span class="rc-entry-loc">${p.technologies || ''}</span>
          </div>
          <div class="rc-entry-desc">${parseBullets(p.description)}</div>
        </div>
      `).join('')}
    </div>` : ''}
    ${d.certifications.some(c => c.name) ? `
    <div class="rc-section">
      <div class="rc-section-title">Certifications</div>
      ${d.certifications.filter(c => c.name).map(c => `
        <div class="rc-entry">
          <div class="rc-entry-row">
            <span class="rc-entry-title">${c.name}</span>
            <span class="rc-entry-date">${c.issuer || ''}${c.date ? ' · ' + c.date : ''}</span>
          </div>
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
  const allSkills = [...parseSkills(d.skills.technical), ...parseSkills(d.skills.languages), ...parseSkills(d.skills.tools), ...parseSkills(d.skills.soft), ...parseSkills(d.skills.softSkills)];
  return `
  <div class="resume-minimal">
    <div class="rmn-header">
      <div>
        <div class="rmn-name">${d.fullName || 'Your Name'}</div>
        ${d.summary ? `<div class="rmn-tagline">${d.summary}</div>` : ''}
      </div>
      <div class="rmn-contact">
        ${d.email ? `${d.email}<br/>` : ''}
        ${d.phone ? `${d.phone}<br/>` : ''}
        ${d.location ? `${d.location}<br/>` : ''}
        ${d.website ? `${d.website.replace(/^https?:\/\//, '')}<br/>` : ''}
        ${d.github ? `${d.github.replace(/^https?:\/\//, '')}` : ''}
      </div>
    </div>
    ${d.experience.some(e => e.title || e.company) ? `
    <div class="rmn-section">
      <div class="rmn-section-title">Experience</div>
      ${d.experience.filter(e => e.title || e.company).map(e => `
        <div class="rmn-entry">
          <div class="rmn-entry-title">${e.title}${e.company ? ' at ' + e.company : ''}</div>
          <div class="rmn-entry-meta">${e.location ? e.location + ' · ' : ''}${e.startDate}${e.endDate ? ' — ' + e.endDate : ''}</div>
          <div class="rmn-entry-desc">${parseBullets(e.description)}</div>
        </div>
      `).join('')}
    </div>` : ''}
    ${d.education.some(e => e.institution) ? `
    <div class="rmn-section">
      <div class="rmn-section-title">Education</div>
      ${d.education.filter(e => e.institution).map(e => `
        <div class="rmn-entry">
          <div class="rmn-entry-title">${e.institution}</div>
          <div class="rmn-entry-meta">${e.degree}${e.field ? ' in ' + e.field : ''} · ${e.startDate}${e.endDate ? ' — ' + e.endDate : ''}${e.gpa ? ' · GPA: ' + e.gpa : ''}</div>
          ${e.achievements ? `<div class="rmn-entry-desc">${parseBullets(e.achievements)}</div>` : ''}
        </div>
      `).join('')}
    </div>` : ''}
    ${allSkills.length ? `
    <div class="rmn-section">
      <div class="rmn-section-title">Skills</div>
      <div class="rmn-skills">${allSkills.map(s => `<span class="rmn-skill">${s}</span>`).join('')}</div>
    </div>` : ''}
    ${d.projects.some(p => p.name) ? `
    <div class="rmn-section">
      <div class="rmn-section-title">Projects</div>
      ${d.projects.filter(p => p.name).map(p => `
        <div class="rmn-entry">
          <div class="rmn-entry-title">${p.name}</div>
          ${p.technologies ? `<div class="rmn-entry-meta">${p.technologies}</div>` : ''}
          <div class="rmn-entry-desc">${parseBullets(p.description)}</div>
        </div>
      `).join('')}
    </div>` : ''}
    ${d.certifications.some(c => c.name) ? `
    <div class="rmn-section">
      <div class="rmn-section-title">Certifications</div>
      ${d.certifications.filter(c => c.name).map(c => `
        <div class="rmn-entry">
          <div class="rmn-entry-title">${c.name}</div>
          <div class="rmn-entry-meta">${c.issuer || ''}${c.date ? ' · ' + c.date : ''}</div>
        </div>
      `).join('')}
    </div>` : ''}
    ${d.achievements ? `
    <div class="rmn-section">
      <div class="rmn-section-title">Achievements</div>
      <div style="padding-left:16px;border-left:2px solid #e2e8f0;font-size:0.9rem;color:#475569;">${parseBullets(d.achievements)}</div>
    </div>` : ''}
  </div>`;
}
