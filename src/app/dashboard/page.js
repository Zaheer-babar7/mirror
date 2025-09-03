
'use client';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [me, setMe] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await fetch('/api/auth/me', { credentials: 'include' });
      const data = await res.json();
      setMe(data.user);
    })();
  }, []);

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    window.location.href = '/login';
  }

  // if (!me) return <p>Loading...</p>;

  return (
    <iframe
      title="Work"
      src="/work"
      style={{ width: "100%", height: "100vh", border: "none" }}
    />
  );
}
