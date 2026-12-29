import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 4 (Projects) motion:
 * - Folder illustrations animate on scroll reveal and/or hover.
 * - Radar sweep & blips pause when off-screen or when tab is hidden.
 * - Dossier popup animates open like a pulled & tilted folder sheet.
 */
export function initProjectsMotion() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const section = document.querySelector('#projects');
  if (!section || reducedMotion) return;

  // 0. Dossier pop-open animation (inspired by reference video)
  const dialog = section.querySelector('#project-dossier-dialog');
  const shell = section.querySelector('#dossier-shell');
  const paper = section.querySelector('#dossier-paper');
  if (dialog && shell && paper) {
    dialog.addEventListener('dossier:opened', () => {
      const toolCards = paper.querySelectorAll('.dossier-tool-card');
      gsap.fromTo(
        shell,
        { rotation: -5, scale: 0.84, y: 36, opacity: 0 },
        { rotation: 0, scale: 1, y: 0, opacity: 1, duration: 0.48, ease: 'back.out(1.3)' }
      );
      gsap.fromTo(
        paper,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.36, delay: 0.1, ease: 'power2.out' }
      );
      if (toolCards.length) {
        gsap.fromTo(
          toolCards,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.32, stagger: 0.05, delay: 0.18, ease: 'back.out(1.4)' }
        );
      }
    });
  }

  // 1. NIDS: nodes pop in & checkmark draws itself
  const nidsFolder = section.querySelector('.folder--yellow');
  if (nidsFolder) {
    const nodes = nidsFolder.querySelectorAll('.nids-node');
    const check = nidsFolder.querySelector('.nids-check');

    const playNids = () => {
      gsap.fromTo(
        nodes,
        { scale: 0, transformOrigin: 'center center' },
        { scale: 1, duration: 0.45, stagger: 0.08, ease: 'back.out(2)' }
      );
      if (check && typeof check.getTotalLength === 'function') {
        const len = check.getTotalLength();
        gsap.fromTo(
          check,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 0.55, delay: 0.15, ease: 'power2.out' }
        );
      }
    };

    ScrollTrigger.create({
      trigger: nidsFolder,
      start: 'top 78%',
      once: true,
      onEnter: playNids
    });

    nidsFolder.addEventListener('mouseenter', playNids);
  }

  // 2. Solar: scan brackets snap in & defect highlight pulses
  const solarFolder = section.querySelector('.folder--pink');
  if (solarFolder) {
    const scan = solarFolder.querySelector('.solar-scan');
    const defect = solarFolder.querySelector('.solar-defect');

    const playSolar = () => {
      if (scan) {
        gsap.fromTo(
          scan,
          { scale: 1.15, opacity: 0.2, transformOrigin: 'center center' },
          { scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(1.6)' }
        );
      }
      if (defect) {
        gsap.fromTo(
          defect,
          { scale: 0.7, transformOrigin: 'center center' },
          { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' }
        );
      }
    };

    ScrollTrigger.create({
      trigger: solarFolder,
      start: 'top 78%',
      once: true,
      onEnter: playSolar
    });

    solarFolder.addEventListener('mouseenter', playSolar);
  }

  // 3. StartupLens: bars grow upward
  const barsFolder = section.querySelector('.folder--orange');
  if (barsFolder) {
    const bars = barsFolder.querySelectorAll('.chart-bar');

    const playBars = () => {
      gsap.fromTo(
        bars,
        { scaleY: 0.1, transformOrigin: 'bottom center' },
        { scaleY: 1, duration: 0.55, stagger: 0.07, ease: 'back.out(1.4)' }
      );
    };

    ScrollTrigger.create({
      trigger: barsFolder,
      start: 'top 78%',
      once: true,
      onEnter: playBars
    });

    barsFolder.addEventListener('mouseenter', playBars);
  }

  // 4. IoT Radar: sweep rotates & dots blink (pauses when off-screen or hidden)
  const iotFolder = section.querySelector('.folder--green');
  if (iotFolder) {
    const sweep = iotFolder.querySelector('.radar-sweep');
    const blips = iotFolder.querySelectorAll('.radar-blip');

    const radarTweens = [];

    if (sweep) {
      radarTweens.push(
        gsap.to(sweep, {
          rotation: 360,
          transformOrigin: '100px 85px',
          duration: 4.5,
          repeat: -1,
          ease: 'none'
        })
      );
    }

    if (blips.length) {
      radarTweens.push(
        gsap.to(blips, {
          opacity: 0.25,
          scale: 0.75,
          transformOrigin: 'center center',
          duration: 0.7,
          stagger: { each: 0.22, repeat: -1, yoyo: true },
          ease: 'sine.inOut'
        })
      );
    }

    let iotVisible = false;
    const syncRadar = () => {
      const run = iotVisible && !document.hidden;
      radarTweens.forEach((t) => (run ? t.resume() : t.pause()));
    };

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        ([entry]) => {
          iotVisible = entry.isIntersecting;
          syncRadar();
        },
        { threshold: 0.05 }
      ).observe(iotFolder);
    } else {
      iotVisible = true;
      syncRadar();
    }

    document.addEventListener('visibilitychange', syncRadar);
  }
}
