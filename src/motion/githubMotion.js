import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let cardsRevealed = false;
let realDataAnimated = false;

/**
 * Staggered card entrance for GitHub section (runs once on scroll).
 */
export function initGitHubMotion() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const section = document.querySelector('#github');
  if (!section || reducedMotion) return;

  const cards = Array.from(section.querySelectorAll('.gh-card'));
  if (!cards.length) return;

  gsap.from(cards, {
    y: 26,
    scale: 0.96,
    opacity: 0,
    duration: 0.6,
    stagger: 0.08,
    ease: 'back.out(1.4)',
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger: section,
      start: 'top 76%',
      once: true,
      onEnter: () => {
        cardsRevealed = true;
      }
    }
  });
}

/**
 * Animates real GitHub calendar cells (left-to-right wave) and activity line draw.
 * Only called after live GitHub data has populated the DOM.
 */
export function animateGitHubRealData(root) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || realDataAnimated) return;

  const section = root.querySelector('#github');
  const linePath = root.querySelector('#gh-activity-line');
  const cells = Array.from(root.querySelectorAll('#gh-calendar-grid .cal-cell[data-col]'));
  if (!section || !cells.length) return;

  const runRealDataAnimation = () => {
    if (realDataAnimated) return;
    realDataAnimated = true;

    // Group calendar cells by column for clean left-to-right wave
    const cols = new Map();
    for (const cell of cells) {
      const col = Number(cell.getAttribute('data-col') || 0);
      if (!cols.has(col)) cols.set(col, []);
      cols.get(col).push(cell);
    }

    const sortedCols = Array.from(cols.entries()).sort((a, b) => a[0] - b[0]);
    sortedCols.forEach(([colIdx, colCells]) => {
      gsap.fromTo(
        colCells,
        { scale: 0.25, opacity: 0.15 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.28,
          delay: colIdx * 0.012,
          ease: 'back.out(1.6)',
          clearProps: 'transform,opacity'
        }
      );
    });

    // Activity line draws itself
    if (linePath && typeof linePath.getTotalLength === 'function') {
      const len = linePath.getTotalLength();
      gsap.fromTo(
        linePath,
        { strokeDasharray: len, strokeDashoffset: len },
        {
          strokeDashoffset: 0,
          duration: 0.9,
          ease: 'power2.out',
          clearProps: 'strokeDasharray,strokeDashoffset'
        }
      );
    }
  };

  if (cardsRevealed || section.getBoundingClientRect().top < window.innerHeight * 0.85) {
    runRealDataAnimation();
  } else {
    ScrollTrigger.create({
      trigger: section,
      start: 'top 76%',
      once: true,
      onEnter: runRealDataAnimation
    });
  }
}
