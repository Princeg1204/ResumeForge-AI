// ===== DATA STORE =====
export const store = {
  currentPage: 'landing',
  currentStep: 0,
  selectedTemplate: 'modern',
  previewTab: 'resume',
  formData: {
    fullName: '', email: '', phone: '', location: '', website: '', linkedin: '', github: '',
    summary: '',
    education: [{ institution: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', achievements: '' }],
    experience: [{ company: '', title: '', location: '', startDate: '', endDate: '', description: '' }],
    projects: [{ name: '', description: '', technologies: '', link: '' }],
    skills: { technical: '', languages: '', tools: '', soft: '', softSkills: '' },
    certifications: [{ name: '', issuer: '', date: '', link: '' }],
    achievements: ''
  }
};

export function updateFormData(section, data) {
  if (typeof section === 'string' && typeof data === 'object' && !Array.isArray(data)) {
    store.formData[section] = { ...store.formData[section], ...data };
  } else {
    store.formData[section] = data;
  }
}

export function navigate(page) {
  store.currentPage = page;
  window.dispatchEvent(new CustomEvent('navigate', { detail: page }));
}
