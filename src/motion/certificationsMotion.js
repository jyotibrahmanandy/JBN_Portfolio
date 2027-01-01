import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Certifications cards swing gently in from their clothespins on scroll.
 */
export function initCertificationsMotion() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const section = document.querySelector('#certifications');
  if (!section || section.hidden || reducedMotion) return;

  const items = Array.from(section.querySelectorAll('.cert-item'));
  if (!items.length) return;

  items.forEach((item, idx) => {
    const startRotation = idx % 2 === 0 ? -9 : 9;
    gsap.from(item, {
      y: -26,
      rotation: startRotation,
      opacity: 0,
      duration: 0.6,
      delay: idx * 0.1,
      ease: 'back.out(1.45)',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: section,
        start: 'top 76%',
        once: true
      }
    });
  });
}
