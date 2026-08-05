// ===== FORM BUILDER =====
import { store, navigate } from './store.js';

const STEPS = [
  { id: 'personal', label: 'Personal', icon: 'fa-user' },
  { id: 'education', label: 'Education', icon: 'fa-graduation-cap' },
  { id: 'experience', label: 'Experience', icon: 'fa-briefcase' },
  { id: 'skills', label: 'Skills', icon: 'fa-code' },
  { id: 'projects', label: 'Projects', icon: 'fa-diagram-project' },
  { id: 'extras', label: 'More', icon: 'fa-star' },
  { id: 'template', label: 'Template', icon: 'fa-palette' }
];

export function renderBuilder() {
  const step = store.currentStep;
  return `
  <nav class="navbar" id="navbar">
    <a href="#" class="nav-logo" id="nav-logo-builder">⚡ ResumeForge</a>
    <div class="nav-links">
      <button class="nav-cta" id="back-to-home"><i class="fas fa-arrow-left"></i> Home</button>
    </div>
  </nav>
  <div class="builder-page">
    <div class="builder-container">
      <div class="builder-header">
        <h1>Build Your Resume</h1>
        <p>Fill in each section below. Your resume will be generated automatically.</p>
      </div>
      ${renderProgress(step)}
      <div id="form-content">
        ${renderStepContent(step)}
      </div>
    </div>
  </div>`;
}

function renderProgress(current) {
  return `
  <div class="progress-bar">
    ${STEPS.map((s, i) => `
      <div class="progress-step">
        <div class="progress-dot ${i < current ? 'completed' : ''} ${i === current ? 'active' : ''}" data-step="${i}">
          ${i < current ? '<i class="fas fa-check" style="font-size:0.7rem"></i>' : (i + 1)}
          <span class="progress-label">${s.label}</span>
        </div>
        ${i < STEPS.length - 1 ? `<div class="progress-line ${i < current ? 'active' : ''}"></div>` : ''}
      </div>
    `).join('')}
  </div>`;
}

function renderStepContent(step) {
  const d = store.formData;
  switch (step) {
    case 0: return renderPersonal(d);
    case 1: return renderEducation(d);
    case 2: return renderExperience(d);
    case 3: return renderSkills(d);
    case 4: return renderProjects(d);
    case 5: return renderExtras(d);
    case 6: return renderTemplateSelection();
    default: return '';
  }
}

function renderPersonal(d) {
  return `
  <div class="form-section">
    <h2><i class="fas fa-user"></i> Personal Information</h2>
    <p class="form-desc">Tell us about yourself. This information will appear at the top of your resume.</p>
    <div class="form-row">
      <div class="form-group">
        <label>Full Name <span class="required">*</span></label>
        <input type="text" id="fullName" value="${d.fullName}" placeholder="e.g. John Doe" />
      </div>
      <div class="form-group">
        <label>Email <span class="required">*</span></label>
        <input type="email" id="email" value="${d.email}" placeholder="john@example.com" />
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Phone</label>
        <input type="tel" id="phone" value="${d.phone}" placeholder="+1 (555) 000-0000" />
      </div>
      <div class="form-group">
        <label>Location</label>
        <input type="text" id="location" value="${d.location}" placeholder="City, State" />
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Website / Portfolio</label>
        <input type="url" id="website" value="${d.website}" placeholder="https://yoursite.com" />
      </div>
      <div class="form-group">
        <label>LinkedIn</label>
        <input type="url" id="linkedin" value="${d.linkedin}" placeholder="https://linkedin.com/in/you" />
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>GitHub</label>
        <input type="url" id="github" value="${d.github}" placeholder="https://github.com/you" />
      </div>
      <div class="form-group">
        <label>Designation / Professional Title (Portfolio Only)</label>
        <input type="text" id="designation" value="${d.designation || ''}" placeholder="e.g. Aspiring Data Scientist & AI Enthusiast" />
      </div>
    </div>
    <div class="form-group">
      <label>Professional Summary</label>
      <textarea id="summary" rows="4" placeholder="Write a brief summary about yourself, your skills, and career goals...">${d.summary}</textarea>
    </div>
    ${renderFormNav(0)}
  </div>`;
}

