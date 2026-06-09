/* ========================================
   Education.js — Ta'lim bo'limi
   O'zgartirish: education massivi
   ======================================== */

function renderEducation() {
  const root = document.getElementById('education-root');

  const style = document.createElement('style');
  style.textContent = `
    .edu-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .edu-item {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 22px 24px;
      display: flex;
      gap: 16px;
      align-items: flex-start;
      transition: border-color 0.2s;
    }
    .edu-item:hover {
      border-color: var(--accent);
    }
    .edu-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--accent);
      margin-top: 5px;
      flex-shrink: 0;
    }
    .edu-school {
      font-weight: 600;
      margin-bottom: 4px;
    }
    .edu-program {
      font-size: 0.875rem;
      color: var(--muted);
    }
    .edu-year {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      color: var(--accent);
      margin-top: 6px;
    }
  `;
  document.head.appendChild(style);

  // ✏️ BU YERDA O'ZGARTIRING:
  // Yangi ta'lim qo'shish: quyidagi formatda {} qo'shing

  const education = [
    {
      school:  'Najot Ta\'lim',
      program: 'Frontend ReactJS kursi — Bitirgan',
      year:    'Sertifikat',
    },
    {
      school:  '2-sonli Kasb-hunar kolleji',
      program: 'Axborot vositalari mashinalari va kompyuter tarmoqlari operatori',
      year:    '2022 — 2025',
    },
  ];

  const itemsHTML = education.map(e => `
    <div class="edu-item">
      <div class="edu-dot"></div>
      <div>
        <div class="edu-school">${e.school}</div>
        <div class="edu-program">${e.program}</div>
        <div class="edu-year">${e.year}</div>
      </div>
    </div>
  `).join('');

  root.innerHTML = `
    <section id="education">
      <div class="section-label">// 03 — ta'lim</div>
      <div class="section-title">Ta'lim</div>
      <div class="edu-list">
        ${itemsHTML}
      </div>
    </section>
    <div class="divider"></div>
  `;
}
