import { hasCertifications } from './certifications.js';

const MARQUEE_ITEMS = [
  'Open to internships',
  'Data analytics',
  'Machine learning',
  'AI & Geospatial',
  'IoT systems'
];

function createStarburstSvg(className, points = 12) {
  const outerR = 48;
  const innerR = 30;
  const cx = 50;
  const cy = 50;
  const coords = [];

  for (let i = 0; i < points * 2; i++) {
    const angle = (Math.PI * i) / points - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = (cx + r * Math.cos(angle)).toFixed(2);
    const y = (cy + r * Math.sin(angle)).toFixed(2);
    coords.push(`${x},${y}`);
  }

  return `
    <svg class="hero-star ${className}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <polygon points="${coords.join(' ')}" fill="currentColor" />
    </svg>
  `;
}

function renderMarqueeGroup(hidden = false) {
  const itemsMarkup = MARQUEE_ITEMS.map(
    (label) => `<span>${label}</span><span class="marquee-dot" aria-hidden="true">&#10022;</span>`
  ).join('');

  return `<div class="marquee-group"${hidden ? ' aria-hidden="true"' : ''}>${itemsMarkup}</div>`;
}

export function renderHeroSection() {
  return `
    <div class="hero-page">
      <header class="site-header" id="site-header">
        <div class="container">
          <nav class="navbar" aria-label="Primary navigation">
            <a class="brand-wordmark" href="#top">Jyotibrahma</a>

            <ul
              id="primary-nav-links"
              class="nav-links${hasCertifications() ? ' nav-links--with-certs' : ''}"
            >
              <li><a href="#about">About</a></li>
              <li><a href="#education">Education</a></li>
              ${hasCertifications() ? '<li><a href="#certifications">Certifications</a></li>' : ''}
              <li><a href="#projects">Projects</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#github">GitHub</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>

            <div class="nav-actions">
              <button
                type="button"
                class="btn theme-toggle"
                id="theme-toggle-btn"
                aria-pressed="false"
                aria-label="Switch to dark theme"
              >
                <svg class="theme-icon theme-icon--moon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"
                    fill="currentColor"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linejoin="round"
                  />
                </svg>
                <svg class="theme-icon theme-icon--sun" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="4.5" fill="currentColor" />
                  <path
                    d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </svg>
              </button>
              <a class="btn btn-pill-yellow nav-cta-desktop" href="#contact">Let's talk</a>
              <button
                type="button"
                class="nav-toggle"
                aria-expanded="false"
                aria-controls="primary-nav-links"
                aria-label="Toggle navigation menu"
              >
                Menu
              </button>
            </div>
          </nav>
        </div>
      </header>

      <section class="hero" id="hero" aria-labelledby="hero-heading">
        <div class="container">
          <div class="hero-stage">
            <div class="hero-stickers" aria-label="Focus areas">
              <div class="sticker-anchor sticker-anchor--geospatial">
                <button
                  type="button"
                  class="sticker-pill sticker-geospatial"
                  data-parallax-depth="10"
                  aria-label="Geospatial AI sticker — drag or press to bounce"
                >
                  Geospatial AI
                </button>
              </div>
              <div class="sticker-anchor sticker-anchor--ml">
                <button
                  type="button"
                  class="sticker-pill sticker-ml"
                  data-parallax-depth="12"
                  aria-label="Machine learning sticker — drag or press to bounce"
                >
                  Machine learning
                </button>
              </div>
              <div class="sticker-anchor sticker-anchor--analytics">
                <button
                  type="button"
                  class="sticker-pill sticker-analytics"
                  data-parallax-depth="9"
                  aria-label="Data analytics sticker — drag or press to bounce"
                >
                  Data analytics
                </button>
              </div>
              <div class="sticker-anchor sticker-anchor--iot">
                <button
                  type="button"
                  class="sticker-pill sticker-iot"
                  data-parallax-depth="11"
                  aria-label="IoT systems sticker — drag or press to bounce"
                >
                  IoT systems
                </button>
              </div>
            </div>

            ${createStarburstSvg('star-pink', 12)}
            ${createStarburstSvg('star-yellow', 12)}
            ${createStarburstSvg('star-mint', 10)}

            <h1 id="hero-heading" class="hero-title">
              <span class="hero-line-mask"><span class="hero-line">Data in.</span></span>
              <span class="hero-line-mask"><span class="hero-line">Ideas out.</span></span>
            </h1>
            <p class="hero-subtitle">
              I'm Jyotibrahma Nandy, a BTech CSE student turning datasets, satellite imagery and
              sensor streams into intelligent systems.
            </p>

            <div class="hero-ctas">
              <a class="btn btn-pill-yellow" href="#projects">Explore projects</a>
              <a class="btn btn-pill-eyes" href="#contact" id="hero-get-in-touch">
                <span>Get in touch</span>
                <span class="eyes-pair" aria-hidden="true">
                  <span class="eye-socket"><span class="eye-pupil"></span></span>
                  <span class="eye-socket"><span class="eye-pupil"></span></span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div class="marquee-bar" role="region" aria-label="Highlights ticker">
        <div class="marquee-track">
          ${renderMarqueeGroup(false)}
          ${renderMarqueeGroup(true)}
        </div>
      </div>
    </div>
  `;
}

export function initHeroInteractions(root) {
  const toggleBtn = root.querySelector('.nav-toggle');
  const navLinks = root.querySelector('#primary-nav-links');

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navLinks.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
}