function renderEducation(d) {
  return `
  <div class="form-section">
    <h2><i class="fas fa-graduation-cap"></i> Education</h2>
    <p class="form-desc">Add your educational background. You can add multiple entries.</p>
    <div id="education-entries">
      ${d.education.map((edu, i) => {
        const type = edu.type || 'university';
        return `
        <div class="entry-card" data-index="${i}">
          <div class="entry-header">
            <h4>Education #${i + 1}</h4>
            ${d.education.length > 1 ? `<button class="btn-remove" data-remove="education" data-index="${i}"><i class="fas fa-trash"></i> Remove</button>` : ''}
          </div>
          <div class="form-group" style="margin-bottom: 20px;">
            <label>Education Type</label>
            <select data-field="education" data-index="${i}" data-key="type" class="form-select-type" style="width: 100%; padding: 12px 16px; background: var(--bg-dark); border: 1px solid var(--border); border-radius: var(--radius-sm); color: var(--text-primary); font-size: 0.95rem; transition: var(--transition);">
              <option value="university" ${type === 'university' ? 'selected' : ''}>University / Higher Education</option>
              <option value="school10" ${type === 'school10' ? 'selected' : ''}>10th Standard (High School)</option>
              <option value="school12" ${type === 'school12' ? 'selected' : ''}>12th Standard (Higher Secondary)</option>
            </select>
          </div>
          
          ${type === 'school10' ? `
            <div class="form-row">
              <div class="form-group">
                <label>School Name <span class="required">*</span></label>
                <input type="text" data-field="education" data-index="${i}" data-key="institution" value="${edu.institution || ''}" placeholder="e.g. School Name" />
              </div>
              <div class="form-group">
                <label>Standard</label>
                <input type="text" data-field="education" data-index="${i}" data-key="degree" value="${edu.degree || '10th Standard'}" placeholder="e.g. 10th Standard" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Year of Passing</label>
                <input type="text" data-field="education" data-index="${i}" data-key="endDate" value="${edu.endDate || ''}" placeholder="e.g. 2021" />
              </div>
              <div class="form-group">
                <label>Percentage / GPA</label>
                <input type="text" data-field="education" data-index="${i}" data-key="gpa" value="${edu.gpa || ''}" placeholder="e.g. 85% or 8.5/10" />
              </div>
            </div>
          ` : type === 'school12' ? `
            <div class="form-row">
              <div class="form-group">
                <label>School Name <span class="required">*</span></label>
                <input type="text" data-field="education" data-index="${i}" data-key="institution" value="${edu.institution || ''}" placeholder="e.g. School Name" />
              </div>
              <div class="form-group">
                <label>Standard</label>
                <input type="text" data-field="education" data-index="${i}" data-key="degree" value="${edu.degree || '12th Standard'}" placeholder="e.g. 12th Standard" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Stream / Field of Study</label>
                <input type="text" data-field="education" data-index="${i}" data-key="field" value="${edu.field || ''}" placeholder="e.g. Science, Commerce, Arts" />
              </div>
              <div class="form-group">
                <label>Year of Passing</label>
                <input type="text" data-field="education" data-index="${i}" data-key="endDate" value="${edu.endDate || ''}" placeholder="e.g. 2023" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Percentage / GPA</label>
                <input type="text" data-field="education" data-index="${i}" data-key="gpa" value="${edu.gpa || ''}" placeholder="e.g. 90% or 9.0/10" />
              </div>
              <div class="form-group"></div>
            </div>
          ` : `
            <div class="form-row">
              <div class="form-group">
                <label>Institution <span class="required">*</span></label>
                <input type="text" data-field="education" data-index="${i}" data-key="institution" value="${edu.institution || ''}" placeholder="University Name" />
              </div>
              <div class="form-group">
                <label>Degree</label>
                <input type="text" data-field="education" data-index="${i}" data-key="degree" value="${edu.degree || ''}" placeholder="Bachelor of Science" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Field of Study</label>
                <input type="text" data-field="education" data-index="${i}" data-key="field" value="${edu.field || ''}" placeholder="Computer Science" />
              </div>
              <div class="form-group">
                <label>GPA</label>
                <input type="text" data-field="education" data-index="${i}" data-key="gpa" value="${edu.gpa || ''}" placeholder="3.8/4.0" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Start Date</label>
                <input type="text" data-field="education" data-index="${i}" data-key="startDate" value="${edu.startDate || ''}" placeholder="Aug 2020" />
              </div>
              <div class="form-group">
                <label>End Date</label>
                <input type="text" data-field="education" data-index="${i}" data-key="endDate" value="${edu.endDate || ''}" placeholder="May 2024 or Present" />
              </div>
            </div>
            <div class="form-group">
              <label>Achievements / Notes</label>
              <textarea data-field="education" data-index="${i}" data-key="achievements" rows="2" placeholder="Dean's List, relevant coursework, honors...">${edu.achievements || ''}</textarea>
            </div>
          `}
        </div>
      `;}).join('')}
    </div>
    <button class="btn-add" id="add-education"><i class="fas fa-plus"></i> Add Another Education</button>
    ${renderFormNav(1)}
  </div>`;
}

