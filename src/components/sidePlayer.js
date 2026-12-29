import gsap from 'gsap';
import govindaAudioUrl from '../assets/govinda-mantra.m4a';

function formatClock() {
  const now = new Date();
  let hours = now.getHours();
  const mins = String(now.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return { time: `${String(hours).padStart(2, '0')}:${mins}`, ampm };
}

function formatDuration(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

/**
 * Floating right-side scrollbar pill with expandable music player.
 * Never autoplays; music plays only when the user clicks Play.
 */
export function initSideMusicPlayer() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = formatClock();

  const dock = document.createElement('aside');
  dock.className = 'side-dock';
  dock.id = 'side-music-dock';
  dock.setAttribute('aria-label', 'Scroll progress and music player');

  dock.innerHTML = `
    <button
      type="button"
      class="side-pill-trigger"
      id="side-pill-trigger"
      aria-expanded="false"
      aria-controls="side-player-card"
      aria-label="Open music player"
      title="Open music player"
    >
      <span class="side-dial" aria-hidden="true">
        <span class="side-dial-hand"></span>
      </span>
      <svg class="side-note-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6Z"/>
      </svg>
      <span class="side-clock" aria-hidden="true">
        <span id="side-clock-time">${clock.time}</span>
        <span class="side-clock-ampm" id="side-clock-ampm">${clock.ampm}</span>
      </span>
    </button>

    <div class="side-player-card" id="side-player-card" hidden>
      <div class="player-tab-bar">
        <span class="player-badge">Now Playing</span>
        <button
          type="button"
          class="player-close-btn"
          id="side-player-close"
          aria-label="Collapse music player"
        >
          &times;
        </button>
      </div>

      <div class="player-top">
        <div class="player-art-wrap">
          <div class="player-disc" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <circle cx="12" cy="12" r="8.5"/>
              <circle cx="12" cy="12" r="2.6" fill="currentColor"/>
            </svg>
          </div>
          <div class="player-meta">
            <p class="player-title">Govinda</p>
            <p class="player-subtitle">A Modern Mantra</p>
          </div>
        </div>
      </div>

      <div class="player-wave-row">
        <div class="player-eq" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span>
        </div>
        <span class="player-time" id="player-time-readout">0:00 / 0:00</span>
      </div>

      <input
        type="range"
        class="player-scrub"
        id="player-scrub"
        min="0"
        max="100"
        value="0"
        aria-label="Seek audio position"
      />

      <div class="player-controls">
        <button
          type="button"
          class="player-ctrl-btn"
          id="player-restart-btn"
          aria-label="Restart track"
          title="Restart"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/>
          </svg>
        </button>

        <button
          type="button"
          class="player-play-btn"
          id="player-play-btn"
          aria-label="Play music"
          aria-pressed="false"
        >
          <svg class="icon-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z"/>
          </svg>
          <svg class="icon-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6 5h4v14H6zm8 0h4v14h-4z"/>
          </svg>
        </button>

        <button
          type="button"
          class="player-ctrl-btn"
          id="player-loop-btn"
          aria-label="Toggle loop"
          aria-pressed="false"
          title="Loop"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m17 2 4 4-4 4"/>
            <path d="M3 11v-1a4 4 0 0 1 4-4h14"/>
            <path d="m7 22-4-4 4-4"/>
            <path d="M21 13v1a4 4 0 0 1-4 4H3"/>
          </svg>
        </button>
      </div>
    </div>

    <audio id="side-audio-el" preload="metadata" src="${govindaAudioUrl}"></audio>
  `;

  document.body.appendChild(dock);

  const trigger = dock.querySelector('#side-pill-trigger');
  const card = dock.querySelector('#side-player-card');
  const closeBtn = dock.querySelector('#side-player-close');
  const playBtn = dock.querySelector('#player-play-btn');
  const restartBtn = dock.querySelector('#player-restart-btn');
  const loopBtn = dock.querySelector('#player-loop-btn');
  const scrub = dock.querySelector('#player-scrub');
  const timeReadout = dock.querySelector('#player-time-readout');
  const audio = dock.querySelector('#side-audio-el');
  const clockTimeEl = dock.querySelector('#side-clock-time');
  const clockAmPmEl = dock.querySelector('#side-clock-ampm');

  if (!trigger || !card || !closeBtn || !playBtn || !restartBtn || !loopBtn || !scrub || !audio) {
    return;
  }

  // Sync side thumb position, clock dial & underlying background contrast
  const lightSectionIds = new Set(['about', 'projects', 'github']);
  let scrollHideTimer = null;

  function showPillOnScroll() {
    dock.classList.add('is-scrolling');
    if (scrollHideTimer !== null) {
      window.clearTimeout(scrollHideTimer);
    }
    scrollHideTimer = window.setTimeout(() => {
      dock.classList.remove('is-scrolling');
      scrollHideTimer = null;
    }, 1400);
  }

  function updateScrollDock() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const travelPx = Math.max(0, window.innerHeight * 0.56);
    const offset = ratio * travelPx;
    const maxExpandedOffset = Math.max(0, window.innerHeight - window.innerHeight * 0.14 - 275);

    dock.style.setProperty('--dock-offset', `${offset.toFixed(1)}px`);
    dock.style.setProperty('--dock-offset-clamped', `${Math.min(offset, maxExpandedOffset).toFixed(1)}px`);
    dock.style.setProperty('--dial-deg', `${(ratio * 360).toFixed(1)}deg`);

    const isDarkTheme = document.documentElement.dataset.theme === 'dark';
    if (isDarkTheme) {
      dock.classList.remove('is-on-light');
      return;
    }

    const triggerRect = trigger.getBoundingClientRect();
    const probeY = Math.min(window.innerHeight - 10, Math.max(10, triggerRect.top + triggerRect.height / 2));
    const sections = document.querySelectorAll('section[id], footer');
    let onLight = false;
    for (const sec of sections) {
      const r = sec.getBoundingClientRect();
      if (probeY >= r.top && probeY <= r.bottom) {
        onLight = lightSectionIds.has(sec.id);
        break;
      }
    }
    dock.classList.toggle('is-on-light', onLight);
  }

  window.addEventListener(
    'scroll',
    () => {
      updateScrollDock();
      showPillOnScroll();
    },
    { passive: true }
  );
  window.addEventListener('resize', updateScrollDock, { passive: true });
  document.querySelector('#theme-toggle-btn')?.addEventListener('click', () => {
    window.requestAnimationFrame(updateScrollDock);
  });
  updateScrollDock();

  // Keep side clock updated
  const clockInterval = window.setInterval(() => {
    const next = formatClock();
    if (clockTimeEl) clockTimeEl.textContent = next.time;
    if (clockAmPmEl) clockAmPmEl.textContent = next.ampm;
  }, 30000);

  function expandPlayer() {
    dock.classList.add('is-expanded');
    card.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    if (!reducedMotion) {
      gsap.fromTo(
        card,
        { scale: 0.72, opacity: 0, transformOrigin: 'right center' },
        { scale: 1, opacity: 1, duration: 0.28, ease: 'back.out(1.6)' }
      );
    }
    playBtn.focus();
  }

  function collapsePlayer() {
    dock.classList.remove('is-expanded');
    card.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    trigger.focus();
  }

  function syncPlayState() {
    const playing = !audio.paused && !audio.ended;
    dock.classList.toggle('is-playing', playing);
    playBtn.setAttribute('aria-pressed', String(playing));
    playBtn.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
  }

  trigger.addEventListener('click', expandPlayer);
  closeBtn.addEventListener('click', collapsePlayer);

  document.addEventListener('click', (event) => {
    if (!dock.classList.contains('is-expanded')) return;
    if (event.target instanceof Node && !dock.contains(event.target)) {
      dock.classList.remove('is-expanded');
      card.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dock.classList.contains('is-expanded')) {
      collapsePlayer();
    }
  });

  // Strictly play ONLY when user clicks Play
  playBtn.addEventListener('click', async () => {
    if (audio.paused || audio.ended) {
      try {
        await audio.play();
      } catch {
        // Ignore playback rejection if blocked
      }
    } else {
      audio.pause();
    }
    syncPlayState();
  });

  restartBtn.addEventListener('click', async () => {
    audio.currentTime = 0;
    if (!audio.paused) {
      try {
        await audio.play();
      } catch {
        // Ignore
      }
    }
    updateTimeUI();
  });

  loopBtn.addEventListener('click', () => {
    audio.loop = !audio.loop;
    loopBtn.classList.toggle('is-loop-active', audio.loop);
    loopBtn.setAttribute('aria-pressed', String(audio.loop));
  });

  function updateTimeUI() {
    const cur = audio.currentTime || 0;
    const dur = audio.duration || 0;
    if (timeReadout) {
      timeReadout.textContent = `${formatDuration(cur)} / ${formatDuration(dur)}`;
    }
    if (dur > 0) {
      scrub.value = String(Math.round((cur / dur) * 100));
    } else {
      scrub.value = '0';
    }
  }

  scrub.addEventListener('input', () => {
    const dur = audio.duration || 0;
    if (dur > 0) {
      audio.currentTime = (Number(scrub.value) / 100) * dur;
      updateTimeUI();
    }
  });

  audio.addEventListener('loadedmetadata', updateTimeUI);
  audio.addEventListener('timeupdate', updateTimeUI);
  audio.addEventListener('play', syncPlayState);
  audio.addEventListener('pause', syncPlayState);
  audio.addEventListener('ended', syncPlayState);

  window.addEventListener('beforeunload', () => {
    window.clearInterval(clockInterval);
  });
}
