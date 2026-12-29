import gsap from 'gsap';

/**
 * Footer "Jyotibrahma" baseline-anchored letter squish wave on hover/pointer move
 * (inspired by the reference video), plus tap/click wave on touch devices.
 */
export function initFooterMotion() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wordmark = document.querySelector('.footer-wordmark');
  if (!wordmark || reducedMotion) return;

  const letters = Array.from(wordmark.querySelectorAll('.footer-letter'));
  if (!letters.length) return;

  function applyWave(pointerX) {
    letters.forEach((letter) => {
      const rect = letter.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const radius = Math.max(80, rect.width * 1.9);
      const dist = Math.abs(pointerX - center);
      const influence = Math.max(0, 1 - dist / radius);
      const eased = influence * influence;

      const scaleY = 1 - eased * 0.48; // 1 -> 0.52 at pointer center
      const scaleX = 1 + eased * 0.08;

      gsap.to(letter, {
        scaleY,
        scaleX,
        duration: 0.2,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    });
  }

  function resetWave() {
    gsap.to(letters, {
      scaleY: 1,
      scaleX: 1,
      duration: 0.48,
      ease: 'elastic.out(1, 0.52)',
      overwrite: 'auto'
    });
  }

  wordmark.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch') return;
      applyWave(event.clientX);
    },
    { passive: true }
  );

  wordmark.addEventListener('pointerleave', resetWave);

  // Touch / click fallback: quick ripple across letters
  wordmark.addEventListener('click', () => {
    gsap
      .timeline()
      .to(letters, {
        scaleY: 0.55,
        scaleX: 1.07,
        duration: 0.16,
        stagger: 0.035,
        ease: 'power2.out'
      })
      .to(letters, {
        scaleY: 1,
        scaleX: 1,
        duration: 0.42,
        stagger: 0.035,
        ease: 'elastic.out(1, 0.5)'
      });
  });
}
