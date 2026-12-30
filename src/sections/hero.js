const MARQUEE_ICONS = [
  {
    name: 'Python',
    bg: '#1E2233',
    svg: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M18 5c-5.5 0-5 2.4-5 2.4v2.5h5.2v.8H11S7 10.2 7 16s3.5 5.6 3.5 5.6h2.1v-2.7s-.1-3.5 3.4-3.5h5.8s3.2.1 3.2-3.1V8.2S25.5 5 18 5Z" fill="#3776AB"/>
      <path d="M18 31c5.5 0 5-2.4 5-2.4v-2.5h-5.2v-.8H25s4 .5 4-5.3-3.5-5.6-3.5-5.6h-2.1v2.7s.1 3.5-3.4 3.5h-5.8s-3.2-.1-3.2 3.1v4.1S10.5 31 18 31Z" fill="#FFD23F"/>
      <circle cx="15.3" cy="8.1" r="1" fill="#FFF"/>
      <circle cx="20.7" cy="27.9" r="1" fill="#FFF"/>
    </svg>`
  },
  {
    name: 'Node.js',
    bg: '#1E2233',
    svg: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <polygon points="18,5 29,11.5 29,24.5 18,31 7,24.5 7,11.5" stroke="#68A063" stroke-width="2.5" fill="none"/>
      <text x="18" y="21.5" text-anchor="middle" font-size="10" font-weight="900" fill="#68A063" font-family="sans-serif">JS</text>
    </svg>`
  },
  {
    name: 'MongoDB',
    bg: '#063B2D',
    svg: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M18 5s6.5 6.5 6.5 13.5c0 4.5-2.8 7.6-6.5 9.5-3.7-1.9-6.5-5-6.5-9.5C11.5 11.5 18 5 18 5Z" fill="#13AA52"/>
      <path d="M18 10v20" stroke="#E5F7EC" stroke-width="1.5"/>
    </svg>`
  },
  {
    name: 'SQL',
    bg: '#1E2233',
    svg: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <ellipse cx="18" cy="10" rx="9" ry="3.6" stroke="#A8F0D1" stroke-width="2"/>
      <path d="M9 10v16c0 2 4 3.6 9 3.6s9-1.6 9-3.6V10" stroke="#A8F0D1" stroke-width="2"/>
      <path d="M9 15.5c0 2 4 3.6 9 3.6s9-1.6 9-3.6M9 21c0 2 4 3.6 9 3.6s9-1.6 9-3.6" stroke="#A8F0D1" stroke-width="2"/>
    </svg>`
  },
  {
    name: 'TensorFlow',
    bg: '#1E2233',
    svg: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M18 6 7 12.2v5l7-4V29l4 2.2 4-2.2v-7.5l4.2 2.4v-4.4L22 17v-3.8l7 4v-5L18 6Z" fill="#FF8F00"/>
    </svg>`
  },
  {
    name: 'PyTorch',
    bg: '#1E2233',
    svg: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M23.8 11.2a9 9 0 1 1-11.6 0l3.1-3.1v4.2" stroke="#EE4C2C" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="21.5" cy="9" r="2.1" fill="#EE4C2C"/>
    </svg>`
  },
  {
    name: 'Vercel',
    bg: '#1E2233',
    svg: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <polygon points="18,8 29,27 7,27" fill="#FFFFFF"/>
    </svg>`
  },
  {
    name: 'Git',
    bg: '#F05032',
    svg: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect x="10" y="10" width="16" height="16" rx="3" transform="rotate(45 18 18)" fill="#FFFFFF"/>
      <circle cx="18" cy="14" r="2.2" fill="#F05032"/>
      <circle cx="18" cy="22" r="2.2" fill="#F05032"/>
      <circle cx="22.5" cy="18" r="2.2" fill="#F05032"/>
      <path d="M18 14v8M18 15.5l4.5 2.5" stroke="#F05032" stroke-width="2"/>
    </svg>`
  },
  {
    name: 'GitHub',
    bg: '#1E2233',
    svg: `<svg viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/>
    </svg>`
  },
  {
    name: 'React',
    bg: '#1E2233',
    svg: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="2.6" fill="#61DAFB"/>
      <ellipse cx="18" cy="18" rx="11" ry="4.4" stroke="#61DAFB" stroke-width="1.8"/>
      <ellipse cx="18" cy="18" rx="11" ry="4.4" stroke="#61DAFB" stroke-width="1.8" transform="rotate(60 18 18)"/>
      <ellipse cx="18" cy="18" rx="11" ry="4.4" stroke="#61DAFB" stroke-width="1.8" transform="rotate(120 18 18)"/>
    </svg>`
  },
  {
    name: 'FastAPI',
    bg: '#0D4F46',
    svg: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="10.5" fill="#009688"/>
      <path d="M19.5 10 12 19.5h5.5L16.5 26l7.5-9.5h-5.5L19.5 10Z" fill="#FFFFFF"/>
    </svg>`
  },
  {
    name: 'Scikit-learn',
    bg: '#1E2233',
    svg: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="21" cy="18" r="7.5" fill="#F89939"/>
      <circle cx="12" cy="19" r="4.8" fill="#3499CD"/>
      <path d="M7 25c5 2 14 2 22-1" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    name: 'Tableau',
    bg: '#1E2233',
    svg: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M18 6v7M14.5 9.5h7" stroke="#E97627" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M18 23v7M14.5 26.5h7" stroke="#8C9EFF" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M9 14.5v7M5.5 18h7" stroke="#E97627" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M27 14.5v7M23.5 18h7" stroke="#4FC3F7" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M18 14v8M14 18h8" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`
  },
  {
    name: 'ESP32',
    bg: '#E7352C',
    svg: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M11 23a10 10 0 0 1 14-14M14.5 25.5a8 8 0 0 1 11-11M18 27a5 5 0 0 1 7-7" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  {
    name: 'MQTT',
    bg: '#5A2BE2',
    svg: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M10 25a15 15 0 0 1 15-15M10 20a10 10 0 0 1 10-10M10 15a5 5 0 0 1 5-5" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`
  },
  {
    name: 'Earth Engine',
    bg: '#1E2233',
    svg: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="10" stroke="#4FC3F7" stroke-width="2.2"/>
      <ellipse cx="18" cy="18" rx="10" ry="4.2" stroke="#4FC3F7" stroke-width="1.8"/>
      <path d="M18 8a10 10 0 0 1 0 20" stroke="#4FC3F7" stroke-width="1.8"/>
    </svg>`
  }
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
  const itemsMarkup = MARQUEE_ICONS.map(
    (item) => `
      <span
        class="marquee-icon-tile"
        style="background-color: ${item.bg};"
        ${hidden ? '' : `role="img" aria-label="${item.name}" title="${item.name}"`}
      >
        ${item.svg}
      </span>
    `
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

      <div class="marquee-bar" role="region" aria-label="Tech stack strip">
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
