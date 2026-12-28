const EDUCATION_ITEMS = [
  {
    modifier: 'btech',
    years: '2024–now',
    degree: 'B.Tech, Computer Science',
    school: 'Centurion University of Technology and Management',
    score: '8.1 CGPA'
  },
  {
    modifier: 'twelfth',
    years: '2022–24',
    degree: 'Higher Secondary Education, Science',
    school: 'Odisha Adarsha Vidyalaya, Malkangiri',
    score: 'CBSE'
  },
  {
    modifier: 'tenth',
    years: '2022',
    degree: 'Matriculation',
    school: 'Odisha Adarsha Vidyalaya, Malkangiri',
    score: 'CBSE'
  }
];

export function renderEducationSection() {
  const itemsMarkup = EDUCATION_ITEMS.map(
    (item) => `
      <li class="edu-timeline-item edu-item--${item.modifier}">
        <div class="edu-year-col">
          <span class="edu-year-sticker">${item.years}</span>
        </div>
        <div class="edu-node-col" aria-hidden="true">
          <span class="edu-node-dot"></span>
        </div>
        <div class="edu-card">
          <div class="edu-details">
            <p class="edu-degree">${item.degree}</p>
            <p class="edu-school">${item.school}</p>
          </div>
          <span class="edu-score-pill">${item.score}</span>
        </div>
      </li>
    `
  ).join('');

  return `
    <section id="education" class="education-section" aria-labelledby="education-heading">
      <div class="container">
        <h2 id="education-heading" class="education-heading">Where I studied</h2>
        <div class="edu-timeline">
          <div class="edu-spine" aria-hidden="true"></div>
          <ul class="edu-timeline-list">
            ${itemsMarkup}
          </ul>
        </div>
      </div>
    </section>
  `;
}
