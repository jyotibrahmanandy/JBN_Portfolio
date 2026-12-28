import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Experience section scroll reveal (respects prefers-reduced-motion).
 */
export function initExperienceMotion() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const section = document.querySelector('#experience');
  if (!section || reducedMotion) return;

  const items = Array.from(section.querySelectorAll('.exp-card'));
  if (!items.length) return;

  gsap.from(items, {
    y: 28,
    opacity: 0,
    duration: 0.6,
    stagger: 0.14,
    ease: 'back.out(1.4)',
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger: section,
      start: 'top 76%',
      once: true
    }
  });
}
