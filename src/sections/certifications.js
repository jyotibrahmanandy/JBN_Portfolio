import { CERTIFICATIONS } from '../data/certifications.js';

const CARD_THEMES = ['yellow', 'mint', 'pink', 'orange'];
const CARD_TILTS = ['-2.2deg', '2deg', '-1.6deg', '2.2deg'];

const DEV_PREVIEW_CARDS = [
  {
    title: 'Certificate name',
    issuer: 'Issuing organisation',
    date: 'Month and year',
    url: '',
    image: '',
    isPreviewPlaceholder: true,
    showPreviewButton: true
  },
  {
    title: 'Certificate name',
    issuer: 'Issuing organisation',
    date: 'Month and year',
    url: '',
    image: '',
    isPreviewPlaceholder: true,
    showPreviewButton: true
  },
  {
    title: 'Certificate name',
    issuer: 'Issuing organisation',
    date: 'Month and year',
    url: '',
    image: '',
    isPreviewPlaceholder: true,
    showPreviewButton: false
  },
  {
    title: 'Certificate name',
    issuer: 'Issuing organisation',
    date: 'Month and year',
    url: '',
    image: '',
    isPreviewPlaceholder: true,
    showPreviewButton: true
  }
];

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getSafeUrl(rawUrl) {
  const trimmed = typeof rawUrl === 'string' ? rawUrl.trim() : '';
  if (!trimmed) return '';
  if (/^(https?:\/\/|\/)/i.test(trimmed)) {
    return escapeHtml(trimmed);
  }
  return '';
}

function renderClothespinSvg() {
  return `
    <span class="cert-pin" aria-hidden="true">
      <svg viewBox="0 0 24 50" fill="none">
        <rect x="3" y="2" width="18" height="44" rx="6" fill="var(--color-orange)" stroke="var(--color-ink)" stroke-width="2.5"/>
        <line x1="12" y1="8" x2="12" y2="17" stroke="var(--color-ink)" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="3.5" y1="24" x2="20.5" y2="24" stroke="var(--color-ink)" stroke-width="2.5"/>
        <circle cx="12" cy="34" r="2.2" fill="var(--color-ink)"/>
      </svg>
    </span>
  `;
}

function renderEmblemFallbackSvg() {
  return `
    <div class="cert-emblem" aria-hidden="true">
      <svg class="cert-emblem-seal" viewBox="0 0 48 56" fill="none">
        <path d="M16 33L11 51L19 46.5L23 52L24 35" fill="var(--color-white)" stroke="var(--color-ink)" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M32 33L37 51L29 46.5L25 52L24 35" fill="var(--color-white)" stroke="var(--color-ink)" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="24" cy="21" r="14" fill="var(--color-white)" stroke="var(--color-ink)" stroke-width="2.8"/>
        <path d="M18.5 21.5L22.2 25.2L29.8 17.5" stroke="var(--color-ink)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span class="cert-emblem-bar cert-emblem-bar--primary"></span>
      <span class="cert-emblem-bar cert-emblem-bar--secondary"></span>
    </div>
  `;
}

function isDevPreviewActive() {
  return import.meta.env.DEV && (!Array.isArray(CERTIFICATIONS) || CERTIFICATIONS.length === 0);
}

export function hasCertifications() {
  return (Array.isArray(CERTIFICATIONS) && CERTIFICATIONS.length > 0) || isDevPreviewActive();
}

export function renderCertificationsSection() {
  const realEntries = Array.isArray(CERTIFICATIONS) ? CERTIFICATIONS : [];
  const devPreview = realEntries.length === 0 && import.meta.env.DEV;

  if (realEntries.length === 0 && !devPreview) {
    return `
      <section
        id="certifications"
        class="certifications-section"
        aria-labelledby="certifications-heading"
        hidden
      ></section>
    `;
  }

  const entries = devPreview ? DEV_PREVIEW_CARDS : realEntries;
  const desktopCols = Math.min(4, Math.max(1, entries.length));

  const cardsMarkup = entries.map((cert, index) => {
    const theme = CARD_THEMES[index % CARD_THEMES.length];
    const tilt = CARD_TILTS[index % CARD_TILTS.length];
    const title = escapeHtml(cert.title || 'Untitled certificate');
    const issuer = escapeHtml(cert.issuer || '');
    const date = escapeHtml(cert.date || '');
    const safeUrl = getSafeUrl(cert.url);
    const safeImage = getSafeUrl(cert.image);

    const previewContent = safeImage
      ? `<img class="cert-card-img" src="${safeImage}" alt="${title}" loading="lazy" />`
      : renderEmblemFallbackSvg();

    const issuerHtml = issuer ? `<p class="cert-card-issuer">${issuer}</p>` : '';
    const dateHtml = date ? `<p class="cert-card-date">${date}</p>` : '';

    let buttonHtml = '';
    if (safeUrl) {
      buttonHtml = `
        <a
          class="btn cert-card-btn"
          href="${safeUrl}"
          target="_blank"
          rel="noopener noreferrer"
        >
          View certificate
        </a>
      `;
    } else if (cert.isPreviewPlaceholder && cert.showPreviewButton) {
      buttonHtml = `
        <span
          class="cert-card-btn cert-card-btn--preview"
          title="Hidden automatically unless url is set in src/data/certifications.js"
        >
          View certificate
        </span>
      `;
    }

    return `
      <li class="cert-item" style="--cert-tilt: ${tilt}">
        ${renderClothespinSvg()}
        <article class="cert-card">
          <div class="cert-preview cert-preview--${theme}">
            ${previewContent}
          </div>
          <div class="cert-card-body">
            <h3 class="cert-card-title">${title}</h3>
            ${issuerHtml}
            ${dateHtml}
            ${buttonHtml}
          </div>
        </article>
      </li>
    `;
  }).join('');

  const devNoteMarkup = devPreview
    ? `<p class="cert-dev-note">Preview template only — hidden on the live site while <code>src/data/certifications.js</code> is empty.</p>`
    : '';

  return `
    <section
      id="certifications"
      class="certifications-section"
      aria-labelledby="certifications-heading"
    >
      <div class="container">
        <div class="certifications-header">
          <h2 id="certifications-heading" class="certifications-heading">Certifications</h2>
          <p class="certifications-subtitle">Hung up to dry, fresh from learning.</p>
          ${devNoteMarkup}
        </div>

        <div class="cert-clothesline-stage cert-clothesline-stage--cols-${desktopCols}">
          <div class="cert-clothesline-wire" aria-hidden="true"></div>
          <ul class="cert-grid" style="--cert-cols: ${desktopCols}">
            ${cardsMarkup}
          </ul>
        </div>
      </div>
    </section>
  `;
}
