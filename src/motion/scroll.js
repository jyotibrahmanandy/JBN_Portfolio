import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Sets up Lenis smooth scrolling, top 5px yellow progress bar,
 * floating pill navbar (hide on down, reveal on up), and active section highlighting.
 */
export function initScrollSystem() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('#site-header');
  const heroPage = document.querySelector('.hero-page');
  const navLinks = Array.from(document.querySelectorAll('#primary-nav-links a'));
  const navList = document.querySelector('#primary-nav-links');

  // 5px top yellow progress bar
  const progressWrap = document.createElement('div');
  progressWrap.className = 'scroll-progress';
  progressWrap.setAttribute('aria-hidden', 'true');
  const progressFill = document.createElement('div');
  progressFill.className = 'scroll-progress-fill';
  progressWrap.appendChild(progressFill);
  document.body.prepend(progressWrap);

  let lenis = null;

  if (!reducedMotion) {
    lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      wheelMultiplier: 0.95
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      if (!document.hidden && lenis) {
        lenis.raf(time * 1000);
      }
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  }

  let lastY = window.scrollY;

  function updateProgressAndNav() {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
    progressFill.style.transform = `scaleX(${ratio})`;

    if (header && heroPage) {
      const heroBottom = heroPage.offsetTop + heroPage.offsetHeight;
      const pastHero = scrollTop > Math.max(140, heroBottom - 110);

      header.classList.toggle('is-floating', pastHero);

      const menuOpen = navList ? navList.classList.contains('is-open') : false;
      const focusInsideNav = header.contains(document.activeElement);

      if (!pastHero || menuOpen || focusInsideNav) {
        header.classList.remove('is-nav-hidden');
      } else if (scrollTop > lastY + 6) {
        header.classList.add('is-nav-hidden');
      } else if (scrollTop < lastY - 6) {
        header.classList.remove('is-nav-hidden');
      }
    }

    lastY = scrollTop;
  }

  window.addEventListener('scroll', updateProgressAndNav, { passive: true });
  window.addEventListener('resize', updateProgressAndNav, { passive: true });
  updateProgressAndNav();

  // Active section highlight (include #hero so top of page clears section pills)
  const heroEl = document.getElementById('hero');
  const observedSections = [
    ...(heroEl ? [heroEl] : []),
    ...navLinks
      .map((link) => {
        const id = link.getAttribute('href')?.slice(1);
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean)
  ];

  function setActiveLink(id) {
    navLinks.forEach((link) => {
      const matches = id !== 'hero' && link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', matches);
    });
  }

  if (observedSections.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveLink(visible.target.id);
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    observedSections.forEach((section) => observer.observe(section));
  }

  // Smooth anchor scrolling leaving space for floating nav
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      const offset = href === '#top' ? 0 : -88;

      if (lenis && !reducedMotion) {
        lenis.scrollTo(target, { offset, duration: 0.9 });
      } else {
        const top = target.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
      }
    });
  });

  return {
    lenis,
    pauseScroll() {
      lenis?.stop();
    },
    resumeScroll() {
      lenis?.start();
    }
  };
}
