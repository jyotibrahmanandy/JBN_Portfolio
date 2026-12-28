const EDUCATION_ITEMS = [
  {
    modifier: 'btech',
    years: '2024-now',
    degree: 'B.Tech, Computer Science',
    school: 'Centurion University of Technology and Management',
    score: '8.1 CGPA'
  },
  {
    modifier: 'twelfth',
    years: '2022-24',
    degree: '12th, Science',
    school: 'Odisha Adarsha Vidyalaya, Malkangiri',
    score: 'CBSE'
  },
  {
    modifier: 'tenth',
    years: '2022',
    degree: '10th',
    school: 'Odisha Adarsha Vidyalaya, Malkangiri',
    score: 'CBSE'
  }
];

export function renderEducationSection() {
  const itemsMarkup = EDUCATION_ITEMS.map(
    (item) => `
      <li class="edu-pill edu-pill--${item.modifier}">
        <span class="edu-years">${item.years}</span>
        <div class="edu-details">
          <p class="edu-degree">${item.degree}</p>
          <p class="edu-school">${item.school}</p>
        </div>
        <span class="edu-score">${item.score}</span>
      </li>
    `
  ).join('');

  return `
    <section id="education" class="education-section" aria-labelledby="education-heading">
      <div class="container">
        <h2 id="education-heading" class="education-heading">Where I studied</h2>
        <ul class="education-list">
          ${itemsMarkup}
        </ul>
      </div>
    </section>
  `;
}