function renderExperience(d) {
  return `
  <div class="form-section">
    <h2><i class="fas fa-briefcase"></i> Work Experience</h2>
    <p class="form-desc">List your professional experience, starting with the most recent.</p>
    <div id="experience-entries">
      ${d.experience.map((exp, i) => `
        <div class="entry-card" data-index="${i}">
          <div class="entry-header">
            <h4>Experience #${i + 1}</h4>
            ${d.experience.length > 1 ? `<button class="btn-remove" data-remove="experience" data-index="${i}"><i class="fas fa-trash"></i> Remove</button>` : ''}
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Job Title <span class="required">*</span></label>
              <input type="text" data-field="experience" data-index="${i}" data-key="title" value="${exp.title}" placeholder="Software Engineer" />
            </div>
            <div class="form-group">
              <label>Company <span class="required">*</span></label>
              <input type="text" data-field="experience" data-index="${i}" data-key="company" value="${exp.company}" placeholder="Google" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Location</label>
              <input type="text" data-field="experience" data-index="${i}" data-key="location" value="${exp.location}" placeholder="San Francisco, CA" />
            </div>
            <div class="form-group">
              <label>Duration</label>
              <div class="form-row">
                <input type="text" data-field="experience" data-index="${i}" data-key="startDate" value="${exp.startDate}" placeholder="Jan 2022" />
                <input type="text" data-field="experience" data-index="${i}" data-key="endDate" value="${exp.endDate}" placeholder="Present" />
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea data-field="experience" data-index="${i}" data-key="description" rows="4" placeholder="Describe your responsibilities and achievements. Use bullet points by starting lines with •">${exp.description}</textarea>
          </div>
        </div>
      `).join('')}
    </div>
    <button class="btn-add" id="add-experience"><i class="fas fa-plus"></i> Add Another Experience</button>
    ${renderFormNav(2)}
  </div>`;
}

