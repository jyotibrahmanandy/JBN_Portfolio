import { animateGitHubRealData } from '../motion/githubMotion.js';

const GITHUB_USERNAME = 'jyotibrahmanandy';
const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;

function buildEmptyCalendarCells() {
  const totalCols = 52;
  const rows = 7;
  const cells = [];

  for (let c = 0; c < totalCols; c++) {
    for (let r = 0; r < rows; r++) {
      cells.push('<span class="cal-cell" data-level="0"></span>');
    }
  }
  return cells.join('');
}

function buildActivityPaths(series) {
  const values = Array.isArray(series) && series.length > 1 ? series : Array(12).fill(0);
  const maxVal = Math.max(1, ...values);
  const width = 280;
  const topPad = 14;
  const bottomY = 88;
  const leftPad = 6;
  const rightPad = 274;
  const stepX = (rightPad - leftPad) / (values.length - 1);

  const pts = values.map((val, idx) => {
    const x = (leftPad + idx * stepX).toFixed(1);
    const y = (bottomY - (val / maxVal) * (bottomY - topPad)).toFixed(1);
    return { x, y };
  });

  const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join(' ');
  const areaD = `${lineD} L${pts[pts.length - 1].x} 90 L${pts[0].x} 90 Z`;

  return { lineD, areaD };
}

