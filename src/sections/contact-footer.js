const CONTACT_EMAIL = 'jyotibrahmanandy@gmail.com';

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
                ${CONTACT_EMAIL}<br />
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
      <div class="container">
        <p class="footer-wordmark">Jyotibrahma</p>
        <ul class="footer-links">
          <li>
            <button type="button" class="footer-link-btn" data-footer-placeholder="GitHub">
              GitHub
            </button>
          </li>
          <li>
            <button type="button" class="footer-link-btn" data-footer-placeholder="LinkedIn">
              LinkedIn
            </button>
          </li>
          <li><a href="mailto:${CONTACT_EMAIL}">Email</a></li>
          <li><a href="#top">Back to top</a></li>
        </ul>
        <p class="footer-placeholder-note" id="footer-placeholder-note" aria-live="polite"></p>
        <p class="footer-copy">&copy; 2026 Jyotibrahma Nandy</p>
      </div>
    </footer>
  `;
}

export function initContactAndFooterInteractions(root) {
  const copyBtn = root.querySelector('#copy-email-btn');
  const copyFeedback = root.querySelector('#copy-feedback');
  const form = root.querySelector('#postcard-form');
  const formStatus = root.querySelector('#postcard-form-status');
  const footerNote = root.querySelector('#footer-placeholder-note');

  if (copyBtn && copyFeedback) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        copyFeedback.textContent = 'Copied!';
      } catch {
        copyFeedback.textContent = CONTACT_EMAIL;
      }
    });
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

  if (footerNote) {
    root.querySelectorAll('[data-footer-placeholder]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const label = btn.getAttribute('data-footer-placeholder');
        footerNote.textContent = `Placeholder link — add your ${label} profile URL.`;
      });
    });
  }
}