function renderSkills(d) {
  return `
  <div class="form-section">
    <h2><i class="fas fa-code"></i> Skills</h2>
    <p class="form-desc">List your skills separated by commas.</p>
    <div class="form-group">
      <label>Frontend & Backend</label>
      <textarea id="skills-frontendBackend" rows="3" placeholder="HTML, CSS, JavaScript, React, Node.js, Express, Python, Django...">${d.skills.frontendBackend || ''}</textarea>
    </div>
    <div class="form-group">
      <label>Programming Languages & Core Concepts</label>
      <textarea id="skills-languagesConcepts" rows="3" placeholder="JavaScript, Python, Java, C++, DSA, OOP, Git...">${d.skills.languagesConcepts || ''}</textarea>
    </div>
    <div class="form-group">
      <label>Database & Tools</label>
      <textarea id="skills-databaseTools" rows="2" placeholder="MySQL, PostgreSQL, MongoDB, Git, Docker, VS Code...">${d.skills.databaseTools || ''}</textarea>
    </div>
    <div class="form-group">
      <label>Libraries & Frameworks</label>
      <textarea id="skills-soft" rows="2" placeholder="React, Next.js, Gatsby, Node.js, Express...">${d.skills.soft || ''}</textarea>
    </div>
    <div class="form-group">
      <label>AI & Machine Learning</label>
      <textarea id="skills-aiMachineLearning" rows="2" placeholder="Python, TensorFlow, PyTorch, Keras, OpenCV, Scikit-learn, NLP...">${d.skills.aiMachineLearning || ''}</textarea>
    </div>
    <div class="form-group">
      <label>Tools</label>
      <textarea id="skills-tools" rows="2" placeholder="Git, GitHub, VS Code, Docker, AWS, GCP, Jupyter...">${d.skills.tools || ''}</textarea>
    </div>
    <div class="form-group">
      <label>Soft Skills</label>
      <textarea id="skills-softSkills" rows="2" placeholder="Communication, Teamwork, Problem Solving, Leadership, Time Management...">${d.skills.softSkills || ''}</textarea>
    </div>
    ${renderFormNav(3)}
  </div>`;
}

function renderProjects(d) {
  return `
  <div class="form-section">
    <h2><i class="fas fa-diagram-project"></i> Projects</h2>
    <p class="form-desc">Showcase your best projects and side work.</p>
    <div id="project-entries">
      ${d.projects.map((proj, i) => `
        <div class="entry-card" data-index="${i}">
          <div class="entry-header">
            <h4>Project #${i + 1}</h4>
            ${d.projects.length > 1 ? `<button class="btn-remove" data-remove="projects" data-index="${i}"><i class="fas fa-trash"></i> Remove</button>` : ''}
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Project Name <span class="required">*</span></label>
              <input type="text" data-field="projects" data-index="${i}" data-key="name" value="${proj.name}" placeholder="My Awesome Project" />
            </div>
            <div class="form-group">
              <label>Technologies Used</label>
              <input type="text" data-field="projects" data-index="${i}" data-key="technologies" value="${proj.technologies}" placeholder="React, Node.js, MongoDB" />
            </div>
          </div>
          <div class="form-group">
            <label>Project Link</label>
            <input type="url" data-field="projects" data-index="${i}" data-key="link" value="${proj.link}" placeholder="https://github.com/you/project" />
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea data-field="projects" data-index="${i}" data-key="description" rows="3" placeholder="Describe what the project does, your role, and the impact...">${proj.description}</textarea>
          </div>
        </div>
      `).join('')}
    </div>
    <button class="btn-add" id="add-project"><i class="fas fa-plus"></i> Add Another Project</button>
    ${renderFormNav(4)}
  </div>`;
}

function renderExtras(d) {
  return `
  <div class="form-section">
    <h2><i class="fas fa-star"></i> Certifications & Achievements</h2>
    <p class="form-desc">Add any certifications, awards, or notable achievements.</p>
    <h3 style="font-size:1.1rem;margin-bottom:16px;color:var(--primary-light);">Certifications</h3>
    <div id="cert-entries">
      ${d.certifications.map((cert, i) => `
        <div class="entry-card" data-index="${i}">
          <div class="entry-header">
            <h4>Certification #${i + 1}</h4>
            ${d.certifications.length > 1 ? `<button class="btn-remove" data-remove="certifications" data-index="${i}"><i class="fas fa-trash"></i> Remove</button>` : ''}
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Certification Name</label>
              <input type="text" data-field="certifications" data-index="${i}" data-key="name" value="${cert.name}" placeholder="AWS Solutions Architect" />
            </div>
            <div class="form-group">
              <label>Issuing Organization</label>
              <input type="text" data-field="certifications" data-index="${i}" data-key="issuer" value="${cert.issuer}" placeholder="Amazon Web Services" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Date</label>
              <input type="text" data-field="certifications" data-index="${i}" data-key="date" value="${cert.date}" placeholder="Jan 2024" />
            </div>
            <div class="form-group">
              <label>Link</label>
              <input type="url" data-field="certifications" data-index="${i}" data-key="link" value="${cert.link}" placeholder="https://credential-url.com" />
            </div>
          </div>
        </div>
      `).join('')}
    </div>
    <button class="btn-add" id="add-cert"><i class="fas fa-plus"></i> Add Another Certification</button>
    <div class="form-group" style="margin-top:28px;">
      <h3 style="font-size:1.1rem;margin-bottom:12px;color:var(--primary-light);">Achievements & Awards</h3>
      <textarea id="achievements" rows="4" placeholder="• Dean's List 2022-2024&#10;• First place in Hackathon XYZ&#10;• Published research paper on...">${d.achievements}</textarea>
    </div>
    ${renderFormNav(5)}
  </div>`;
}

