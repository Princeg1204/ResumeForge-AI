// ===== DATA STORE =====
export const store = {
  currentPage: 'landing',
  currentStep: 0,
  selectedTemplate: 'modern',
  previewTab: 'resume',
  formData: {
    fullName: 'Gajera Prince',
    email: 'gajerap081@gmail.com',
    phone: '+918160546350',
    location: 'Rajkot, Gujarat',
    website: '',
    linkedin: 'https://linkedin.com/in/gajera-prince',
    github: 'https://github.com/Princeg1204',
    designation: 'Data Analyst',
    summary: 'Data Analyst with hands-on experience in building end-to-end analytics solutions using Python, SQL, Power BI, Pandas, and NumPy, focused on sales analytics and dashboard reporting.',
    education: [
      {
        type: 'university',
        institution: 'Marwadi University',
        degree: 'Bachelor of Technology',
        field: 'Information Technology',
        startDate: 'June 2023',
        endDate: 'March 2027',
        gpa: '7.79/10',
        achievements: ''
      }
    ],
    experience: [
      {
        company: '',
        title: '',
        location: '',
        startDate: '',
        endDate: '',
        description: ''
      }
    ],
    projects: [
      {
        name: 'Pharmacy Sales & Inventory Analytics Dashboard',
        technologies: 'Power BI, Python, SQL, PostgreSQL, OpenPyXL, DAX',
        link: 'https://github.com/Princeg1204',
        description: '• Built an end-to-end analytics solution for pharmacy sales and inventory monitoring using Python, SQL, Power BI, Pandas, and NumPy.\n• The project processes and analysis retail transaction data to track revenue, profit, orders, customers, product performance, and inventory health.\n• Cleaned and transformed raw data, created reusable DAX measures, and developed a 4-page interactive Power BI dashboard with executive KPIs, trend analysis, category-wise performance, customer insights, and low-stock monitoring.'
      },
      {
        name: 'Road Accident Severity Prediction',
        technologies: 'Python, Pandas, NumPy, Matplotlib, Seaborn',
        link: 'https://github.com/Princeg1204',
        description: '• Developed a Machine Learning model to predict road accident severity using the US Accidents dataset.\n• Performed data cleaning, preprocessing, feature engineering, and exploratory data analysis (EDA) to identify key accident factors.\n• Trained and compared multiple classification models including Logistic Regression, Decision Tree, and Random Forest.\n• Decision Tree achieved the highest accuracy of approximately 89.5% for severity classification.'
      }
    ],
    skills: {
      frontendBackend: 'Data Analysis, Dashboard Development, Business Intelligence, Data Modeling',
      languagesConcepts: 'Python, SQL, C, C++',
      databaseTools: '',
      soft: 'Pandas, NumPy, Matplotlib, Seaborn',
      softSkills: 'Communication, Teamwork, Accountability, Problem Solving',
      aiMachineLearning: '',
      tools: 'Power BI, Jupyter Notebook, SQLite, PostgreSQL'
    },
    certifications: [
      {
        name: 'Python Essentials 1',
        issuer: 'Cisco Networking Academy',
        date: 'October 2024',
        link: ''
      },
      {
        name: 'Database and SQL',
        issuer: 'Infosys Springboard',
        date: 'August 2024',
        link: ''
      }
    ],
    achievements: '• AIU (All-India-University) Represented the university at the national-level AIU Inter-University Badminton Tournament.\n• Demonstrated commitment, discipline, and competitive excellence in sports.'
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
