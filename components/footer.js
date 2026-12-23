(function renderFooter() {
  const target = document.getElementById('app-footer');
  if (!target) return;

  const year = new Date().getFullYear();

  target.innerHTML = `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <img src="./assets/bakmi-gm-logo.png" alt="Bakmi GM" class="footer-logo" />
          <div>
            <div class="footer-title">Bakmi GM — Tech Team Directory</div>
            <div class="footer-sub">Sandbox Demo Selective GitHub CODEOWNERS</div>
          </div>
        </div>
        <div class="footer-info">
          <span>UI (<code>index.html</code>, <code>components/</code>): review <strong>@iansquad22</strong></span>
          <span class="footer-sep">•</span>
          <span>Database (<code>data/members.js</code>): wajib review <strong>@ronald-arie</strong></span>
          <span class="footer-sep">•</span>
          <span>&copy; ${year} Bakmi GM</span>
        </div>
      </div>
    </footer>
  `;
})();
