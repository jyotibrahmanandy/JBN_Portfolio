import profileImg from '../assets/profile.jpg';

export function renderAboutSection() {
  return `
    <section id="about" class="about-section" aria-labelledby="about-heading">
      <div class="container">
        <div class="about-grid">
          <div class="id-card-stage">
            <div class="id-card" aria-label="Student profile card">
              <div class="id-card-slot" aria-hidden="true"></div>
              <div class="id-card-photo-box">
                <img
                  class="id-card-photo"
                  src="${profileImg}"
                  alt="Portrait of Jyotibrahma Nandy"
                  loading="eager"
                />
              </div>
              <p class="id-card-name">Jyotibrahma Nandy</p>
              <p class="id-card-role">Computer Science and Engineering</p>
              <hr class="id-card-divider" />
              <div class="id-card-meta">
                <span>Centurion University</span>
                <span>2024 to present</span>
              </div>
            </div>
          </div>

          <div>
            <h2 id="about-heading" class="about-heading">Hi, I like making data do things.</h2>
            <p class="about-bio">
              I specialize in data analytics and machine learning. My work runs from exploring a
              dataset to building dashboards, training models and wiring up sensors.
            </p>

            <div class="about-stats">
              <div class="stat-card stat-card--yellow">
                <span class="stat-value" data-count-target="8.1" data-count-decimals="1">8.1</span>
                <span class="stat-label">Current CGPA</span>
              </div>
              <div class="stat-card stat-card--mint">
                <span class="stat-value" data-count-target="4" data-count-decimals="0">4</span>
                <span class="stat-label">Focus areas</span>
              </div>
              <div class="stat-card stat-card--orange">
                <span class="stat-value" data-count-target="8" data-count-decimals="0">8</span>
                <span class="stat-label">Projects</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
