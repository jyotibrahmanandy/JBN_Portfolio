const GITHUB_REPOS_URL = 'https://github.com/jyotibrahmanandy?tab=repositories';

const PROJECTS = [
  {
    id: 'nids',
    tab: 'Cybersecurity ML',
    theme: 'yellow',
    title: 'Network intrusion detection system',
    description:
      'ML-based system detecting and classifying DoS, Probe, R2L, and U2R intrusions on the NSL-KDD dataset.',
    tags: ['Python', 'Scikit-learn', 'Flask'],
    repoUrl: 'https://github.com/jyotibrahmanandy/Network-Intrusion-Detection-System',
    visual: `
      <svg class="proj-svg proj-svg--nids" viewBox="0 0 220 170" fill="none" aria-hidden="true">
        <line x1="42" y1="54" x2="110" y2="85" stroke="#17122B" stroke-width="2.5" stroke-dasharray="5 4"/>
        <line x1="42" y1="122" x2="110" y2="85" stroke="#17122B" stroke-width="2.5" stroke-dasharray="5 4"/>
        <line x1="178" y1="54" x2="110" y2="85" stroke="#17122B" stroke-width="2.5" stroke-dasharray="5 4"/>
        <line x1="178" y1="122" x2="110" y2="85" stroke="#17122B" stroke-width="2.5" stroke-dasharray="5 4"/>
        <circle class="nids-node" cx="42" cy="54" r="10" fill="#FF6A3D" stroke="#17122B" stroke-width="2.5"/>
        <circle class="nids-node" cx="42" cy="122" r="10" fill="#A8F0D1" stroke="#17122B" stroke-width="2.5"/>
        <circle class="nids-node" cx="178" cy="54" r="10" fill="#FF6FB7" stroke="#17122B" stroke-width="2.5"/>
        <circle class="nids-node" cx="178" cy="122" r="10" fill="#5A2BE2" stroke="#17122B" stroke-width="2.5"/>
        <path
          class="nids-shield"
          d="M110 26 154 44v34c0 30-19 52-44 63-25-11-44-33-44-63V44l44-18Z"
          fill="#5A2BE2"
          stroke="#17122B"
          stroke-width="3"
        />
        <path
          class="nids-check"
          d="m94 84 11 11 23-24"
          stroke="#A8F0D1"
          stroke-width="5.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    `
  },
  {
    id: 'solar',
    tab: 'Computer vision',
    theme: 'pink',
    title: 'Solar cell quality control',
    description:
      'MobileNetV2 transfer-learning classifier for solar-cell electroluminescence defects (96% test accuracy), served via FastAPI and React with OpenCV diagnostic overlays.',
    tags: ['MobileNetV2', 'FastAPI', 'React', 'OpenCV'],
    repoUrl: 'https://github.com/jyotibrahmanandy/solar-cell-quality-control',
    visual: `
      <svg class="proj-svg proj-svg--solar" viewBox="0 0 220 170" fill="none" aria-hidden="true">
        <rect x="34" y="28" width="152" height="114" rx="14" fill="#17122B" stroke="#17122B" stroke-width="3"/>
        <line x1="84" y1="28" x2="84" y2="142" stroke="#A8F0D1" stroke-width="2" opacity="0.7"/>
        <line x1="136" y1="28" x2="136" y2="142" stroke="#A8F0D1" stroke-width="2" opacity="0.7"/>
        <line x1="34" y1="66" x2="186" y2="66" stroke="#A8F0D1" stroke-width="2" opacity="0.7"/>
        <line x1="34" y1="104" x2="186" y2="104" stroke="#A8F0D1" stroke-width="2" opacity="0.7"/>
        <rect class="solar-defect" x="88" y="70" width="44" height="30" rx="4" fill="#5A2BE2" stroke="#FFD23F" stroke-width="2.5"/>
        <path class="solar-scan" d="M52 52h14v14M168 52h-14v14M52 118h14v-14M168 118h-14v-14" stroke="#FFD23F" stroke-width="3" stroke-linecap="round"/>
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
    repoUrl: GITHUB_REPOS_URL,
    visual: `
      <svg class="proj-svg proj-svg--bars" viewBox="0 0 220 150" fill="none" aria-hidden="true">
        <rect class="chart-bar" x="26" y="98" width="22" height="36" rx="11" fill="#17122B"/>
        <rect class="chart-bar" x="58" y="76" width="22" height="58" rx="11" fill="#17122B"/>
        <rect class="chart-bar" x="90" y="86" width="22" height="48" rx="11" fill="#17122B"/>
        <rect class="chart-bar" x="122" y="56" width="22" height="78" rx="11" fill="#17122B"/>
        <rect class="chart-bar" x="154" y="66" width="22" height="68" rx="11" fill="#17122B"/>
        <rect class="chart-bar" x="186" y="28" width="22" height="106" rx="11" fill="#FFFFFF"/>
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
    repoUrl: 'https://github.com/jyotibrahmanandy/IoT-Crowd-Detection-System',
    visual: `
      <svg class="proj-svg proj-svg--radar" viewBox="0 0 200 170" fill="none" aria-hidden="true">
        <circle cx="100" cy="85" r="64" stroke="#A8F0D1" stroke-width="2"/>
        <circle cx="100" cy="85" r="44" stroke="#A8F0D1" stroke-width="1.5"/>
        <circle cx="100" cy="85" r="24" stroke="#A8F0D1" stroke-width="1.5"/>
        <g class="radar-sweep">
          <path d="M100 85V21a64 64 0 0 1 55.4 32L100 85Z" fill="#FFD23F"/>
        </g>
        <circle class="radar-blip" cx="78" cy="67" r="6" fill="#FFFFFF"/>
        <circle class="radar-blip" cx="67" cy="108" r="5" fill="#FFFFFF"/>
        <circle class="radar-blip" cx="95" cy="120" r="6" fill="#FFFFFF"/>
        <circle class="radar-blip" cx="137" cy="79" r="6" fill="#FF6FB7"/>
        <circle class="radar-blip" cx="122" cy="103" r="6" fill="#FF6FB7"/>
      </svg>
    `
  }
];

export function renderProjectsSection() {
  const folderMarkup = PROJECTS.map(
    (project, idx) => `
      <article
        class="project-folder folder--${project.theme}"
        style="--stack-idx: ${idx};"
        aria-labelledby="proj-${project.id}"
      >
        <div class="folder-tab-row folder-tab-row--pos-${idx % 4}">
          <span class="folder-tab">${project.tab}</span>
        </div>
        <div class="folder-body">
          <div>
            <h3 id="proj-${project.id}" class="folder-title">${project.title}</h3>
            <p class="folder-desc">${project.description}</p>
            <div class="folder-tags">
              ${project.tags.map((tag) => `<span class="folder-tag">${tag}</span>`).join('')}
            </div>
            <a
              class="folder-cta"
              href="${project.repoUrl}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View ${project.title} on GitHub"
            >
              View on GitHub
            </a>
          </div>
          <div class="folder-visual">
            ${project.visual}
          </div>
        </div>
      </article>
    `
  ).join('');

  return `
    <section id="projects" class="projects-section" aria-labelledby="projects-heading">
      <div class="container">
        <h2 id="projects-heading" class="projects-heading">Open my project files</h2>
        <div class="project-folders">
          ${folderMarkup}
        </div>
      </div>
    </section>
  `;
}

export function initProjectsInteractions() {
  // Links open verified GitHub URLs directly.
}
