import gsap from 'gsap';
import { EDUCATION_ITEMS } from '../data/education.js';
import cutmLogo from '../assets/cutm-logo.jpg';
import oavLogo from '../assets/oav-logo.jpg';

const INSTITUTE_LOGOS = {
  cutm: cutmLogo,
  oav: oavLogo,
};

function renderInstituteLogo(item) {
  const src = INSTITUTE_LOGOS[item.logoType] || oavLogo;
  return `<img class="edu-modal-logo-img" src="${src}" alt="${item.school} logo" />`;
}

function getActivityIconSvg(icon) {
  switch (icon) {
    case 'mic':
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="10" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4M9 21h6"/></svg>`;
    case 'badminton':
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/><path d="m10 14-4-9h12l-4 9"/><path d="M10 5v9M14 5v9"/></svg>`;
    case 'flag':
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4"/><path d="M5 4h12l-2.5 4.5L17 13H5"/></svg>`;
    case 'palette':
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2 0-.6-.2-1.1-.5-1.5-.3-.4-.5-.9-.5-1.5 0-1.1.9-2 2-2h2.4A3.6 3.6 0 0 0 21 10.4C21 6.3 17 3 12 3Z"/><circle cx="8" cy="10" r="1" fill="currentColor"/><circle cx="12" cy="7.5" r="1" fill="currentColor"/><circle cx="16" cy="10" r="1" fill="currentColor"/></svg>`;
    case 'bunting':
    default:
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7c5 3 13 3 18 0"/><path d="m5 8 2 5 2-4M10 9l2 5 2-5M15 9l2 4 2-5"/></svg>`;
  }
}

export function renderEducationSection() {
  const itemsMarkup = EDUCATION_ITEMS.map(
    (item) => `
      <li class="edu-timeline-item edu-item--${item.modifier}">
        <div class="edu-year-col">
          <span class="edu-year-sticker">${item.years}</span>
        </div>
        <div class="edu-node-col" aria-hidden="true">
          <span class="edu-node-dot"></span>
        </div>
        <button
          type="button"
          class="edu-card"
          data-edu-id="${item.id}"
          aria-haspopup="dialog"
          aria-controls="edu-detail-modal"
        >
          <div class="edu-details">
            <p class="edu-degree">${item.degree}</p>
            <p class="edu-school">${item.school}</p>
          </div>
          <div class="edu-card-right">
            <span class="edu-score-pill">${item.badge}</span>
            <span class="edu-view-hint">View details</span>
          </div>
        </button>
      </li>
    `
  ).join('');

  return `
    <section id="education" class="education-section" aria-labelledby="education-heading">
      <div class="container">
        <h2 id="education-heading" class="education-heading">Where I studied</h2>
        <div class="edu-timeline">
          <div class="edu-spine" aria-hidden="true"></div>
          <ul class="edu-timeline-list">
            ${itemsMarkup}
          </ul>
        </div>
      </div>
    </section>
  `;
}

