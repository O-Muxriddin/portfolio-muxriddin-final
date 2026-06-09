/* ========================================
   Footer.js — Pastki qism
   O'zgartirish: name va year
   ======================================== */

function renderFooter() {
  const root = document.getElementById('footer-root');

  const style = document.createElement('style');
  style.textContent = `
    footer {
      text-align: center;
      padding: 40px 32px;
      border-top: 1px solid var(--border);
      color: var(--muted);
      font-size: 0.8rem;
      font-family: var(--font-mono);
    }
  `;
  document.head.appendChild(style);

  // ✏️ O'zgartirish mumkin
  const name = 'Muxriddin Odilov';
  const year = new Date().getFullYear();

  root.innerHTML = `
    <footer>
      &copy; ${year} ${name} — Junior Frontend React Developer
    </footer>
  `;
}
