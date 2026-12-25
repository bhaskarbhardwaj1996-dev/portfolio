import Link from 'next/link';

export default function HomePage() {
  return (
    <main style={{ padding: 32, maxWidth: 960, margin: '0 auto' }}>
      <h1>Property Ops Platform</h1>
      <p>Foundation shell for authentication, tenant-aware navigation, and operational dashboards.</p>
      <div style={{ display: 'flex', gap: 16, marginTop: 24 }}>
        <Link href="/login" style={{ padding: '10px 16px', background: '#0f172a', color: 'white', borderRadius: 8 }}>
          Go to login
        </Link>
        <Link href="/dashboard" style={{ padding: '10px 16px', background: '#2563eb', color: 'white', borderRadius: 8 }}>
          Open dashboard
        </Link>
      </div>
    </main>
  );
}
