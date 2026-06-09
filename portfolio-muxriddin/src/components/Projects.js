/* ========================================
   Projects.js — Loyihalar bo'limi
   O'zgartirish: projects massivi
   Rasm qo'shish: assets/images/ papkasiga rasm qo'ying,
                  so'ng image: 'src/assets/images/sizning-rasm.png' deb yozing
   ======================================== */

function renderProjects() {
  const root = document.getElementById('projects-root');

  const style = document.createElement('style');
  style.textContent = `
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 20px;
    }
    .project-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      overflow: hidden;
      transition: border-color 0.2s, transform 0.2s;
      display: flex;
      flex-direction: column;
    }
    .project-card:hover {
      border-color: var(--accent);
      transform: translateY(-4px);
    }

    /* --- Loyiha rasmi --- */
    .project-img-wrap {
      width: 100%;
      height: 180px;
      overflow: hidden;
      background: var(--bg3);
      display: flex;
      align-items: center;
      justify-content: center;
      border-bottom: 1px solid var(--border);
    }
    .project-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s;
    }
    .project-card:hover .project-img-wrap img {
      transform: scale(1.04);
    }
    /* Rasm yo'q bo'lsa ko'rsatiladigan emoji */
    .project-img-placeholder {
      font-size: 2.5rem;
      opacity: 0.4;
    }

    /* --- Karta pastki qismi --- */
    .project-body {
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      flex: 1;
    }
    .project-title {
      font-size: 1.1rem;
      font-weight: 600;
    }
    .project-desc {
      font-size: 0.875rem;
      color: var(--muted);
      line-height: 1.6;
    }
    .project-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: auto;
      padding-top: 8px;
    }
    .tag {
      font-size: 0.75rem;
      font-family: var(--font-mono);
      background: var(--bg3);
      color: var(--accent2);
      padding: 4px 10px;
      border-radius: 4px;
      letter-spacing: 0.03em;
    }
    .project-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.8rem;
      color: var(--accent);
      font-weight: 500;
      margin-top: 8px;
      transition: gap 0.2s;
    }
    .project-link:hover { gap: 10px; }
  `;
  document.head.appendChild(style);

  // ✏️ BU YERDA O'ZGARTIRING:
  //
  // Rasm qo'shish uchun:
  //   1. Rasm faylini  src/assets/images/  papkasiga qo'ying
  //   2. image qatorini yozing: image: 'src/assets/images/kino-web.png'
  //
  // Yangi loyiha qo'shish: quyidagi formatda yangi {} qo'shing

  const projects = [
    {
      title:  'Kino Web UZ',
      emoji:  '🎬',
      image:  'src/assets/images/kino-web.png',
      desc:   "O'zbek tilidagi kino va seriallarni ko'rish uchun zamonaviy web-platforma.",
      tags:   ['React', 'JavaScript', 'CSS'],
      url:    'https://kino-web-uz.vercel.app',
      urlText: 'kino-web-uz.vercel.app',
    },
    {
      title:  'Quiz Tests UZ',
      emoji:  '🧠',
      image:  'src/assets/images/quiz.png',
      desc:   'Test va viktorina o\'yinlari uchun interaktiv platforma. Bilimlarni sinash uchun qulay interfeys.',
      tags:   ['React', 'TypeScript'],
      url:    'https://quiz-tests-uz.vercel.app',
      urlText: 'quiz-tests-uz.vercel.app',
    },
    {
      title:  'Country View',
      emoji:  '🌍',
      image:  'src/assets/images/country.png',
      desc:   'Yevropa mamlakatlari haqida ma\'lumot olish uchun qidiruv va filter imkoniyatli dastur.',
      tags:   ['React', 'REST API', 'CSS'],
      url:    'https://country-view-yevro.vercel.app',
      urlText: 'country-view-yevro.vercel.app',
    },
  ];

  const cardsHTML = projects.map(p => {
    const imgBlock = p.image
      ? `<div class="project-img-wrap">
           <img src="${p.image}" alt="${p.title}" />
         </div>`
      : `<div class="project-img-wrap">
           <span class="project-img-placeholder">${p.emoji}</span>
         </div>`;

    const tagsHTML = p.tags.map(t => `<span class="tag">${t}</span>`).join('');

    return `
      <div class="project-card">
        ${imgBlock}
        <div class="project-body">
          <div class="project-title">${p.title}</div>
          <p class="project-desc">${p.desc}</p>
          <div class="project-tags">${tagsHTML}</div>
          <a href="${p.url}" target="_blank" class="project-link">
            ${p.urlText} →
          </a>
        </div>
      </div>
    `;
  }).join('');

  root.innerHTML = `
    <section id="projects">
      <div class="section-label">// 02 — ishlar</div>
      <div class="section-title">Loyihalar</div>
      <div class="projects-grid">
        ${cardsHTML}
      </div>
    </section>
    <div class="divider"></div>
  `;
}
