export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#f8fafc' }}>
      <aside style={{ width: 260, background: '#0f172a', color: 'white', padding: 20 }}>
        <h3 style={{ marginTop: 0 }}>Property Ops</h3>
        <nav style={{ display: 'grid', gap: 8 }}>
          <a href="/dashboard">Dashboard</a>
          <a href="/login">Login</a>
        </nav>
      </aside>
      <main style={{ flex: 1 }}>{children}</main>
    </div>
  );
}
