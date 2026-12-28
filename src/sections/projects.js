const PROJECTS = [
  {
    id: 'geospatial',
    tab: 'Geospatial AI',
    theme: 'yellow',
    title: 'AI-integrated geospatial tech for Earth and coastal monitoring',
    description: 'Coastal and land-cover monitoring from satellite imagery.',
    tags: ['Earth Engine', 'Python'],
    visual: `
      <svg viewBox="0 0 220 170" fill="none" aria-hidden="true">
        <circle cx="110" cy="85" r="54" fill="#5432EA" stroke="#0F111A" stroke-width="2.5"/>
        <path d="M84 52c14 6 20 20 14 34-5 12-18 16-26 24-7-15-8-38 12-58Z" fill="#9DF0C4"/>
        <path d="M136 62c16 14 19 37 6 53-9 2-19-7-20-18-1-12 6-24 14-35Z" fill="#9DF0C4"/>
        <ellipse cx="110" cy="85" rx="54" ry="22" stroke="#9DF0C4" stroke-width="1.5" opacity="0.65"/>
        <ellipse cx="110" cy="85" rx="26" ry="54" stroke="#9DF0C4" stroke-width="1.5" opacity="0.65"/>
        <g transform="rotate(-24 110 85)">
          <ellipse cx="110" cy="85" rx="88" ry="23" stroke="#0F111A" stroke-width="2.5"/>
          <rect x="184" y="75" width="16" height="12" rx="2" fill="#FCD33E" stroke="#0F111A" stroke-width="2.5"/>
        </g>
      </svg>
    `
  },
  {
    id: 'ml',
    tab: 'Machine learning',
    theme: 'pink',
    title: 'Student scholarship prediction',
    description: 'A machine learning pipeline that predicts scholarship outcomes.',
    tags: ['Python', 'Scikit-learn'],
    visual: `
      <svg viewBox="0 0 220 160" fill="none" aria-hidden="true">
        <line x1="22" y1="138" x2="196" y2="30" stroke="#0F111A" stroke-width="3" stroke-dasharray="7 6"/>
        <circle cx="46" cy="96" r="7" fill="#5432EA"/>
        <circle cx="62" cy="72" r="7" fill="#5432EA"/>
        <circle cx="38" cy="116" r="7" fill="#5432EA"/>
        <circle cx="68" cy="98" r="7" fill="#5432EA"/>
        <circle cx="84" cy="76" r="7" fill="#5432EA"/>
        <circle cx="96" cy="92" r="7" fill="#5432EA"/>
        <circle cx="54" cy="130" r="7" fill="#5432EA"/>
        <circle cx="86" cy="122" r="7" fill="#5432EA"/>
        <rect x="122" y="88" width="13" height="13" fill="#0F111A"/>
        <rect x="142" y="64" width="13" height="13" fill="#0F111A"/>
        <rect x="160" y="74" width="13" height="13" fill="#0F111A"/>
        <rect x="144" y="106" width="13" height="13" fill="#0F111A"/>
        <rect x="168" y="96" width="13" height="13" fill="#0F111A"/>
        <rect x="180" y="54" width="13" height="13" fill="#0F111A"/>
        <rect x="116" y="114" width="13" height="13" fill="#0F111A"/>
      </svg>
    `
  },
  {
    id: 'analytics',
    tab: 'Data analytics',
    theme: 'orange',
    title: 'StartupLens: investment intelligence dashboard',
    description: 'Startup investment data made easy to explore.',
    tags: ['Tableau', 'SQL'],
    visual: `
      <svg viewBox="0 0 220 150" fill="none" aria-hidden="true">
        <rect x="26" y="98" width="22" height="36" rx="11" fill="#0F111A"/>
        <rect x="58" y="76" width="22" height="58" rx="11" fill="#0F111A"/>
        <rect x="90" y="86" width="22" height="48" rx="11" fill="#0F111A"/>
        <rect x="122" y="56" width="22" height="78" rx="11" fill="#0F111A"/>
        <rect x="154" y="66" width="22" height="68" rx="11" fill="#0F111A"/>
        <rect x="186" y="28" width="22" height="106" rx="11" fill="#FFFFFF"/>
      </svg>
    `
  },
  {
    id: 'iot',
    tab: 'IoT systems',
    theme: 'green',
    title: 'IoT crowd detection system',
    description: 'Classroom occupancy and environment monitoring.',
    tags: ['ESP32', 'MQTT', 'MongoDB'],
    visual: `
      <svg viewBox="0 0 200 170" fill="none" aria-hidden="true">
        <circle cx="100" cy="85" r="64" stroke="#9DF0C4" stroke-width="2"/>
        <circle cx="100" cy="85" r="44" stroke="#9DF0C4" stroke-width="1.5"/>
        <circle cx="100" cy="85" r="24" stroke="#9DF0C4" stroke-width="1.5"/>
        <path d="M100 85V21a64 64 0 0 1 55.4 32L100 85Z" fill="#FCD33E"/>
        <circle cx="78" cy="67" r="6" fill="#FFFFFF"/>
        <circle cx="67" cy="108" r="5" fill="#FFFFFF"/>
        <circle cx="95" cy="120" r="6" fill="#FFFFFF"/>
        <circle cx="137" cy="79" r="6" fill="#FF75B5"/>
        <circle cx="122" cy="103" r="6" fill="#FF75B5"/>
      </svg>
    `
  }
];

const UPCOMING_PROJECTS = [
  { title: 'Project 5', subtitle: 'Details to come' },
  { title: 'Project 6', subtitle: 'Details to come' },
  { title: 'Project 7', subtitle: 'Details to come' },
  { title: 'Project 8', subtitle: 'Details to come' }
];

export function renderProjectsSection() {
  const folderMarkup = PROJECTS.map(
    (project, idx) => `
      <article class="project-folder folder--${project.theme}" aria-labelledby="proj-${project.id}">
        <div class="folder-tab-row folder-tab-row--pos-${idx}">
          <span class="folder-tab">${project.tab}</span>
        </div>
        <div class="folder-body">
          <div>
            <h3 id="proj-${project.id}" class="folder-title">${project.title}</h3>
            <p class="folder-desc">${project.description}</p>
            <div class="folder-tags">
              ${project.tags.map((tag) => `<span class="folder-tag">${tag}</span>`).join('')}
            </div>
            <button
              type="button"
              class="folder-cta"
              data-placeholder-repo="${project.id}"
            >
              View on GitHub
            </button>
            <p class="project-placeholder-note" id="repo-note-${project.id}" aria-live="polite"></p>
          </div>
          <div class="folder-visual">
            ${project.visual}
          </div>
        </div>
      </article>
    `
  ).join('');

  const upcomingMarkup = UPCOMING_PROJECTS.map(
    (item) => `
      <div class="upcoming-card">
        <p class="upcoming-title">${item.title}</p>
        <p class="upcoming-sub">${item.subtitle}</p>
      </div>
    `
  ).join('');

  return `
    <section id="projects" class="projects-section" aria-labelledby="projects-heading">
      <div class="container">
        <h2 id="projects-heading" class="projects-heading">Open my project files</h2>
        <div class="project-folders">
          ${folderMarkup}
        </div>
        <div class="upcoming-projects-grid" aria-label="Upcoming project placeholders">
          ${upcomingMarkup}
        </div>
      </div>
    </section>
  `;
}

export function initProjectsInteractions(root) {
  root.querySelectorAll('[data-placeholder-repo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-placeholder-repo');
      const note = root.querySelector(`#repo-note-${id}`);
      if (note) {
        note.textContent = 'Placeholder link — add your GitHub repository URL here.';
      }
    });
  });
}