function renderTemplateSelection() {
  const templates = [
    { id: 'modern', name: 'Modern', desc: 'Two-column layout with color accents', color: '#4F46E5' },
    { id: 'classic', name: 'Classic', desc: 'Traditional professional format', color: '#1a1a1a' },
    { id: 'minimal', name: 'Minimal', desc: 'Clean and elegant with subtle touches', color: '#94a3b8' },
    { id: 'academic', name: 'Academic', desc: 'Centered header with standard ATS-friendly layout', color: '#111827' }
  ];
  return `
  <div class="form-section">
    <h2><i class="fas fa-palette"></i> Choose Your Template</h2>
    <p class="form-desc">Select a resume template that best represents your style.</p>
    <div class="templates-grid">
      ${templates.map(t => `
        <div class="template-card ${store.selectedTemplate === t.id ? 'selected' : ''}" data-template="${t.id}" id="template-${t.id}">
          <div class="template-preview">
            <div class="template-check"><i class="fas fa-check"></i></div>
            ${getTemplateThumb(t.id, t.color)}
          </div>
          <h3>${t.name}</h3>
          <p>${t.desc}</p>
        </div>
      `).join('')}
    </div>
    <div class="form-nav" style="margin-top:32px;">
      <button class="btn-secondary" id="form-prev"><i class="fas fa-arrow-left"></i> Back</button>
      <button class="btn-primary" id="form-preview"><i class="fas fa-eye"></i> Preview Resume</button>
    </div>
  </div>`;
}

