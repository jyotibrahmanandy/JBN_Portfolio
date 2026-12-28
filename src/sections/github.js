function buildCalendarCells() {
  const totalCols = 52;
  const rows = 7;
  const cells = [];

  for (let c = 0; c < totalCols; c++) {
    for (let r = 0; r < rows; r++) {
      // Deterministic sample activity pattern matching reference density
      const hash = (c * 17 + r * 31 + ((c * r) % 13)) % 19;
      let level = 0;
      if (hash === 2 || hash === 7 || hash === 11) level = 1;
      else if (hash === 5 || hash === 13) level = 2;
      else if (hash === 17) level = 3;
      cells.push(`<span class="cal-cell" data-level="${level}"></span>`);
    }
  }

  return cells.join('');
}

export function renderGitHubSection() {
  return `
    <section id="github" class="github-section" aria-labelledby="github-heading">
      <div class="container">
        <div class="github-header">
          <h2 id="github-heading" class="github-heading">GitHub analytics</h2>
          <p class="github-badge" id="github-status-badge">
            Sample layout. Your real numbers go here.
          </p>
        </div>

        <div class="github-grid">
          <div class="gh-row-top">
            <div class="gh-card">
              <h3 class="gh-card-title">Stats</h3>
              <ul class="gh-stat-list">
                <li><span>Stars earned</span><span class="gh-stat-num">00</span></li>
                <li><span>Total commits</span><span class="gh-stat-num">00</span></li>
                <li><span>Pull requests</span><span class="gh-stat-num">00</span></li>
                <li><span>Issues</span><span class="gh-stat-num">00</span></li>
              </ul>
            </div>

            <div class="gh-card gh-card--yellow">
              <div class="streak-ring" aria-label="Current streak 00">00</div>
              <p class="streak-label">Current streak</p>
              <div class="streak-meta">
                <div><strong>00</strong><span>Contributions</span></div>
                <div><strong>00</strong><span>Longest streak</span></div>
              </div>
            </div>

            <div class="gh-card gh-card--purple">
              <h3 class="gh-card-title">Most used languages</h3>
              <div class="lang-bar" aria-hidden="true">
                <span class="lang-seg-1"></span>
                <span class="lang-seg-2"></span>
                <span class="lang-seg-3"></span>
              </div>
              <ul class="gh-lang-list">
                <li><span>Language 1</span><strong>00%</strong></li>
                <li><span>Language 2</span><strong>00%</strong></li>
                <li><span>Language 3</span><strong>00%</strong></li>
              </ul>
            </div>
          </div>

          <div class="gh-card">
            <h3 class="gh-card-title">Contribution calendar</h3>
            <div class="calendar-wrap">
              <div class="calendar-grid" aria-label="Sample contribution activity grid">
                ${buildCalendarCells()}
              </div>
            </div>
          </div>

          <div class="gh-row-bottom">
            <div class="gh-card">
              <h3 class="gh-card-title">Activity</h3>
              <svg class="activity-chart" viewBox="0 0 280 96" fill="none" aria-hidden="true">
                <path
                  d="M6 72 L30 66 L54 70 L78 50 L102 58 L126 62 L150 40 L174 54 L198 44 L222 24 L246 46 L272 34 L272 90 L6 90 Z"
                  fill="#FFB7D9"
                />
                <path
                  d="M6 72 L30 66 L54 70 L78 50 L102 58 L126 62 L150 40 L174 54 L198 44 L222 24 L246 46 L272 34"
                  stroke="#0F111A"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>

            <div class="gh-card gh-card--orange">
              <h3 class="gh-card-title">Featured repo</h3>
              <p class="featured-repo-name">repo-name</p>
              <p class="featured-repo-desc">One line about what it does.</p>
            </div>

            <div class="gh-card gh-card--dark">
              <h3 class="gh-card-title">Achievements</h3>
              <div class="achievements-grid">
                <div class="ach-item">
                  <span class="ach-dot ach-dot--yellow" aria-hidden="true"></span>
                  <span>Commits</span>
                </div>
                <div class="ach-item">
                  <span class="ach-dot ach-dot--mint" aria-hidden="true"></span>
                  <span>Repos</span>
                </div>
                <div class="ach-item">
                  <span class="ach-dot ach-dot--pink" aria-hidden="true"></span>
                  <span>Stars</span>
                </div>
                <div class="ach-item">
                  <span class="ach-dot ach-dot--orange" aria-hidden="true"></span>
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

export async function initGitHubSection(root) {
  const badge = root.querySelector('#github-status-badge');
  if (!badge) return;

  try {
    const response = await fetch('/api/github');
    if (!response.ok) return;
    const data = await response.json();
    if (data.configured && data.username) {
      badge.textContent = `Connected to @${data.username} via /api/github`;
    }
  } catch {
    // Keep sample layout badge cleanly when running Vite dev without Vercel API runtime
  }
}
