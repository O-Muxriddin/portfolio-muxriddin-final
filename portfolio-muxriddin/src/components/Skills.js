/* ========================================
   Skills.js — Texnik ko'nikmalar bo'limi
   O'zgartirish: skills massiviga texnologiya qo'shing yoki o'chiring
   ======================================== */

function renderSkills() {
  const root = document.getElementById('skills-root');

  const style = document.createElement('style');
  style.textContent = `
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
      gap: 12px;
    }
    .skill-chip {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 14px 16px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 10px;
      font-size: 0.875rem;
      font-weight: 500;
      transition: border-color 0.2s, background 0.2s;
      cursor: default;
    }
    .skill-chip:hover {
      border-color: var(--accent);
      background: var(--bg3);
    }
    .skill-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent);
      flex-shrink: 0;
    }
  `;
  document.head.appendChild(style);

  // ✏️ BU YERDA O'ZGARTIRING:
  // Yangi texnologiya qo'shish: { name: 'Redux' }
  // O'chirish: o'sha qatorni o'chiring

  const skills = [
    { name: 'HTML5' },
    { name: 'CSS3' },
    { name: 'JavaScript' },
    { name: 'TypeScript' },
    { name: 'React' },
    { name: 'ES6+' },
    { name: 'Git' },
    { name: 'GitHub' },
    { name: 'Responsive' },
    // Yangi texnologiyani qo'shish uchun shu yerga yozing:
    // { name: 'Redux' },
    // { name: 'Tailwind' },
  ];

  const chipsHTML = skills
    .map(s => `
      <div class="skill-chip">
        <span class="skill-dot"></span>
        ${s.name}
      </div>
    `)
    .join('');

  root.innerHTML = `
    <section id="skills">
      <div class="section-label">// 01 — texnologiyalar</div>
      <div class="section-title">Texnik ko'nikmalar</div>
      <div class="skills-grid">
        ${chipsHTML}
      </div>
    </section>
    <div class="divider"></div>
  `;
}
