export function renderAboutSection() {
  return `
    <section id="about" class="about-section" aria-labelledby="about-heading">
      <div class="container">
        <div class="about-grid">
          <div class="id-card" aria-label="Student profile card">
            <div class="id-card-slot" aria-hidden="true"></div>
            <div class="id-card-photo-box">
              <div class="id-avatar-circle" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="17" r="8" fill="#FCD33E" />
                  <path
                    d="M10 40c0-7.732 6.268-13 14-13s14 5.268 14 13"
                    fill="#FCD33E"
                  />
                </svg>
              </div>
              <p class="id-photo-caption">Your photo here</p>
            </div>
            <p class="id-card-name">Jyotibrahma Nandy</p>
            <p class="id-card-role">Computer Science and Engineering</p>
            <hr class="id-card-divider" />
            <div class="id-card-meta">
              <span>Centurion University</span>
              <span>2024 to present</span>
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
                <span class="stat-value">8.1</span>
                <span class="stat-label">Current CGPA</span>
              </div>
              <div class="stat-card stat-card--mint">
                <span class="stat-value">4</span>
                <span class="stat-label">Focus areas</span>
              </div>
              <div class="stat-card stat-card--orange">
                <span class="stat-value">8</span>
                <span class="stat-label">Projects</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
