export default function DashboardPage() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Dashboard</h1>
      <p>Placeholder dashboard for the MVP foundation.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginTop: 24 }}>
        <section style={{ background: 'white', borderRadius: 12, padding: 16 }}>
          <h3>Open work</h3>
          <p style={{ fontSize: 28, margin: 0 }}>6</p>
        </section>
        <section style={{ background: 'white', borderRadius: 12, padding: 16 }}>
          <h3>Overdue</h3>
          <p style={{ fontSize: 28, margin: 0 }}>2</p>
        </section>
        <section style={{ background: 'white', borderRadius: 12, padding: 16 }}>
          <h3>Critical incidents</h3>
          <p style={{ fontSize: 28, margin: 0 }}>1</p>
        </section>
      </div>
    </main>
  );
}