function getTemplateThumb(id, color) {
  const styles = {
    modern: `<div style="padding:20px;font-family:Inter,sans-serif;height:100%;">
      <div style="font-size:18px;font-weight:900;color:#1a1a1a;">John Doe</div>
      <div style="font-size:8px;color:#64748b;margin-bottom:10px;">Software Engineer</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;height:calc(100% - 50px);">
        <div>
          <div style="font-size:7px;font-weight:700;color:${color};text-transform:uppercase;margin-bottom:6px;border-bottom:1.5px solid ${color};padding-bottom:3px;">Experience</div>
          <div style="background:#f1f5f9;height:12px;border-radius:2px;margin-bottom:4px;width:90%"></div>
          <div style="background:#f1f5f9;height:8px;border-radius:2px;margin-bottom:3px;width:80%"></div>
          <div style="background:#f1f5f9;height:8px;border-radius:2px;margin-bottom:8px;width:70%"></div>
          <div style="background:#f1f5f9;height:12px;border-radius:2px;margin-bottom:4px;width:85%"></div>
          <div style="background:#f1f5f9;height:8px;border-radius:2px;margin-bottom:3px;width:75%"></div>
        </div>
        <div>
          <div style="font-size:7px;font-weight:700;color:${color};text-transform:uppercase;margin-bottom:6px;border-bottom:1.5px solid ${color};padding-bottom:3px;">Skills</div>
          <div style="display:flex;flex-wrap:wrap;gap:3px;">
            <div style="background:#EEF2FF;padding:2px 6px;border-radius:2px;font-size:6px;color:${color};">React</div>
            <div style="background:#EEF2FF;padding:2px 6px;border-radius:2px;font-size:6px;color:${color};">Node</div>
            <div style="background:#EEF2FF;padding:2px 6px;border-radius:2px;font-size:6px;color:${color};">Python</div>
          </div>
        </div>
      </div>
    </div>`,
    classic: `<div style="padding:20px;font-family:Inter,sans-serif;height:100%;text-align:center;">
      <div style="font-size:16px;font-weight:900;text-transform:uppercase;letter-spacing:2px;">JOHN DOE</div>
      <div style="font-size:7px;color:#888;margin:6px 0 10px;">john@email.com | (555) 000-0000</div>
      <div style="border-top:2.5px solid #1a1a1a;text-align:left;padding-top:10px;">
        <div style="font-size:8px;font-weight:700;text-transform:uppercase;letter-spacing:1px;border-bottom:1px solid #333;padding-bottom:3px;margin-bottom:6px;">Experience</div>
        <div style="background:#f1f5f9;height:10px;border-radius:2px;margin-bottom:3px;width:90%"></div>
        <div style="background:#f1f5f9;height:7px;border-radius:2px;margin-bottom:3px;width:80%"></div>
        <div style="background:#f1f5f9;height:7px;border-radius:2px;margin-bottom:8px;width:70%"></div>
        <div style="font-size:8px;font-weight:700;text-transform:uppercase;letter-spacing:1px;border-bottom:1px solid #333;padding-bottom:3px;margin-bottom:6px;">Education</div>
        <div style="background:#f1f5f9;height:10px;border-radius:2px;margin-bottom:3px;width:85%"></div>
        <div style="background:#f1f5f9;height:7px;border-radius:2px;width:60%"></div>
      </div>
    </div>`,
    minimal: `<div style="padding:20px;font-family:Inter,sans-serif;height:100%;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px;">
        <div>
          <div style="font-size:18px;font-weight:800;">John Doe</div>
          <div style="font-size:7px;color:#94a3b8;">Software Engineer</div>
        </div>
        <div style="text-align:right;font-size:6px;color:#94a3b8;line-height:1.6;">john@email.com<br/>(555)000-0000</div>
      </div>
      <div style="font-size:7px;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:#94a3b8;margin-bottom:8px;">Experience</div>
      <div style="padding-left:10px;border-left:2px solid #e2e8f0;margin-bottom:12px;">
        <div style="background:#f1f5f9;height:9px;border-radius:2px;margin-bottom:3px;width:80%"></div>
        <div style="background:#f1f5f9;height:6px;border-radius:2px;width:60%"></div>
      </div>
      <div style="font-size:7px;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:#94a3b8;margin-bottom:8px;">Skills</div>
      <div style="display:flex;gap:3px;flex-wrap:wrap;">
        <div style="border:1px solid #e2e8f0;padding:2px 8px;border-radius:50px;font-size:6px;color:#475569;">React</div>
        <div style="border:1px solid #e2e8f0;padding:2px 8px;border-radius:50px;font-size:6px;color:#475569;">Node</div>
      </div>
    </div>`,
    academic: `<div style="padding:20px;font-family:Inter,sans-serif;height:100%;text-align:center;">
      <div style="font-size:15px;font-weight:900;color:#111827;">JOHN DOE</div>
      <div style="font-size:6.5px;color:#4b5563;margin:4px 0 8px;">john@email.com | (555) 000-0000 | LinkedIn</div>
      <div style="border-top:1px solid #d1d5db;margin:6px 0;width:100%;"></div>
      <div style="text-align:left;">
        <div style="font-size:7.5px;font-weight:700;text-transform:uppercase;border-bottom:1px solid #9ca3af;padding-bottom:2px;margin-bottom:4px;">Education</div>
        <div style="display:flex;justify-content:space-between;margin-bottom:2px;">
          <span style="font-size:6.5px;font-weight:700;">University Name</span>
          <span style="font-size:6.5px;">GPA: 3.8/4.0</span>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
          <span style="font-size:6px;font-style:italic;">Bachelor of Science</span>
          <span style="font-size:6px;font-style:italic;">2020 - 2024</span>
        </div>
      </div>
    </div>`
  };
  return styles[id] || '';
}

