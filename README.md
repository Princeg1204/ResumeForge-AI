<div align="center">

# ⚡ ResumeForge AI

### Build professional resumes with guided forms, smart suggestions, flexible templates, and instant PDF export.

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=000)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![GitHub stars](https://img.shields.io/github/stars/Princeg1204/ResumeForge-AI?style=social)](https://github.com/Princeg1204/ResumeForge-AI/stargazers)

</div>

---

## Overview

**ResumeForge AI** is a responsive, browser-based resume builder created with Vanilla JavaScript and Vite. It provides a structured multi-step workflow for entering professional information, selecting a resume design, reviewing the generated document, receiving smart content suggestions, and downloading the final resume as a PDF.

The application currently runs entirely on the client side and does not require a backend, database, account, or external AI API.

> **Implementation note:** The current **AI Suggestions** feature uses rule-based resume checks to identify missing or weak sections. A generative AI or LLM integration can be added in a future release.

## Live Demo

Experience ResumeForge AI online:

**[Open ResumeForge AI](https://agent-6a72f1e022fae6142e--resumeforge-builder-ai.netlify.app/)**

## Features

- **Guided seven-step builder** for personal details, education, experience, skills, projects, certifications, achievements, and template selection.
- **Dynamic entries** for adding or removing multiple education, experience, project, and certification records.
- **Four professional templates:**
  - Modern
  - Classic
  - Minimal
  - Academic
- **Instant resume preview** with template switching.
- **Smart resume suggestions** for summaries, skills, experience descriptions, projects, professional links, and certifications.
- **One-click PDF export** powered by `html2pdf.js`.
- **Categorized technical and soft skills** for better resume organization.
- **Clickable LinkedIn, GitHub, portfolio, certification, and project links.**
- **Responsive interface** for desktop, tablet, and mobile screens.
- **Client-side architecture** with no login or server configuration required.

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Responsive UI, templates, and print styling |
| JavaScript ES Modules | Application logic and rendering |
| Vite | Development server and production build |
| html2pdf.js | Resume PDF generation |
| Font Awesome | Interface icons |
| Google Fonts | Typography |

## Application Workflow

```text
Landing Page
     ↓
Multi-Step Resume Form
     ↓
Template Selection
     ↓
Resume Preview
     ↓
Smart Suggestions
     ↓
PDF Download
```

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js `20.19+` or `22.12+`
- npm
- Git

### Installation

```bash
git clone https://github.com/Princeg1204/ResumeForge-AI.git
cd ResumeForge-AI
npm install
```

### Start the Development Server

```bash
npm run dev
```

The application will normally open at:

```text
http://localhost:5173
```

Windows users can also start the project by running:

```text
start.bat
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates an optimized production build |
| `npm run preview` | Serves the production build locally for testing |

## Production Build

```bash
npm run build
```

Vite will generate the deployable application inside the `dist/` directory. The project can then be hosted on platforms such as Vercel, Netlify, or another static hosting provider.

## Project Structure

```text
ResumeForge-AI/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── builder.js       # Multi-step resume form
│   ├── landing.js       # Landing page
│   ├── main.js          # Main rendering and navigation
│   ├── preview.js       # Resume preview, suggestions, and PDF export
│   ├── store.js         # Client-side application state
│   ├── style.css        # Global UI and resume template styles
│   └── templates.js     # Resume template renderers
├── index.html
├── package.json
├── start.bat
└── vite.config.js
```

## Smart Suggestion Engine

The suggestion engine reviews the entered resume data and checks for common issues, including:

- Missing or very short professional summaries
- Empty skill categories
- Weak experience descriptions
- Incomplete project descriptions
- Missing LinkedIn, GitHub, or portfolio links
- Missing certifications

The feature provides immediate recommendations without sending resume data to an external AI service.

## Planned Improvements

- Integrate a real generative AI or LLM API for personalized rewriting
- Enable the portfolio preview module directly in the user interface
- Save unfinished resumes using browser storage
- Add custom colors, fonts, and layout controls
- Add ATS-focused resume analysis and job-description matching
- Support resume import and editable saved drafts
- Add automated testing and continuous deployment
- Publish a public live demo

## Contributing

Contributions, issues, and feature requests are welcome.

1. Fork the repository.
2. Create a feature branch:

```bash
git checkout -b feature/your-feature-name
```

3. Commit your changes:

```bash
git commit -m "Add your feature"
```

4. Push the branch:

```bash
git push origin feature/your-feature-name
```

5. Open a pull request.

## Author

**Prince Gajera**

- GitHub: [@Princeg1204](https://github.com/Princeg1204)
- LinkedIn: [Prince Gajera](https://www.linkedin.com/in/princegajera/)

---

<div align="center">

Built for students, freshers, developers, and professionals who want a faster way to create a polished resume.

⭐ Star the repository if you find it useful.

</div>
