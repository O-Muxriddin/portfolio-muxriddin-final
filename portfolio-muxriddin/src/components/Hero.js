/* ========================================
   Hero.js — Bosh sahifa (tanishuv qismi)
   O'zgartirish: ism, yosh, tavsif matni
   ======================================== */

function renderHero() {
  const root = document.getElementById('hero-root');

  const style = document.createElement('style');
  style.textContent = `
    .hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      padding: 100px 32px 80px;
      max-width: 1100px;
      margin: 0 auto;
      position: relative;
    }
    /* Orqa fon glow effekti */
    .hero::before {
      content: '';
      position: fixed;
      top: -200px;
      right: -200px;
      width: 700px;
      height: 700px;
      background: radial-gradient(circle, rgba(124,107,255,0.09) 0%, transparent 70%);
      pointer-events: none;
    }
    .hero-content {
      max-width: 680px;
    }
    /* Yuqoridagi kichik tag */
    .hero-tag {
      display: inline-block;
      margin-bottom: 24px;
      font-family: var(--font-mono);
      font-size: 0.8rem;
      color: var(--accent);
      background: var(--accent-glow);
      border: 1px solid var(--border);
      padding: 6px 14px;
      border-radius: 100px;
      letter-spacing: 0.1em;
    }
    /* Asosiy ism */
    .hero h1 {
      font-size: clamp(2.8rem, 6vw, 5rem);
      font-weight: 700;
      line-height: 1.05;
      letter-spacing: -0.02em;
      margin-bottom: 16px;
    }
    /* Ismdagi rang gradient */
    .hero h1 span {
      background: linear-gradient(135deg, var(--accent) 0%, var(--accent2) 60%, #e879f9 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    /* Yosh va manzil */
    .hero-meta {
      font-family: var(--font-mono);
      font-size: 0.85rem;
      color: var(--muted);
      margin-bottom: 20px;
    }
    /* Tavsif matni */
    .hero-desc {
      font-size: 1.1rem;
      color: var(--muted);
      line-height: 1.75;
      max-width: 520px;
      margin-bottom: 40px;
    }
    .hero-btns {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }
    @media (max-width: 700px) {
      .hero h1 { font-size: 2.5rem; }
    }
  `;
  document.head.appendChild(style);

  // ✏️ BU YERDA O'ZGARTIRING:
  // - heroTag:    yuqoridagi kichik yozuv
  // - firstName:  ism (oq rang)
  // - lastName:   familiya (binafsha rang)
  // - age:        yosh
  // - location:   manzil
  // - description: o'zingiz haqingizda qisqa tavsif

  const data = {
    heroTag:     '// Junior Frontend Developer',
    firstName:   'Muxriddin',
    lastName:    'Odilov',
    age:         19,
    location:    'Andijon, Shahrixon tumani',
    description: `HTML, CSS, JavaScript, React va TypeScript bilan zamonaviy, 
                  responsive web-ilovalar yarataman. 
                  Clean code va yaxshi UX — mening ustuvorligim.`,
  };

  root.innerHTML = `
    <div class="hero">
      <div class="hero-content">
        <div class="hero-tag">${data.heroTag}</div>

        <h1>
          ${data.firstName}<br />
          <span>${data.lastName}</span>
        </h1>

        <div class="hero-meta">
          age: ${data.age} &nbsp;|&nbsp; location: ${data.location}
        </div>

        <p class="hero-desc">${data.description}</p>

        <div class="hero-btns">
          <a href="#projects" class="btn-primary">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
              <polyline points="13 2 13 9 20 9"/>
            </svg>
            Loyihalarni ko'rish
          </a>
          <a href="#contact" class="btn-ghost">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,12 2,6"/>
            </svg>
            Bog'lanish
          </a>
        </div>
      </div>
    </div>
    <div class="divider"></div>
  `;
}