function renderFormNav(step) {
  return `
  <div class="form-nav">
    ${step > 0 ? `<button class="btn-secondary" id="form-prev"><i class="fas fa-arrow-left"></i> Previous</button>` : '<div></div>'}
    <button class="btn-primary" id="form-next">${step === STEPS.length - 1 ? '<i class="fas fa-eye"></i> Preview' : 'Next <i class="fas fa-arrow-right"></i>'}</button>
  </div>`;
}

// Save current form data from DOM
function saveCurrentStep() {
  const d = store.formData;
  const step = store.currentStep;

  if (step === 0) {
    ['fullName', 'email', 'phone', 'location', 'website', 'linkedin', 'github', 'summary', 'designation'].forEach(f => {
      const el = document.getElementById(f);
      if (el) d[f] = el.value;
    });
  } else if (step === 3) {
    ['frontendBackend', 'languagesConcepts', 'databaseTools', 'soft', 'aiMachineLearning', 'tools', 'softSkills'].forEach(f => {
      const el = document.getElementById(`skills-${f}`);
      if (el) d.skills[f] = el.value;
    });
  } else if (step === 5) {
    const el = document.getElementById('achievements');
    if (el) d.achievements = el.value;
  }

  // Save dynamic entries
  document.querySelectorAll('[data-field]').forEach(el => {
    const field = el.dataset.field;
    const idx = parseInt(el.dataset.index);
    const key = el.dataset.key;
    if (d[field] && d[field][idx]) {
      d[field][idx][key] = el.value;
    }
  });
}

export function bindBuilderEvents() {
  document.getElementById('nav-logo-builder')?.addEventListener('click', (e) => {
    e.preventDefault();
    navigate('landing');
  });
  document.getElementById('back-to-home')?.addEventListener('click', () => navigate('landing'));

  // Next/Prev
  document.getElementById('form-next')?.addEventListener('click', () => {
    saveCurrentStep();
    if (store.currentStep < STEPS.length - 1) {
      store.currentStep++;
      updateFormUI();
    } else {
      navigate('preview');
    }
  });

  document.getElementById('form-prev')?.addEventListener('click', () => {
    saveCurrentStep();
    if (store.currentStep > 0) {
      store.currentStep--;
      updateFormUI();
    }
  });

  document.getElementById('form-preview')?.addEventListener('click', () => {
    saveCurrentStep();
    navigate('preview');
  });

  // Progress dots
  document.querySelectorAll('.progress-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      saveCurrentStep();
      store.currentStep = parseInt(dot.dataset.step);
      updateFormUI();
    });
    dot.style.cursor = 'pointer';
  });

  // Template selection
  document.querySelectorAll('.template-card').forEach(card => {
    card.addEventListener('click', () => {
      store.selectedTemplate = card.dataset.template;
      document.querySelectorAll('.template-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
    });
  });

  // Add entries
  document.getElementById('add-education')?.addEventListener('click', () => {
    saveCurrentStep();
    store.formData.education.push({ type: 'university', institution: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', achievements: '' });
    updateFormUI();
  });
  document.getElementById('add-experience')?.addEventListener('click', () => {
    saveCurrentStep();
    store.formData.experience.push({ company: '', title: '', location: '', startDate: '', endDate: '', description: '' });
    updateFormUI();
  });
  document.getElementById('add-project')?.addEventListener('click', () => {
    saveCurrentStep();
    store.formData.projects.push({ name: '', description: '', technologies: '', link: '' });
    updateFormUI();
  });
  document.getElementById('add-cert')?.addEventListener('click', () => {
    saveCurrentStep();
    store.formData.certifications.push({ name: '', issuer: '', date: '', link: '' });
    updateFormUI();
  });

  // Remove entries
  document.querySelectorAll('.btn-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      saveCurrentStep();
      const field = btn.dataset.remove;
      const idx = parseInt(btn.dataset.index);
      store.formData[field].splice(idx, 1);
      updateFormUI();
    });
  });

  // Education type change listener
  document.querySelectorAll('[data-key="type"]').forEach(select => {
    select.addEventListener('change', () => {
      saveCurrentStep();
      updateFormUI();
    });
  });
}

function updateFormUI() {
  const app = document.getElementById('app');
  app.innerHTML = renderBuilder();
  bindBuilderEvents();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
