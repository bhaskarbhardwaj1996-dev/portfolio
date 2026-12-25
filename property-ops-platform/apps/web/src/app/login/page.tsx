export default function LoginPage() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#f8fafc' }}>
      <div style={{ width: 420, padding: 24, borderRadius: 16, background: 'white', boxShadow: '0 8px 30px rgba(15,23,42,0.08)' }}>
        <h2 style={{ marginTop: 0 }}>Sign in</h2>
        <p style={{ color: '#475569' }}>Authentication foundation shell for the MVP.</p>
        <div style={{ display: 'grid', gap: 12 }}>
          <input placeholder="Email" style={{ padding: 10, borderRadius: 8, border: '1px solid #cbd5e1' }} />
          <input placeholder="Password" type="password" style={{ padding: 10, borderRadius: 8, border: '1px solid #cbd5e1' }} />
          <button style={{ padding: 10, borderRadius: 8, border: 0, background: '#0f172a', color: 'white' }}>Continue</button>
        </div>
      </div>
    </main>
  );
}
