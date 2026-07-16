// Features component — responsive grid (1 col mobile, 2 tablet, 3 desktop).
function renderFeatures() {
  const root = document.getElementById('features-root');

  const features = [
    { icon: '⚡', title: 'Instant Automation', text: 'Trigger workflows the moment data changes — no manual steps, no delays.' },
    { icon: '🔗', title: 'Connects Everything', text: 'Native integrations with the tools your team already uses every day.' },
    { icon: '📊', title: 'Live Insights', text: 'Real-time dashboards show exactly where time is being saved.' },
    { icon: '🔒', title: 'Enterprise Security', text: 'SOC 2 compliant with role-based access and full audit logs.' },
    { icon: '🧩', title: 'No-Code Builder', text: 'Drag-and-drop workflow builder — no engineering required.' },
    { icon: '🚀', title: 'Scales With You', text: 'From a 5-person team to 5,000 — Nexora grows with your workflows.' },
  ];

  root.innerHTML = `
    <section class="section container" id="features">
      <div class="section-header">
        <span class="eyebrow">Features</span>
        <h2>Everything you need to move faster</h2>
        <p>Built for teams who are tired of stitching tools together manually.</p>
      </div>

      <div class="features-grid">
        ${features.map(f => `
          <div class="feature-card">
            <div class="feature-icon">${f.icon}</div>
            <h3>${f.title}</h3>
            <p>${f.text}</p>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}
