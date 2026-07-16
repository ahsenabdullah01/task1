// Footer component — sitemap links + legal bottom bar.
function renderFooter() {
  const root = document.getElementById('footer-root');

  root.innerHTML = `
    <footer class="footer container">
      <div class="footer-grid">
        <div class="footer-col">
          <a href="#" class="logo"><span class="logo-mark">N</span>Nexora</a>
          <p>Automate the busywork so your team can focus on what actually moves the needle.</p>
        </div>
        <div class="footer-col">
          <h4>Product</h4>
          <ul>
            <li><a href="#features">Features</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#">Integrations</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Legal</h4>
          <ul>
            <li><a href="#">Privacy</a></li>
            <li><a href="#">Terms</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Nexora. All rights reserved.</span>
        <span>Built with plain HTML, CSS & JS.</span>
      </div>
    </footer>
  `;
}
