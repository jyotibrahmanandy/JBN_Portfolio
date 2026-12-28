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
      <header class="site-header">
        <div class="container">
          <nav class="navbar" aria-label="Primary navigation">
            <a class="brand-wordmark" href="#top">Jyotibrahma</a>

            <ul id="primary-nav-links" class="nav-links">
              <li><a href="#about">About</a></li>
              <li><a href="#education">Education</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#github">GitHub</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>

            <div class="nav-actions">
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

      <section class="hero" aria-labelledby="hero-heading">
        <div class="container">
          <div class="hero-stage">
            <div class="hero-stickers" aria-label="Focus areas">
              <span class="sticker-pill sticker-geospatial">Geospatial AI</span>
              <span class="sticker-pill sticker-ml">Machine learning</span>
              <span class="sticker-pill sticker-analytics">Data analytics</span>
              <span class="sticker-pill sticker-iot">IoT systems</span>
            </div>

            ${createStarburstSvg('star-pink', 12)}
            ${createStarburstSvg('star-yellow', 12)}
            ${createStarburstSvg('star-mint', 10)}

            <h1 id="hero-heading" class="hero-title">Data in.<br />Ideas out.</h1>
            <p class="hero-subtitle">
              I'm Jyotibrahma Nandy, a BTech CSE student turning datasets, satellite imagery and
              sensor streams into intelligent systems.
            </p>

            <div class="hero-ctas">
              <a class="btn btn-pill-yellow" href="#projects">Explore projects</a>
              <a class="btn btn-pill-outline" href="#contact">Get in touch</a>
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
