// Logos component — social proof strip. Data-driven for easy editing.
function renderLogos() {
  const root = document.getElementById('logos-root');
  const companies = ['Vertex', 'Northwind', 'Halcyon', 'Fluxora', 'Basecamp Co.', 'Orbital'];

  root.innerHTML = `
    <section class="logos container">
      <p>Trusted by teams at</p>
      <div class="logos-grid">
        ${companies.map(name => `<span>${name}</span>`).join('')}
      </div>
    </section>
  `;
}