export function initEducationInteractions(root, scrollControl = {}) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const itemsById = new Map(EDUCATION_ITEMS.map((item) => [item.id, item]));
  const appRoot = document.querySelector('#app');

  const overlay = document.createElement('div');
  overlay.className = 'edu-modal-backdrop';
  overlay.id = 'edu-detail-modal';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'edu-modal-title');
  overlay.hidden = true;

  overlay.innerHTML = `
    <div class="edu-modal-card" id="edu-modal-card" data-lenis-prevent>
      <div class="edu-modal-head" id="edu-modal-head">
        <div class="edu-modal-brand">
          <div class="edu-modal-logo" id="edu-modal-logo"></div>
          <div class="edu-modal-titles">
            <p class="edu-modal-years" id="edu-modal-years"></p>
            <h3 class="edu-modal-title" id="edu-modal-title"></h3>
            <p class="edu-modal-school" id="edu-modal-school"></p>
          </div>
        </div>
        <button
          type="button"
          class="edu-modal-close"
          id="edu-modal-close"
          aria-label="Close education details"
        >
          &times;
        </button>
      </div>

      <div class="edu-modal-body">
        <div class="edu-modal-main" id="edu-modal-main">
          <div class="edu-modal-about">
            <h4 class="edu-modal-section-label">About the institute</h4>
            <p class="edu-modal-about-text" id="edu-modal-about-text"></p>
          </div>

          <div class="edu-modal-score-box" id="edu-modal-score-box" hidden>
            <span class="edu-modal-score-val" id="edu-modal-score-val"></span>
            <span class="edu-modal-score-label" id="edu-modal-score-label"></span>
          </div>
        </div>

        <div class="edu-modal-extra" id="edu-modal-extra"></div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const modalCard = overlay.querySelector('#edu-modal-card');
  const modalHead = overlay.querySelector('#edu-modal-head');
  const logoEl = overlay.querySelector('#edu-modal-logo');
  const yearsEl = overlay.querySelector('#edu-modal-years');
  const titleEl = overlay.querySelector('#edu-modal-title');
  const schoolEl = overlay.querySelector('#edu-modal-school');
  const aboutEl = overlay.querySelector('#edu-modal-about-text');
  const mainEl = overlay.querySelector('#edu-modal-main');
  const scoreBox = overlay.querySelector('#edu-modal-score-box');
  const scoreVal = overlay.querySelector('#edu-modal-score-val');
  const scoreLabel = overlay.querySelector('#edu-modal-score-label');
  const extraEl = overlay.querySelector('#edu-modal-extra');
  const closeBtn = overlay.querySelector('#edu-modal-close');

  if (
    !modalCard ||
    !modalHead ||
    !logoEl ||
    !yearsEl ||
    !titleEl ||
    !schoolEl ||
    !aboutEl ||
    !mainEl ||
    !scoreBox ||
    !scoreVal ||
    !scoreLabel ||
    !extraEl ||
    !closeBtn
  ) {
    return;
  }

  let activeTrigger = null;

  function renderExtra(item) {
    if (Array.isArray(item.activities) && item.activities.length > 0) {
      const tiles = item.activities
        .map(
          (act) => `
            <div class="edu-activity-tile edu-activity--${act.color}">
              ${getActivityIconSvg(act.icon)}
              <span>${act.label}</span>
            </div>
          `
        )
        .join('');

      return `
        <h4 class="edu-modal-section-label">${item.activitiesHeading || 'Beyond the classroom'}</h4>
        <div class="edu-activity-grid">${tiles}</div>
      `;
    }

    if (Array.isArray(item.tags) && item.tags.length > 0) {
      const pills = item.tags.map((tag) => `<span class="edu-detail-pill">${tag}</span>`).join('');
      return `
        <h4 class="edu-modal-section-label">${item.tagsHeading || 'Details'}</h4>
        <div class="edu-detail-pills">${pills}</div>
      `;
    }

    return '';
  }

  function openModal(id, triggerEl) {
    const item = itemsById.get(id);
    if (!item) return;

    activeTrigger = triggerEl || null;
    modalCard.className = `edu-modal-card edu-modal--${item.theme}`;
    logoEl.innerHTML = renderInstituteLogo(item);
    yearsEl.textContent = item.years;
    titleEl.textContent = item.modalTitle || item.degree;
    schoolEl.textContent = item.school;
    aboutEl.textContent = item.aboutText;

    // Hide any score that is still a placeholder
    const hasRealScore = Boolean(item.score && !item.score.isPlaceholder && item.score.value);
    scoreBox.hidden = !hasRealScore;
    mainEl.classList.toggle('has-score', hasRealScore);
    if (hasRealScore) {
      scoreVal.textContent = item.score.value;
      scoreLabel.textContent = item.score.label;
    }

    extraEl.innerHTML = renderExtra(item);

    overlay.hidden = false;
    document.documentElement.classList.add('edu-modal-open');
    if (appRoot) {
      appRoot.inert = true;
      appRoot.setAttribute('aria-hidden', 'true');
    }
    scrollControl.pauseScroll?.();

    if (!reducedMotion) {
      gsap.fromTo(
        modalCard,
        { scale: 0.9, y: 24, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.34, ease: 'back.out(1.4)', clearProps: 'transform,opacity' }
      );
    }

    closeBtn.focus();
  }

  function closeModal() {
    if (overlay.hidden) return;
    overlay.hidden = true;
    document.documentElement.classList.remove('edu-modal-open');
    if (appRoot) {
      appRoot.inert = false;
      appRoot.removeAttribute('aria-hidden');
    }
    scrollControl.resumeScroll?.();

    if (activeTrigger && typeof activeTrigger.focus === 'function') {
      activeTrigger.focus();
    }
    activeTrigger = null;
  }

  root.querySelectorAll('.edu-card[data-edu-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-edu-id');
      if (id) openModal(id, btn);
    });
  });

  closeBtn.addEventListener('click', closeModal);

  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (overlay.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
    }
  });
}
