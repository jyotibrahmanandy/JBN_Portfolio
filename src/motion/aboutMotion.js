import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 2 motion:
 * - ID card swings in like it hangs from a lanyard, then tilts toward pointer (max 6 deg).
 * - Stat tiles count up once (8.1, 4, 8).
 */
export function initAboutMotion() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFineMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const section = document.querySelector('#about');
  const card = document.querySelector('.id-card');
  const statValues = Array.from(document.querySelectorAll('.stat-value[data-count-target]'));

  if (!section) return;

  if (reducedMotion) {
    statValues.forEach((el) => {
      const target = Number(el.getAttribute('data-count-target') || 0);
      const decimals = Number(el.getAttribute('data-count-decimals') || 0);
      el.textContent = target.toFixed(decimals);
    });
    return;
  }

  let swingComplete = false;

  // 1. Lanyard swing-in on scroll reveal
  if (card) {
    gsap.set(card, { transformOrigin: '50% 18px' });
    const swingTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
        once: true
      },
      onComplete: () => {
        swingComplete = true;
      }
    });

    swingTl
      .fromTo(
        card,
        { rotation: -14, y: -24, opacity: 0 },
        { rotation: 4, y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' }
      )
      .to(card, {
        rotation: -5,
        duration: 0.28,
        ease: 'sine.inOut'
      })
      .to(card, {
        rotation: -3,
        duration: 0.35,
        ease: 'elastic.out(1, 0.5)'
      });
  }

  // 2. Count-up once for 8.1, 4, 8
  ScrollTrigger.create({
    trigger: section,
    start: 'top 72%',
    once: true,
    onEnter: () => {
      statValues.forEach((el) => {
        const target = Number(el.getAttribute('data-count-target') || 0);
        const decimals = Number(el.getAttribute('data-count-decimals') || 0);
        const state = { val: 0 };

        gsap.to(state, {
          val: target,
          duration: 0.6,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = state.val.toFixed(decimals);
          }
        });
      });
    }
  });

  // 3. Pointer tilt (maximum 6 degrees) on desktop mouse devices
  if (isFineMouse && card) {
    let aboutVisible = false;

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        ([entry]) => {
          aboutVisible = entry.isIntersecting;
        },
        { threshold: 0.05 }
      ).observe(section);
    } else {
      aboutVisible = true;
    }

    section.addEventListener(
      'pointermove',
      (event) => {
        if (!swingComplete || !aboutVisible || document.hidden || event.pointerType !== 'mouse') {
          return;
        }
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        // Clamp normalized offset to [-1, 1] across the section around the card
        const dx = Math.max(-1, Math.min(1, (event.clientX - cx) / (rect.width * 1.15)));
        const dy = Math.max(-1, Math.min(1, (event.clientY - cy) / (rect.height * 1.15)));

        const rotateY = dx * 6; // max ±6deg
        const rotateX = -dy * 6; // max ±6deg

        gsap.to(card, {
          rotateX,
          rotateY,
          rotation: -3,
          duration: 0.25,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      },
      { passive: true }
    );

    section.addEventListener('pointerleave', () => {
      if (!swingComplete) return;
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        rotation: -3,
        duration: 0.45,
        ease: 'elastic.out(1, 0.6)'
      });
    });
  }
}
