import { hasCertifications } from './certifications.js';

const CONTACT_EMAIL = 'jyotibrahmanandy@gmail.com';
const GITHUB_PROFILE_URL = 'https://github.com/jyotibrahmanandy';
const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/jyotibrahmanandy/';
const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/jyotibrahmanandy/';
const FACEBOOK_PROFILE_URL = 'https://www.facebook.com/jyotibrahma.nandy';
const X_PROFILE_URL = 'https://x.com/Jyotibrahmanand';
const BRAND_LETTERS = Array.from('Jyotibrahma')
  .map((ch) => `<span class="footer-letter" aria-hidden="true">${ch}</span>`)
  .join('');

export function renderContactAndFooter() {
  return `
    <section id="contact" class="contact-section" aria-labelledby="contact-heading">
      <div class="container">
        <h2 id="contact-heading" class="contact-heading">Send me a postcard</h2>

        <div class="postcard">
          <div class="postcard-stamp" aria-hidden="true">JN</div>

          <div class="postcard-left">
            <div>
              <h3 class="postcard-title">Got a role or an idea?</h3>
              <p class="postcard-copy">
                I'm open to internships and collaborative projects in data analytics, machine
                learning, AI and data science.
              </p>
              <p class="postcard-details">
                <a class="postcard-email-link" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a><br />
                Bhubaneswar, Odisha, India
              </p>
            </div>

            <div class="copy-row">
              <button type="button" class="btn btn-pill-yellow" id="copy-email-btn">
                Copy email
              </button>
              <span class="copy-feedback" id="copy-feedback" aria-live="polite"></span>
            </div>
          </div>

          <div class="postcard-right">
            <form class="postcard-form" id="postcard-form">
              <div class="field-group">
                <label class="field-label" for="sender-name">Your name</label>
                <input
                  class="field-input"
                  id="sender-name"
                  name="name"
                  type="text"
                  autocomplete="name"
                  required
                />
              </div>

              <div class="field-group">
                <label class="field-label" for="sender-email">Your email</label>
                <input
                  class="field-input"
                  id="sender-email"
                  name="email"
                  type="email"
                  autocomplete="email"
                  required
                />
              </div>

              <div class="field-group">
                <label class="field-label" for="sender-topic">Topic: Internship opportunity</label>
                <input
                  class="field-input"
                  id="sender-topic"
                  name="topic"
                  type="text"
                  value="Internship opportunity"
                />
              </div>

              <div class="field-group">
                <label class="field-label" for="sender-message">Message</label>
                <textarea
                  class="field-textarea"
                  id="sender-message"
                  name="message"
                  rows="3"
                  required
                ></textarea>
              </div>

              <button type="submit" class="btn-pill-purple">Open in email app</button>
              <p class="form-status" id="postcard-form-status" aria-live="polite"></p>
            </form>
          </div>
        </div>
      </div>
    </section>

    <footer class="site-footer">
      <div class="footer-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            d="M0,0 L1440,0 L1440,60 C1320,112 1200,112 1080,60 C960,8 840,8 720,60 C600,112 480,112 360,60 C240,8 120,8 0,60 Z"
            fill="var(--bg-contact)"
          />
        </svg>
      </div>

      <div class="container">
        <div class="footer-top-grid">
          <div class="footer-col">
            <h3 class="footer-col-title">Explore</h3>
            <ul class="footer-col-list">
              <li><a href="#about">About</a></li>
              <li><a href="#education">Education</a></li>
              ${hasCertifications() ? '<li><a href="#certifications">Certifications</a></li>' : ''}
              <li><a href="#projects">Projects</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#github">GitHub</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h3 class="footer-col-title">Projects</h3>
            <ul class="footer-col-list">
              <li>
                <a
                  href="https://github.com/jyotibrahmanandy/Network-Intrusion-Detection-System"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Network intrusion detection
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/jyotibrahmanandy/solar-cell-quality-control"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Solar cell quality control
                </a>
              </li>
              <li>
                <a
                  href="${GITHUB_PROFILE_URL}?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  StartupLens dashboard
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/jyotibrahmanandy/IoT-Crowd-Detection-System"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  IoT crowd detection
                </a>
              </li>
            </ul>
          </div>

          <div class="footer-col">
            <h3 class="footer-col-title">Connect</h3>
            <ul class="footer-col-list">
              <li>
                <a href="${GITHUB_PROFILE_URL}" target="_blank" rel="noopener noreferrer">GitHub</a>
              </li>
              <li>
                <a href="${LINKEDIN_PROFILE_URL}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </li>
              <li>
                <a href="${INSTAGRAM_PROFILE_URL}" target="_blank" rel="noopener noreferrer">Instagram</a>
              </li>
              <li>
                <a href="${FACEBOOK_PROFILE_URL}" target="_blank" rel="noopener noreferrer">Facebook</a>
              </li>
              <li>
                <a href="${X_PROFILE_URL}" target="_blank" rel="noopener noreferrer">X (Twitter)</a>
              </li>
              <li><a href="mailto:${CONTACT_EMAIL}">Email</a></li>
            </ul>
          </div>

          <div class="footer-col footer-col--cta">
            <h3 class="footer-col-title">Open to internships</h3>
            <p class="footer-cta-note">
              Data analytics, machine learning &amp; AI. Based in Bhubaneswar, Odisha, India.
            </p>
            <div class="footer-pill-bar">
              <a class="footer-pill-email" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>
              <button
                type="button"
                class="btn footer-pill-btn"
                id="footer-copy-email-btn"
              >
                Copy email
              </button>
            </div>
            <p class="footer-copy-feedback" id="footer-copy-feedback" aria-live="polite"></p>
            <ul class="footer-links" aria-label="Social links">
              <li>
                <a
                  class="footer-icon-link"
                  href="${GITHUB_PROFILE_URL}"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                    />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  class="footer-icon-link"
                  href="${LINKEDIN_PROFILE_URL}"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path
                      d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"
                    />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  class="footer-icon-link"
                  href="${INSTAGRAM_PROFILE_URL}"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  class="footer-icon-link"
                  href="${FACEBOOK_PROFILE_URL}"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 21v-7.6h2.55l.38-2.96H13.5V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46c-.27-.04-1.2-.12-2.29-.12-2.27 0-3.82 1.38-3.82 3.92v2.18H7.88v2.96h2.55V21h3.07Z" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  class="footer-icon-link"
                  href="${X_PROFILE_URL}"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  title="X (Twitter)"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  class="footer-icon-link"
                  href="mailto:${CONTACT_EMAIL}"
                  aria-label="Email"
                  title="Email"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2.5" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="footer-wordmark-wrap">
          <p class="footer-wordmark" aria-label="Jyotibrahma">${BRAND_LETTERS}</p>
        </div>

        <div class="footer-bottom-bar">
          <p class="footer-copy">
            &copy; 2026 Jyotibrahma Nandy &middot; B.Tech CSE, Centurion University of Technology and Management
          </p>
          <a class="footer-back-top" href="#top">Back to top &uarr;</a>
        </div>
      </div>
    </footer>
  `;
}

export function initContactAndFooterInteractions(root) {
  const copyBtn = root.querySelector('#copy-email-btn');
  const copyFeedback = root.querySelector('#copy-feedback');
  const footerCopyBtn = root.querySelector('#footer-copy-email-btn');
  const footerCopyFeedback = root.querySelector('#footer-copy-feedback');
  const form = root.querySelector('#postcard-form');
  const formStatus = root.querySelector('#postcard-form-status');

  async function handleCopy(feedbackEl) {
    if (!feedbackEl) return;
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      feedbackEl.textContent = 'Copied!';
    } catch {
      feedbackEl.textContent = CONTACT_EMAIL;
    }
  }

  if (copyBtn && copyFeedback) {
    copyBtn.addEventListener('click', () => handleCopy(copyFeedback));
  }

  if (footerCopyBtn && footerCopyFeedback) {
    footerCopyBtn.addEventListener('click', () => handleCopy(footerCopyFeedback));
  }

  if (form && formStatus) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const topic = String(data.get('topic') || 'Portfolio inquiry').trim();
      const message = String(data.get('message') || '').trim();

      const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      formStatus.textContent = 'Opening your email app...';
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    });
  }
}
