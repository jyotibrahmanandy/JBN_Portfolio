import gsap from 'gsap';

/**
 * Hero page load (< 1.5s), draggable spring-back stickers,
 * subtle pointer parallax, and ticker/starburst pause when off-screen or hidden.
 */
export function initHeroMotion() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchOnly = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const hero = document.querySelector('#hero');
  const lines = document.querySelectorAll('.hero-line');
  const stickers = Array.from(document.querySelectorAll('.sticker-pill'));
  const anchors = Array.from(document.querySelectorAll('.sticker-anchor'));
  const stars = Array.from(document.querySelectorAll('.hero-star'));
  const marqueeBar = document.querySelector('.marquee-bar');
  const eyesBtn = document.querySelector('#hero-get-in-touch');
  const eyeSockets = Array.from(document.querySelectorAll('#hero-get-in-touch .eye-socket'));
  const eyePupils = Array.from(document.querySelectorAll('#hero-get-in-touch .eye-pupil'));

  if (reducedMotion) {
    return;
  }

  // 1. Page Load Sequence (< 1.4s total)
  const tl = gsap.timeline({ defaults: { overwrite: 'auto' } });

  tl.from(lines, {
    yPercent: 115,
    opacity: 0,
    duration: 0.6,
    stagger: 0.14,
    ease: 'power3.out'
  })
    .from(
      stickers,
      {
        y: -44,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'back.out(1.7)',
        clearProps: 'y,opacity'
      },
      '-=0.35'
    )
    .from(
      stars,
      {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'back.out(1.7)'
      },
      '-=0.4'
    );

  // Slow continuous rotation for starbursts (paused when off-screen or tab hidden)
  const starTweens = stars.map((star, idx) =>
    gsap.to(star, {
      rotation: idx % 2 === 0 ? 360 : -360,
      duration: 30 + idx * 6,
      repeat: -1,
      ease: 'none',
      delay: 0.9
    })
  );

  // "Searching someone" eyes timeline on Get in touch button
  let trackingPointerEyes = false;
  let searchTl = null;
  if (eyePupils.length && eyeSockets.length) {
    searchTl = gsap.timeline({ repeat: -1, repeatDelay: 0.35, delay: 0.8 });
    searchTl
      .to(eyePupils, { x: -6, y: 4, duration: 0.38, ease: 'power2.inOut' })
      .to(eyePupils, { x: -6, y: 4, duration: 0.35 })
      .to(eyePupils, { x: 6, y: 4, duration: 0.45, ease: 'power2.inOut' })
      .to(eyePupils, { x: 6, y: -4, duration: 0.35, ease: 'power2.inOut' })
      .to(eyeSockets, {
        scaleY: 0.12,
        duration: 0.08,
        yoyo: true,
        repeat: 1,
        ease: 'power1.inOut'
      })
      .to(eyePupils, { x: -5, y: -4, duration: 0.4, ease: 'power2.inOut' })
      .to(eyePupils, { x: 0, y: 1, duration: 0.35, ease: 'power2.out' })
      .to(eyeSockets, {
        scaleY: 0.12,
        duration: 0.08,
        yoyo: true,
        repeat: 1,
        delay: 0.3,
        ease: 'power1.inOut'
      });
  }

  let heroVisible = true;
  let marqueeVisible = true;

  function syncLoopStates() {
    const activeHero = heroVisible && !document.hidden;
    starTweens.forEach((tween) => {
      if (activeHero) tween.resume();
      else tween.pause();
    });

    if (searchTl) {
      if (activeHero && !trackingPointerEyes) searchTl.resume();
      else searchTl.pause();
    }

    if (marqueeBar) {
      marqueeBar.classList.toggle('is-paused', !marqueeVisible || document.hidden);
    }
  }

  if ('IntersectionObserver' in window) {
    if (hero) {
      new IntersectionObserver(
        ([entry]) => {
          heroVisible = entry.isIntersecting;
          syncLoopStates();
        },
        { threshold: 0.02 }
      ).observe(hero);
    }

    if (marqueeBar) {
      new IntersectionObserver(
        ([entry]) => {
          marqueeVisible = entry.isIntersecting;
          syncLoopStates();
        },
        { threshold: 0.02 }
      ).observe(marqueeBar);
    }
  }

  document.addEventListener('visibilitychange', syncLoopStates);

  // 2. Draggable Stickers with Elastic Spring-Back
  const restingAngles = {
    'sticker-geospatial': -8,
    'sticker-ml': 7,
    'sticker-analytics': 7,
    'sticker-iot': -8
  };

  function getRestingRotation(el) {
    if (window.matchMedia('(max-width: 760px)').matches) return 0;
    for (const [cls, deg] of Object.entries(restingAngles)) {
      if (el.classList.contains(cls)) return deg;
    }
    return 0;
  }

  stickers.forEach((sticker) => {
    let dragging = false;
    let startX = 0;
    let startY = 0;

    sticker.addEventListener('pointerdown', (event) => {
      dragging = true;
      startX = event.clientX;
      startY = event.clientY;
      sticker.classList.add('is-dragging');
      sticker.setPointerCapture(event.pointerId);
      gsap.killTweensOf(sticker);
    });

    sticker.addEventListener('pointermove', (event) => {
      if (!dragging) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      const rot = getRestingRotation(sticker);
      gsap.set(sticker, { x: dx, y: dy, rotation: rot });
    });

    function releaseSticker() {
      if (!dragging) return;
      dragging = false;
      sticker.classList.remove('is-dragging');
      gsap.to(sticker, {
        x: 0,
        y: 0,
        rotation: getRestingRotation(sticker),
        duration: 0.65,
        ease: 'elastic.out(1, 0.45)'
      });
    }

    sticker.addEventListener('pointerup', releaseSticker);
    sticker.addEventListener('pointercancel', releaseSticker);

    // Keyboard activation playful bounce
    sticker.addEventListener('click', () => {
      if (dragging) return;
      gsap.fromTo(
        sticker,
        { scale: 0.92 },
        { scale: 1, duration: 0.45, ease: 'elastic.out(1, 0.4)' }
      );
    });
  });

  // 3. Subtle Mouse Shift Parallax on Sticker Anchors (desktop mouse only)
  if (!isTouchOnly && hero) {
    hero.addEventListener(
      'pointermove',
      (event) => {
        if (!heroVisible || document.hidden || event.pointerType !== 'mouse') return;
        const rect = hero.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;

        anchors.forEach((anchor) => {
          const pill = anchor.querySelector('.sticker-pill');
          const depth = Number(pill?.getAttribute('data-parallax-depth') || 10);
          gsap.to(anchor, {
            x: nx * depth,
            y: ny * depth,
            duration: 0.45,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        });

        // When hovering near Get in touch button, eyes lock on pointer
        if (eyesBtn && eyePupils.length) {
          const btnRect = eyesBtn.getBoundingClientRect();
          const cx = btnRect.left + btnRect.width / 2;
          const cy = btnRect.top + btnRect.height / 2;
          const dx = event.clientX - cx;
          const dy = event.clientY - cy;
          const dist = Math.hypot(dx, dy);

          if (dist < 240) {
            trackingPointerEyes = true;
            syncLoopStates();
            const angle = Math.atan2(dy, dx);
            const mag = Math.min(7, dist / 24);
            gsap.to(eyePupils, {
              x: Math.cos(angle) * mag,
              y: Math.sin(angle) * mag,
              duration: 0.16,
              ease: 'power2.out',
              overwrite: 'auto'
            });
          } else if (trackingPointerEyes) {
            trackingPointerEyes = false;
            syncLoopStates();
          }
        }
      },
      { passive: true }
    );

    hero.addEventListener('pointerleave', () => {
      trackingPointerEyes = false;
      syncLoopStates();
      anchors.forEach((anchor) => {
        gsap.to(anchor, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'power2.out'
        });
      });
    });
  }
}