export function renderGitHubSection() {
  return `
    <section id="github" class="github-section" aria-labelledby="github-heading">
      <div class="container">
        <div class="github-header">
          <h2 id="github-heading" class="github-heading">GitHub analytics</h2>
          <a
            class="github-badge"
            id="github-status-badge"
            href="${GITHUB_URL}"
            target="_blank"
            rel="noopener noreferrer"
          >
            Loading live stats for @${GITHUB_USERNAME}...
          </a>
        </div>

        <div class="github-grid">
          <div class="gh-row-top">
            <div class="gh-card">
              <h3 class="gh-card-title">Stats</h3>
              <ul class="gh-stat-list">
                <li><span>Stars earned</span><span class="gh-stat-num" data-gh-stat="stars">00</span></li>
                <li><span>Total commits</span><span class="gh-stat-num" data-gh-stat="commits">00</span></li>
                <li><span>Pull requests</span><span class="gh-stat-num" data-gh-stat="prs">00</span></li>
                <li><span>Issues</span><span class="gh-stat-num" data-gh-stat="issues">00</span></li>
              </ul>
            </div>

            <div class="gh-card gh-card--yellow">
              <div class="streak-ring" data-gh-streak="current" aria-label="Current streak">00</div>
              <p class="streak-label">Current streak</p>
              <div class="streak-meta">
                <div><strong data-gh-streak="total">00</strong><span>Contributions</span></div>
                <div><strong data-gh-streak="longest">00</strong><span>Longest streak</span></div>
              </div>
            </div>

            <div class="gh-card gh-card--purple">
              <h3 class="gh-card-title">Most used languages</h3>
              <div class="lang-bar" id="gh-lang-bar" aria-hidden="true">
                <span class="lang-seg-1"></span>
                <span class="lang-seg-2"></span>
                <span class="lang-seg-3"></span>
              </div>
              <ul class="gh-lang-list" id="gh-lang-list">
                <li><span>Language 1</span><strong>00%</strong></li>
                <li><span>Language 2</span><strong>00%</strong></li>
                <li><span>Language 3</span><strong>00%</strong></li>
              </ul>
            </div>
          </div>

          <div class="gh-card gh-calendar-card">
            <h3 class="gh-card-title" id="gh-calendar-title">Contribution calendar</h3>
            <div class="calendar-wrap">
              <div
                class="calendar-grid"
                id="gh-calendar-grid"
                aria-label="GitHub contribution calendar"
              >
                ${buildEmptyCalendarCells()}
              </div>
            </div>
            <div class="cal-tooltip" id="gh-cal-tooltip" role="tooltip" hidden></div>
          </div>

          <div class="gh-row-bottom">
            <div class="gh-card">
              <h3 class="gh-card-title">Activity</h3>
              <svg class="activity-chart" id="gh-activity-svg" viewBox="0 0 280 96" fill="none" aria-hidden="true">
                <path id="gh-activity-area" d="M6 88 L274 88 L274 90 L6 90 Z" fill="#FFB7D9" />
                <path
                  id="gh-activity-line"
                  d="M6 88 L274 88"
                  stroke="#17122B"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>

            <div class="gh-card gh-card--orange">
              <h3 class="gh-card-title">Featured repo</h3>
              <a
                class="featured-repo-link"
                id="gh-featured-link"
                href="${GITHUB_URL}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <p class="featured-repo-name" id="gh-featured-name">repo-name</p>
              </a>
              <p class="featured-repo-desc" id="gh-featured-desc">Loading repository details...</p>
            </div>

            <div class="gh-card gh-card--dark">
              <h3 class="gh-card-title">Achievements</h3>
              <div class="achievements-grid">
                <div class="ach-item">
                  <span class="ach-dot ach-dot--yellow" data-gh-ach="commits" aria-hidden="true">0</span>
                  <span>Commits</span>
                </div>
                <div class="ach-item">
                  <span class="ach-dot ach-dot--mint" data-gh-ach="repos" aria-hidden="true">0</span>
                  <span>Repos</span>
                </div>
                <div class="ach-item">
                  <span class="ach-dot ach-dot--pink" data-gh-ach="stars" aria-hidden="true">0</span>
                  <span>Stars</span>
                </div>
                <div class="ach-item">
                  <span class="ach-dot ach-dot--orange" data-gh-ach="prs" aria-hidden="true">0</span>
                  <span>Pull requests</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function attachCalendarTooltips(grid, tooltip) {
  if (!grid || !tooltip) return;

  function showTooltip(cell) {
    const label = cell.getAttribute('data-label');
    if (!label) return;
    tooltip.textContent = label;
    tooltip.hidden = false;

    const card = grid.closest('.gh-calendar-card');
    if (!card) return;
    const cardRect = card.getBoundingClientRect();
    const cellRect = cell.getBoundingClientRect();

    const rawLeft = cellRect.left - cardRect.left + cellRect.width / 2;
    const clampedLeft = Math.max(72, Math.min(cardRect.width - 72, rawLeft));
    const top = cellRect.top - cardRect.top - 8;
    tooltip.style.left = `${clampedLeft}px`;
    tooltip.style.top = `${top}px`;
  }

  function hideTooltip() {
    tooltip.hidden = true;
  }

  grid.addEventListener('pointerover', (event) => {
    const cell = event.target instanceof Element ? event.target.closest('.cal-cell') : null;
    if (cell) showTooltip(cell);
  });

  grid.addEventListener('pointerout', (event) => {
    const related = event.relatedTarget instanceof Element ? event.relatedTarget.closest('.cal-cell') : null;
    if (!related) hideTooltip();
  });

  grid.addEventListener('focusin', (event) => {
    const cell = event.target instanceof Element ? event.target.closest('.cal-cell') : null;
    if (cell) showTooltip(cell);
  });

  grid.addEventListener('focusout', hideTooltip);
}

async function fetchPublicFallback() {
  const [userRes, reposRes, prsRes, issuesRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`),
    fetch(`https://api.github.com/search/issues?q=author:${GITHUB_USERNAME}+type:pr&per_page=1`),
    fetch(`https://api.github.com/search/issues?q=author:${GITHUB_USERNAME}+type:issue&per_page=1`)
  ]);

  if (!userRes.ok) throw new Error('GitHub public API failed');
  const user = await userRes.json();
  const repos = reposRes.ok ? await reposRes.json() : [];
  const prs = prsRes.ok ? await prsRes.json() : { total_count: 0 };
  const issues = issuesRes.ok ? await issuesRes.json() : { total_count: 0 };

  const ownRepos = repos.filter((r) => !r.fork && r.language);
  const counts = new Map();
  for (const r of ownRepos) {
    counts.set(r.language, (counts.get(r.language) || 0) + 1);
  }
  const entries = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  const topThree = entries.slice(0, 3);
  const totalC = topThree.reduce((s, [, v]) => s + v, 0) || 1;
  const palette = ['#6B4EFF', '#FFD23F', '#FF6A3D'];
  const languages = topThree.map(([name, val], idx) => ({
    name,
    percent: Math.round((val / totalC) * 100),
    color: palette[idx]
  }));

  const featured =
    repos
      .filter((r) => !r.fork && r.name.toLowerCase() !== GITHUB_USERNAME)
      .sort((a, b) => (b.description ? 1 : 0) - (a.description ? 1 : 0))[0] || repos[0];

  return {
    configured: true,
    username: user.login,
    profileUrl: user.html_url,
    stats: {
      starsEarned: repos.reduce((s, r) => s + (r.stargazers_count || 0), 0),
      totalCommits: null,
      pullRequests: prs.total_count || 0,
      issues: issues.total_count || 0,
      publicRepos: user.public_repos || repos.length
    },
    streak: null,
    languages,
    calendar: null,
    activity: null,
    featuredRepo: featured
      ? {
          name: featured.name,
          description: featured.description || `Repository in ${featured.language || 'GitHub'}.`,
          url: featured.html_url
        }
      : null
  };
}

