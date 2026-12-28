import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Education timeline bands slide in alternately from left and right on scroll.
 */
export function initEducationMotion() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const section = document.querySelector('#education');
  if (!section || reducedMotion) return;

  const items = Array.from(section.querySelectorAll('.edu-timeline-item'));
  if (!items.length) return;

  items.forEach((item, idx) => {
    const fromX = idx % 2 === 0 ? -56 : 56;
    gsap.from(item, {
      x: fromX,
      opacity: 0,
      duration: 0.6,
      delay: idx * 0.1,
      ease: 'back.out(1.35)',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: section,
        start: 'top 76%',
        once: true
      }
    });
  });
}
