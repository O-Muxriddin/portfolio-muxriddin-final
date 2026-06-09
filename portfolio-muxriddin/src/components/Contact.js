/* ========================================
   Contact.js — Bog'lanish bo'limi
   O'zgartirish: contactInfo va languages
   ======================================== */

function renderContact() {
  const root = document.getElementById('contact-root');

  const style = document.createElement('style');
  style.textContent = `
    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }
    .info-block {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 28px;
    }
    .info-block h3 {
      font-size: 0.75rem;
      font-family: var(--font-mono);
      color: var(--accent);
      letter-spacing: 0.12em;
      text-transform: uppercase;
      margin-bottom: 20px;
    }
    .info-row {
      display: flex;
      justify-content: space-between;
      padding: 12px 0;
      border-bottom: 1px solid var(--border);
      font-size: 0.875rem;
      gap: 12px;
    }
    .info-row:last-of-type { border-bottom: none; }
    .info-row .key { color: var(--muted); white-space: nowrap; }
    .info-row .val { color: var(--text); font-weight: 500; text-align: right; }
    .info-row .val a { color: var(--accent2); }
    .info-row .val a:hover { text-decoration: underline; }

    .lang-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 14px 0;
      border-bottom: 1px solid var(--border);
    }
    .lang-item:last-child { border-bottom: none; }
    .lang-name { font-weight: 500; }
    .lang-level {
      font-size: 0.78rem;
      font-family: var(--font-mono);
      color: var(--muted);
      background: var(--bg3);
      padding: 4px 10px;
      border-radius: 4px;
    }

    .socials {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      margin-top: 20px;
    }
    .social-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: var(--bg3);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 10px 16px;
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 500;
      transition: border-color 0.2s, color 0.2s;
    }
    .social-btn:hover {
      border-color: var(--accent);
      color: var(--accent2);
    }

    @media (max-width: 700px) {
      .contact-grid { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(style);

  // ✏️ BU YERDA O'ZGARTIRING:
  // - phone, email, location, age ni yangilang
  // - github va linkedin havolalarini yangilang
  // - languages ni o'zgartiring

  const contactInfo = {
    phone:    '+998 93 492 67 92',
    email:    'odilovmuxridin7@gmail.com',
    location: 'Andijon, Shahrixon tumani',
    age:      19,
    github:   'https://github.com/O-Muxriddin',
    linkedin: 'https://linkedin.com/in/muxriddin-odilov-7736633bb',
  };

  const languages = [
    { name: "O'zbek tili",  level: "Ona tili" },
    { name: 'Ingliz tili',  level: "Boshlang'ich / O'rta" },
    { name: 'Rus tili',     level: "Boshlang'ich" },
  ];

  const langsHTML = languages.map(l => `
    <div class="lang-item">
      <span class="lang-name">${l.name}</span>
      <span class="lang-level">${l.level}</span>
    </div>
  `).join('');

  root.innerHTML = `
    <section id="contact">
      <div class="section-label">// 04 — aloqa</div>
      <div class="section-title">Bog'lanish</div>
      <div class="contact-grid">

        <div class="info-block">
          <h3>Kontakt ma'lumotlar</h3>
          <div class="info-row">
            <span class="key">Telefon</span>
            <span class="val"><a href="tel:${contactInfo.phone.replace(/\s/g,'')}">${contactInfo.phone}</a></span>
          </div>
          <div class="info-row">
            <span class="key">Email</span>
            <span class="val"><a href="mailto:${contactInfo.email}">${contactInfo.email}</a></span>
          </div>
          <div class="info-row">
            <span class="key">Manzil</span>
            <span class="val">${contactInfo.location}</span>
          </div>
          <div class="info-row">
            <span class="key">Yosh</span>
            <span class="val">${contactInfo.age}</span>
          </div>
          <div class="socials">
            <a href="${contactInfo.github}" target="_blank" class="social-btn">
              <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.66-.22.66-.48v-1.69c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85.004 1.71.115 2.51.337 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.16.58.67.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10z"/>
              </svg>
              GitHub
            </a>
            <a href="${contactInfo.linkedin}" target="_blank" class="social-btn">
              <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
              LinkedIn
            </a>
          </div>
        </div>

        <div class="info-block">
          <h3>Tillar</h3>
          ${langsHTML}
        </div>

      </div>
    </section>
    <div class="divider"></div>
  `;
}
