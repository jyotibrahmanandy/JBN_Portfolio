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
