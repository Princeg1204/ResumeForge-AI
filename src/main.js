// ===== MAIN APP =====
import './style.css';
import { store } from './store.js';
import { renderLanding, bindLandingEvents } from './landing.js';
import { renderBuilder, bindBuilderEvents } from './builder.js';
import { renderPreview, bindPreviewEvents } from './preview.js';

const app = document.getElementById('app');

function render() {
  switch (store.currentPage) {
    case 'landing':
      app.innerHTML = renderLanding();
      bindLandingEvents();
      break;
    case 'builder':
      app.innerHTML = renderBuilder();
      bindBuilderEvents();
      break;
    case 'preview':
      app.innerHTML = renderPreview();
      bindPreviewEvents();
      break;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Listen for navigation events
window.addEventListener('navigate', () => render());

// Initial render
render();
