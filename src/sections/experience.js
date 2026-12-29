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
              <p class="exp-company">Diginnoya &middot; Internship</p>
              <p class="exp-desc">Add 2 or 3 lines on what you built or fixed here.</p>
              <div class="exp-pills">
                <span class="exp-pill">Mar 2026 &ndash; Jun 2026 &middot; 4 mos</span>
                <span class="exp-pill">Bhubaneswar, Odisha, India &middot; Remote</span>
                <span class="exp-pill">Tools you used</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  `;
}
