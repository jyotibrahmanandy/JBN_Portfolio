import './styles/tokens.css';
import './styles/base.css';
import './styles/motion.css';
import './styles/hero.css';
import './styles/about-edu.css';
import './styles/certifications.css';
import './styles/projects.css';
import './styles/experience.css';
import './styles/github.css';
import './styles/toolkit.css';
import './styles/contact-footer.css';
import './styles/side-player.css';

import { renderHeroSection, initHeroInteractions } from './sections/hero.js';
import { renderAboutSection } from './sections/about.js';
import { renderEducationSection, initEducationInteractions } from './sections/education.js';
import { renderCertificationsSection } from './sections/certifications.js';
import { renderProjectsSection, initProjectsInteractions } from './sections/projects.js';
import { renderExperienceSection } from './sections/experience.js';
import { renderGitHubSection, initGitHubSection } from './sections/github.js';
import { renderToolkitSection, initToolkitInteractions } from './sections/toolkit.js';
import {
  renderContactAndFooter,
  initContactAndFooterInteractions
} from './sections/contact-footer.js';

import { initCustomCursor } from './motion/cursor.js';
import { initScrollSystem } from './motion/scroll.js';
import { initHeroMotion } from './motion/heroMotion.js';
import { initAboutMotion } from './motion/aboutMotion.js';
import { initEducationMotion } from './motion/educationMotion.js';
import { initCertificationsMotion } from './motion/certificationsMotion.js';
import { initProjectsMotion } from './motion/projectsMotion.js';
import { initExperienceMotion } from './motion/experienceMotion.js';
import { initGitHubMotion } from './motion/githubMotion.js';
import { initFooterMotion } from './motion/footerMotion.js';
import { initThemeToggle } from './utils/theme.js';
import { initSideMusicPlayer } from './components/sidePlayer.js';

const app = document.querySelector('#app');

if (app) {
  app.innerHTML = `
    ${renderHeroSection()}
    <main id="main-content">
      ${renderAboutSection()}
      ${renderEducationSection()}
      ${renderCertificationsSection()}
      ${renderProjectsSection()}
      ${renderExperienceSection()}
      ${renderGitHubSection()}
      ${renderToolkitSection()}
      ${renderContactAndFooter()}
    </main>
  `;

  initThemeToggle(app);
  initHeroInteractions(app);
  initProjectsInteractions(app);
  initGitHubSection(app);
  initToolkitInteractions(app);
  initContactAndFooterInteractions(app);

  initCustomCursor();
  const scrollControl = initScrollSystem();
  initEducationInteractions(app, scrollControl);
  initHeroMotion();
  initAboutMotion();
  initEducationMotion();
  initCertificationsMotion();
  initProjectsMotion();
  initExperienceMotion();
  initGitHubMotion();
  initFooterMotion();
  initSideMusicPlayer();
}
