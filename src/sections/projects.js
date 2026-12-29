const GITHUB_REPOS_URL = 'https://github.com/jyotibrahmanandy?tab=repositories';

export const PROJECTS = [
  {
    id: 'nids',
    fileCode: 'File #01',
    tab: 'Cybersecurity ML',
    theme: 'yellow',
    title: 'Network intrusion detection system',
    description:
      'ML-based system detecting and classifying DoS, Probe, R2L, and U2R intrusions on the NSL-KDD dataset.',
    problemStatement:
      'Rule-based firewalls struggle to detect evolving or unseen network attacks. This project builds an ML pipeline on the NSL-KDD dataset to detect and classify traffic into Normal, DoS, Probe, R2L, and U2R categories.',
    tags: ['Python', 'Scikit-learn', 'Flask'],
    toolsInfo: [
      {
        name: 'Python',
        detail: 'Core data cleaning, feature preprocessing, and training workflow.'
      },
      {
        name: 'Scikit-learn',
        detail: 'Trains and evaluates Random Forest, SVM, and XGBoost classifiers.'
      },
      {
        name: 'Flask',
        detail: 'Serves the trained intrusion detection model through a lightweight web app.'
      }
    ],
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
    fileCode: 'File #02',
    tab: 'Computer vision',
    theme: 'pink',
    title: 'Solar cell quality control',
    description:
      'MobileNetV2 transfer-learning classifier for solar-cell electroluminescence defects (96% test accuracy), served via FastAPI and React with OpenCV diagnostic overlays.',
    problemStatement:
      'Manual inspection of electroluminescence (EL) solar-cell imagery is slow and prone to fatigue. This project automates defect detection at 96% test accuracy and highlights problem zones directly on cell scans.',
    tags: ['MobileNetV2', 'FastAPI', 'React', 'OpenCV'],
    toolsInfo: [
      {
        name: 'MobileNetV2',
        detail: 'Transfer-learning CNN model classifying defective vs. healthy solar cells.'
      },
      {
        name: 'FastAPI',
        detail: 'Backend inference API returning predictions and diagnostic image data.'
      },
      {
        name: 'React',
        detail: 'Frontend interface for uploading scans and inspecting model results.'
      },
      {
        name: 'OpenCV',
        detail: 'Image preprocessing and visual diagnostic overlays on cell defects.'
      }
    ],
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
    fileCode: 'File #03',
    tab: 'Data analytics',
    theme: 'orange',
    title: 'StartupLens: investment intelligence dashboard',
    description: 'Startup investment data made easy to explore.',
    problemStatement:
      'Startup funding records are spread across sectors, stages, and timelines, making patterns hard to spot quickly. StartupLens organizes those records into an interactive visual exploration dashboard.',
    tags: ['Tableau', 'SQL'],
    toolsInfo: [
      {
        name: 'Tableau',
        detail: 'Interactive charts and filters for comparing funding rounds and sectors.'
      },
      {
        name: 'SQL',
        detail: 'Data cleaning, joins, and metric aggregation prior to visualization.'
      }
    ],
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
    fileCode: 'File #04',
    tab: 'IoT systems',
    theme: 'green',
    title: 'IoT crowd detection system',
    description: 'Classroom occupancy and environment monitoring.',
    problemStatement:
      'Tracking classroom occupancy and ambient room conditions manually does not scale across buildings. This system streams live sensor telemetry to monitor crowd levels and environment metrics.',
    tags: ['ESP32', 'MQTT', 'MongoDB'],
    toolsInfo: [
      {
        name: 'ESP32',
        detail: 'Wi-Fi microcontroller reading occupancy and environmental sensors at the edge.'
      },
      {
        name: 'MQTT',
        detail: 'Lightweight publish/subscribe messaging protocol streaming sensor packets.'
      },
      {
        name: 'MongoDB',
        detail: 'Stores time-stamped occupancy counts and room telemetry logs.'
      }
    ],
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
        data-project-id="${project.id}"
        aria-labelledby="proj-${project.id}"
      >
        <div class="folder-tab-row folder-tab-row--pos-${idx % 4}">
          <button
            type="button"
            class="folder-tab"
            data-open-dossier="${project.id}"
            aria-haspopup="dialog"
            aria-controls="project-dossier-dialog"
            aria-label="Open ${project.title} file details"
          >
            ${project.tab}
          </button>
        </div>
        <div class="folder-body">
          <div>
            <h3 id="proj-${project.id}" class="folder-title">${project.title}</h3>
            <p class="folder-desc">${project.description}</p>
            <div class="folder-tags">
              ${project.tags.map((tag) => `<span class="folder-tag">${tag}</span>`).join('')}
            </div>
            <div class="folder-actions">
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

      <dialog
        id="project-dossier-dialog"
        class="dossier-dialog"
        aria-labelledby="dossier-title"
      >
        <div class="dossier-shell" id="dossier-shell">
          <div class="dossier-topbar">
            <span class="dossier-tab-pill" id="dossier-tab-pill">File</span>
            <button
              type="button"
              class="dossier-close-btn"
              id="dossier-close-btn"
              aria-label="Close project file"
            >
              Close &times;
            </button>
          </div>

          <div class="dossier-paper" id="dossier-paper">
            <div class="dossier-paper-head">
              <span class="dossier-file-stamp" id="dossier-file-code">File #01</span>
              <span class="dossier-category-tag" id="dossier-category">Category</span>
            </div>

            <h3 class="dossier-title" id="dossier-title">Project Title</h3>

            <div class="dossier-block">
              <h4 class="dossier-label">Problem statement</h4>
              <p class="dossier-problem" id="dossier-problem"></p>
            </div>

            <div class="dossier-block">
              <h4 class="dossier-label">Tools used</h4>
              <ul class="dossier-tools-list" id="dossier-tools"></ul>
            </div>

            <div class="dossier-footer">
              <a
                class="folder-cta"
                id="dossier-github-link"
                href="${GITHUB_REPOS_URL}"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  `;
}

export function initProjectsInteractions(root) {
  const dialog = root.querySelector('#project-dossier-dialog');
  const shell = root.querySelector('#dossier-shell');
  const closeBtn = root.querySelector('#dossier-close-btn');
  const tabPillEl = root.querySelector('#dossier-tab-pill');
  const fileCodeEl = root.querySelector('#dossier-file-code');
  const categoryEl = root.querySelector('#dossier-category');
  const titleEl = root.querySelector('#dossier-title');
  const problemEl = root.querySelector('#dossier-problem');
  const toolsEl = root.querySelector('#dossier-tools');
  const githubEl = root.querySelector('#dossier-github-link');

  if (!dialog || !shell || !closeBtn || !titleEl || !problemEl || !toolsEl || !githubEl) return;

  const projectsById = new Map(PROJECTS.map((p) => [p.id, p]));
  let lastTrigger = null;

  function openProjectDossier(id, triggerEl) {
    const project = projectsById.get(id);
    if (!project) return;

    lastTrigger = triggerEl || null;
    shell.className = `dossier-shell folder--${project.theme}`;
    if (tabPillEl) tabPillEl.textContent = project.tab;
    if (fileCodeEl) fileCodeEl.textContent = project.fileCode;
    if (categoryEl) categoryEl.textContent = project.tab;
    titleEl.textContent = project.title;
    problemEl.textContent = project.problemStatement;
    githubEl.setAttribute('href', project.repoUrl);
    githubEl.setAttribute('aria-label', `View ${project.title} on GitHub`);

    toolsEl.innerHTML = project.toolsInfo
      .map(
        (tool) => `
          <li class="dossier-tool-card">
            <strong class="dossier-tool-name">${tool.name}</strong>
            <span class="dossier-tool-desc">${tool.detail}</span>
          </li>
        `
      )
      .join('');

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }

    dialog.dispatchEvent(new CustomEvent('dossier:opened'));
  }

  function closeDossier() {
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  // Click on folder tab OR folder card (ignoring GitHub external link) opens the dossier
  root.querySelectorAll('.project-folder').forEach((folder) => {
    folder.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest('a.folder-cta')) return;

      const id = folder.getAttribute('data-project-id');
      const tabBtn = folder.querySelector('.folder-tab');
      if (id) openProjectDossier(id, tabBtn);
    });
  });

  closeBtn.addEventListener('click', closeDossier);

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closeDossier();
    }
  });
}
