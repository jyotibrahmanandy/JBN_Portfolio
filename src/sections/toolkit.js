const SKILLS = [
  {
    name: 'Python',
    icon: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M18 5c-5.5 0-5 2.4-5 2.4v2.5h5.2v.8H11S7 10.2 7 16s3.5 5.6 3.5 5.6h2.1v-2.7s-.1-3.5 3.4-3.5h5.8s3.2.1 3.2-3.1V8.2S25.5 5 18 5Z" fill="#3776AB"/>
      <path d="M18 31c5.5 0 5-2.4 5-2.4v-2.5h-5.2v-.8H25s4 .5 4-5.3-3.5-5.6-3.5-5.6h-2.1v2.7s.1 3.5-3.4 3.5h-5.8s-3.2-.1-3.2 3.1v4.1S10.5 31 18 31Z" fill="#FCD33E"/>
      <circle cx="15.3" cy="8.1" r="1" fill="#FFF"/>
      <circle cx="20.7" cy="27.9" r="1" fill="#FFF"/>
    </svg>`
  },
  {
    name: 'SQL',
    icon: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <ellipse cx="18" cy="9" rx="9.5" ry="3.8" stroke="currentColor" stroke-width="2.2" fill="rgba(168,240,209,0.25)"/>
      <path d="M8.5 9v18c0 2.1 4.3 3.8 9.5 3.8s9.5-1.7 9.5-3.8V9" stroke="currentColor" stroke-width="2.2"/>
      <path d="M8.5 15c0 2.1 4.3 3.8 9.5 3.8s9.5-1.7 9.5-3.8M8.5 21c0 2.1 4.3 3.8 9.5 3.8s9.5-1.7 9.5-3.8" stroke="currentColor" stroke-width="2.2"/>
    </svg>`
  },
  {
    name: 'Tableau',
    icon: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M18 6v7M14.5 9.5h7" stroke="#E97627" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M18 23v7M14.5 26.5h7" stroke="#5C6B9C" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M9 14.5v7M5.5 18h7" stroke="#E97627" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M27 14.5v7M23.5 18h7" stroke="#1F77B4" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M18 14v8M14 18h8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`
  },
  {
    name: 'Scikit-learn',
    icon: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="21" cy="18" r="8" fill="#F89939"/>
      <circle cx="12" cy="19" r="5" fill="#3499CD"/>
      <path d="M7 25c5 2 14 2 22-1" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  {
    name: 'PyTorch',
    icon: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M23.8 11.2a9 9 0 1 1-11.6 0l3.1-3.1v4.2" stroke="#EE4C2C" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="21.5" cy="9" r="2" fill="#EE4C2C"/>
    </svg>`
  },
  {
    name: 'TensorFlow',
    icon: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M18 6 7 12.2v5l7-4V29l4 2.2 4-2.2v-7.5l4.2 2.4v-4.4L22 17v-3.8l7 4v-5L18 6Z" fill="#FF6F00"/>
    </svg>`
  },
  {
    name: 'Earth Engine',
    icon: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="10.5" stroke="#1A73E8" stroke-width="2.2"/>
      <ellipse cx="18" cy="18" rx="10.5" ry="4.5" stroke="#1A73E8" stroke-width="1.8"/>
      <path d="M18 7.5a10.5 10.5 0 0 1 0 21" stroke="#1A73E8" stroke-width="1.8"/>
    </svg>`
  },
  {
    name: 'ESP32',
    icon: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="10" fill="#E7352C"/>
      <path d="M13 22a7 7 0 0 1 10-10M16 24a7 7 0 0 1 8-8M11 17a7 7 0 0 1 8-8" stroke="#FFF" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    name: 'MQTT',
    icon: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect x="7" y="7" width="22" height="22" rx="4" fill="#660066"/>
      <path d="M11 25a14 14 0 0 1 14-14M11 20a9 9 0 0 1 9-9M11 15a4 4 0 0 1 4-4" stroke="#FFF" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  {
    name: 'Node.js',
    icon: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <polygon points="18,5 29,11.5 29,24.5 18,31 7,24.5 7,11.5" stroke="#539E43" stroke-width="2.4" fill="#EDF7EB"/>
      <text x="18" y="21.5" text-anchor="middle" font-size="10" font-weight="800" fill="#539E43" font-family="sans-serif">JS</text>
    </svg>`
  },
  {
    name: 'MongoDB',
    icon: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M18 6s6.5 6.5 6.5 13.5c0 4.5-2.8 7.6-6.5 9.5-3.7-1.9-6.5-5-6.5-9.5C11.5 12.5 18 6 18 6Z" fill="#00AA4F"/>
      <path d="M18 11v19" stroke="#0F111A" stroke-width="1.6"/>
    </svg>`
  }
];

export function renderToolkitSection() {
  const tilesMarkup = SKILLS.map(
    (skill) => `
      <div class="skill-tile">
        ${skill.icon}
        <span class="skill-name">${skill.name}</span>
      </div>
    `
  ).join('');

  return `
    <section id="skills" class="toolkit-section" aria-labelledby="toolkit-heading">
      <div class="container">
        <h2 id="toolkit-heading" class="toolkit-heading">My toolkit</h2>
        <div class="toolkit-frame">
          <div class="toolkit-grid">
            ${tilesMarkup}
            <button type="button" class="snake-tile-btn" id="open-snake-btn">
              Play the snake game
            </button>
          </div>
        </div>
      </div>

      <dialog id="snake-dialog" class="snake-dialog" aria-labelledby="snake-title">
        <div class="snake-dialog-head">
          <h3 id="snake-title" class="snake-dialog-title">Snake Game</h3>
          <button type="button" class="snake-close-btn" id="close-snake-btn">Close</button>
        </div>
        <div class="snake-hud">
          <span>Score: <strong id="snake-score">0</strong></span>
          <button type="button" class="snake-close-btn" id="restart-snake-btn">Restart</button>
        </div>
        <canvas
          id="snake-canvas"
          class="snake-canvas"
          width="320"
          height="320"
          aria-label="Snake game board"
        ></canvas>
        <div class="snake-controls" aria-label="Directional controls">
          <button type="button" class="snake-ctrl-btn" data-dir="up" aria-label="Move up">&#9650;</button>
          <div class="snake-dpad-row">
            <button type="button" class="snake-ctrl-btn" data-dir="left" aria-label="Move left">&#9664;</button>
            <button type="button" class="snake-ctrl-btn" data-dir="down" aria-label="Move down">&#9660;</button>
            <button type="button" class="snake-ctrl-btn" data-dir="right" aria-label="Move right">&#9654;</button>
          </div>
        </div>
        <p class="snake-hint">Use arrow keys, WASD, or the buttons above.</p>
      </dialog>
    </section>
  `;
}

export function initToolkitInteractions(root) {
  const openBtn = root.querySelector('#open-snake-btn');
  const closeBtn = root.querySelector('#close-snake-btn');
  const restartBtn = root.querySelector('#restart-snake-btn');
  const dialog = root.querySelector('#snake-dialog');
  const canvas = root.querySelector('#snake-canvas');
  const scoreEl = root.querySelector('#snake-score');

  if (!openBtn || !closeBtn || !restartBtn || !dialog || !canvas || !scoreEl) return;

  const ctx = canvas.getContext('2d');
  const gridSize = 16;
  const tilePx = canvas.width / gridSize;

  let snake = [];
  let dir = { x: 1, y: 0 };
  let nextDir = { x: 1, y: 0 };
  let food = { x: 10, y: 8 };
  let score = 0;
  let timerId = null;

  function placeFood() {
    let candidate;
    do {
      candidate = {
        x: Math.floor(Math.random() * gridSize),
        y: Math.floor(Math.random() * gridSize)
      };
    } while (snake.some((seg) => seg.x === candidate.x && seg.y === candidate.y));
    food = candidate;
  }

  function resetGame() {
    snake = [
      { x: 6, y: 8 },
      { x: 5, y: 8 },
      { x: 4, y: 8 }
    ];
    dir = { x: 1, y: 0 };
    nextDir = { x: 1, y: 0 };
    score = 0;
    scoreEl.textContent = '0';
    placeFood();
    draw();
  }

  function draw() {
    if (!ctx) return;
    ctx.fillStyle = '#0F111A';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#FF75B5';
    ctx.fillRect(food.x * tilePx + 2, food.y * tilePx + 2, tilePx - 4, tilePx - 4);

    snake.forEach((seg, idx) => {
      ctx.fillStyle = idx === 0 ? '#FCD33E' : '#9DF0C4';
      ctx.fillRect(seg.x * tilePx + 1, seg.y * tilePx + 1, tilePx - 2, tilePx - 2);
    });
  }

  function tick() {
    dir = nextDir;
    const head = {
      x: (snake[0].x + dir.x + gridSize) % gridSize,
      y: (snake[0].y + dir.y + gridSize) % gridSize
    };

    if (snake.some((seg) => seg.x === head.x && seg.y === head.y)) {
      resetGame();
      return;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
      score += 1;
      scoreEl.textContent = String(score);
      placeFood();
    } else {
      snake.pop();
    }

    draw();
  }

  function setDirection(name) {
    const map = {
      up: { x: 0, y: -1 },
      down: { x: 0, y: 1 },
      left: { x: -1, y: 0 },
      right: { x: 1, y: 0 }
    };
    const cand = map[name];
    if (!cand) return;
    if (cand.x === -dir.x && cand.y === -dir.y) return;
    nextDir = cand;
  }

  function startLoop() {
    stopLoop();
    resetGame();
    timerId = window.setInterval(tick, 145);
  }

  function stopLoop() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  openBtn.addEventListener('click', () => {
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    startLoop();
  });

  closeBtn.addEventListener('click', () => {
    stopLoop();
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  });

  dialog.addEventListener('close', stopLoop);
  restartBtn.addEventListener('click', startLoop);

  dialog.querySelectorAll('[data-dir]').forEach((btn) => {
    btn.addEventListener('click', () => setDirection(btn.getAttribute('data-dir')));
  });

  window.addEventListener('keydown', (event) => {
    if (!dialog.open) return;
    const keyMap = {
      ArrowUp: 'up',
      w: 'up',
      W: 'up',
      ArrowDown: 'down',
      s: 'down',
      S: 'down',
      ArrowLeft: 'left',
      a: 'left',
      A: 'left',
      ArrowRight: 'right',
      d: 'right',
      D: 'right'
    };
    const mapped = keyMap[event.key];
    if (mapped) {
      event.preventDefault();
      setDirection(mapped);
    }
  });
}
