import './styles/tokens.css';
import './styles/base.css';
import './styles/hero.css';
import './styles/about-edu.css';
import './styles/projects.css';
import './styles/github.css';
import './styles/toolkit.css';
import './styles/contact-footer.css';

import { renderHeroSection, initHeroInteractions } from './sections/hero.js';
import { renderAboutSection } from './sections/about.js';
import { renderEducationSection } from './sections/education.js';
import { renderProjectsSection, initProjectsInteractions } from './sections/projects.js';
import { renderGitHubSection, initGitHubSection } from './sections/github.js';
import { renderToolkitSection, initToolkitInteractions } from './sections/toolkit.js';
import {
  renderContactAndFooter,
  initContactAndFooterInteractions
} from './sections/contact-footer.js';

const app = document.querySelector('#app');

if (app) {
  app.innerHTML = `
    ${renderHeroSection()}
    <main id="main-content">
      ${renderAboutSection()}
      ${renderEducationSection()}
      ${renderProjectsSection()}
      ${renderGitHubSection()}
      ${renderToolkitSection()}
      ${renderContactAndFooter()}
    </main>
  `;

  initHeroInteractions(app);
  initProjectsInteractions(app);
  initGitHubSection(app);
  initToolkitInteractions(app);
  initContactAndFooterInteractions(app);
}
