(function renderHeader() {
  const target = document.getElementById('app-header');
  if (!target) return;

  target.innerHTML = `
    <header class="hero">
      <div class="hero-inner">
        <div class="brand-lockup">
          <div class="logo-badge">
            <img src="./assets/bakmi-gm-logo.png" alt="Logo Bakmi GM" />
          </div>
          <div>
            <div class="eyebrow">Bakmi GM • Tech Team Directory</div>
            <h1 id="projectTitle">Bakmi GM — Directory Tim</h1>
            <p class="meta" id="projectMeta">Memuat data dari ./data/members.js...</p>
          </div>
        </div>

        <div class="hero-pill">
          <span>CODEOWNER Database:</span>
          <strong>@ronald-arie</strong>
        </div>
      </div>
    </header>
  `;
})();
