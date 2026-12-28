import diginnoyaLogo from '../assets/diginnoya-logo.png';

export function renderExperienceSection() {
  return `
    <section id="experience" class="experience-section" aria-labelledby="experience-heading">
      <div class="container">
        <h2 id="experience-heading" class="experience-heading">Experience</h2>

        <div class="experience-stack">
          <article class="exp-card">
            <div class="exp-logo-box">
              <img
                class="exp-logo-img"
                src="${diginnoyaLogo}"
                alt="Diginnoya logo"
                loading="lazy"
              />
            </div>

            <div>
              <h3 class="exp-role">Software Engineer Intern</h3>
              <p class="exp-company">Diginnoya</p>
              <p class="exp-desc">Add 2 or 3 lines on what you built or fixed here.</p>
              <div class="exp-pills">
                <span class="exp-pill">Start date to end date</span>
                <span class="exp-pill">Location or remote</span>
                <span class="exp-pill">Tools you used</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  `;
}