function applyGitHubData(root, data) {
  const badge = root.querySelector('#github-status-badge');
  if (badge) {
    badge.textContent = `Live from @${data.username} on GitHub`;
    if (data.profileUrl) badge.setAttribute('href', data.profileUrl);
  }

  const setStat = (key, value) => {
    const el = root.querySelector(`[data-gh-stat="${key}"]`);
    if (el && value !== null && value !== undefined) {
      el.textContent = String(value);
    }
  };

  setStat('stars', data.stats?.starsEarned ?? 0);
  setStat('commits', data.stats?.totalCommits ?? '—');
  setStat('prs', data.stats?.pullRequests ?? 0);
  setStat('issues', data.stats?.issues ?? 0);

  if (data.streak) {
    const curEl = root.querySelector('[data-gh-streak="current"]');
    const totEl = root.querySelector('[data-gh-streak="total"]');
    const lngEl = root.querySelector('[data-gh-streak="longest"]');
    if (curEl) curEl.textContent = String(data.streak.current);
    if (totEl) totEl.textContent = String(data.streak.totalContributions);
    if (lngEl) lngEl.textContent = String(data.streak.longest);
  }

  if (Array.isArray(data.languages) && data.languages.length > 0) {
    const bar = root.querySelector('#gh-lang-bar');
    const list = root.querySelector('#gh-lang-list');
    if (bar) {
      bar.innerHTML = data.languages
        .map(
          (lang) =>
            `<span style="width:${Math.max(4, lang.percent)}%;background-color:${lang.color}"></span>`
        )
        .join('');
    }
    if (list) {
      list.innerHTML = data.languages
        .map((lang) => `<li><span>${lang.name}</span><strong>${lang.percent}%</strong></li>`)
        .join('');
    }
  }

  if (data.calendar && Array.isArray(data.calendar.days) && data.calendar.days.length > 0) {
    const calTitle = root.querySelector('#gh-calendar-title');
    if (calTitle) {
      calTitle.textContent = `Contribution calendar (${data.calendar.totalContributions} in the last year)`;
    }

    const grid = root.querySelector('#gh-calendar-grid');
    if (grid) {
      const totalCols = Math.ceil(data.calendar.days.length / 7);
      grid.style.gridTemplateColumns = `repeat(${totalCols}, minmax(10px, 1fr))`;
      grid.innerHTML = data.calendar.days
        .map((day, idx) => {
          const col = Math.floor(idx / 7);
          return `<button type="button" class="cal-cell" data-level="${Math.min(4, Math.max(0, day.level))}" data-col="${col}" data-label="${day.label.replace(/"/g, '&quot;')}" aria-label="${day.label.replace(/"/g, '&quot;')}"></button>`;
        })
        .join('');
    }
  }

  if (Array.isArray(data.activity) && data.activity.length > 1) {
    const { lineD, areaD } = buildActivityPaths(data.activity);
    const areaPath = root.querySelector('#gh-activity-area');
    const linePath = root.querySelector('#gh-activity-line');
    if (areaPath) areaPath.setAttribute('d', areaD);
    if (linePath) linePath.setAttribute('d', lineD);
  }

  if (data.featuredRepo) {
    const linkEl = root.querySelector('#gh-featured-link');
    const nameEl = root.querySelector('#gh-featured-name');
    const descEl = root.querySelector('#gh-featured-desc');
    if (linkEl && data.featuredRepo.url) linkEl.setAttribute('href', data.featuredRepo.url);
    if (nameEl) nameEl.textContent = data.featuredRepo.name;
    if (descEl) descEl.textContent = data.featuredRepo.description;
  }

  const setAch = (key, value) => {
    const el = root.querySelector(`[data-gh-ach="${key}"]`);
    if (el && value !== null && value !== undefined) {
      el.textContent = String(value);
    }
  };
  setAch('commits', data.stats?.totalCommits ?? '—');
  setAch('repos', data.stats?.publicRepos ?? 0);
  setAch('stars', data.stats?.starsEarned ?? 0);
  setAch('prs', data.stats?.pullRequests ?? 0);
}

export async function initGitHubSection(root) {
  const grid = root.querySelector('#gh-calendar-grid');
  const tooltip = root.querySelector('#gh-cal-tooltip');
  attachCalendarTooltips(grid, tooltip);

  async function refreshLive() {
    let data = null;

    try {
      const response = await fetch('/api/github');
      const isJson = response.headers.get('content-type')?.includes('application/json');
      if (response.ok && isJson) {
        const parsed = await response.json();
        if (parsed.configured) {
          data = parsed;
        }
      }
    } catch {
      // Fallback handled below
    }

    if (!data) {
      try {
        data = await fetchPublicFallback();
      } catch {
        const badge = root.querySelector('#github-status-badge');
        if (badge) {
          badge.textContent = `View @${GITHUB_USERNAME} on GitHub`;
        }
        return;
      }
    }

    applyGitHubData(root, data);
    animateGitHubRealData(root);
  }

  await refreshLive();

  // Refresh live when user returns to tab after being away
  let lastFetch = Date.now();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && Date.now() - lastFetch > 2 * 60 * 1000) {
      lastFetch = Date.now();
      refreshLive();
    }
  });
}
