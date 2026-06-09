/* ========================================
   Header.js — Navigatsiya paneli
   O'zgartirish: nav linklari, logo matni
   ======================================== */

function renderHeader() {
  const root = document.getElementById('header-root');

  // --- STIL ---
  const style = document.createElement('style');
  style.textContent = `
    nav {
      position: fixed;
      top: 0;
      width: 100%;
      z-index: 100;
      background: rgba(10, 10, 15, 0.88);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid var(--border);
      padding: 18px 0;
    }
    .nav-inner {
      max-width: 1100px;
      margin: 0 auto;
      padding: 0 32px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    /* Logo matni — o'zgartirish mumkin */
    .nav-logo {
      font-family: var(--font-mono);
      font-size: 1rem;
      color: var(--accent2);
      letter-spacing: 0.02em;
    }
    .nav-links {
      display: flex;
      gap: 32px;
      list-style: none;
    }
    .nav-links a {
      color: var(--muted);
      font-size: 0.875rem;
      font-weight: 500;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      transition: color 0.2s;
    }
    .nav-links a:hover {
      color: var(--accent2);
    }
    @media (max-width: 700px) {
      .nav-links { display: none; }
    }
  `;
  document.head.appendChild(style);

  // --- HTML ---
  // ✏️ Logo va nav linklarni shu yerda o'zgartiring
  root.innerHTML = `
    <nav>
      <div class="nav-inner">
        <span class="nav-logo">MO_dev</span>
        <ul class="nav-links">
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Loyihalar</a></li>
          <li><a href="#education">Ta'lim</a></li>
          <li><a href="#contact">Bog'lanish</a></li>
        </ul>
      </div>
    </nav>
  `;
}
