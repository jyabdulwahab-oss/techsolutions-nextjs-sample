'use client';

import { useState } from 'react';

const services = [
  ['Websites', 'Fast, modern marketing sites built with Next.js.'],
  ['Web apps', 'Dashboards and portals backed by Supabase.'],
  ['Cloud hosting', 'Preview and production deployments on Vercel.'],
];

export default function Home() {
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setStatus('Sending…');
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || 'Something went wrong.');
      setStatus(result.message);
      form.reset();
    } catch (error) {
      setStatus(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main style={{ color: '#0f172a', background: '#f8fafc', minHeight: '100vh' }}>
      <section style={{ maxWidth: 960, margin: '0 auto', padding: '72px 24px 40px' }}>
        <p style={{ color: '#2563eb', fontWeight: 700, letterSpacing: 1 }}>TECH SOLUTIONS · SAMPLE PREVIEW</p>
        <h1 style={{ fontSize: 52, lineHeight: 1.05, margin: '12px 0' }}>Simple websites, apps and cloud hosting.</h1>
        <p style={{ fontSize: 19, color: '#475569', maxWidth: 680 }}>
          A free-tier test project using Next.js, Supabase and Vercel. Try the contact form below —
          in preview mode it confirms receipt, and with Supabase keys configured it saves to the database.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16, marginTop: 36 }}>
          {services.map(([title, text]) => (
            <article key={title} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 20 }}>
              <h2 style={{ marginTop: 0 }}>{title}</h2>
              <p style={{ color: '#475569' }}>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section style={{ maxWidth: 640, margin: '0 auto', padding: '24px 24px 80px' }}>
        <h2>Contact us</h2>
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
          <label>Name<input name="name" required placeholder="Your name" style={input} /></label>
          <label>Email<input name="email" type="email" required placeholder="you@example.com" style={input} /></label>
          <label>Message<textarea name="message" required rows={5} placeholder="How can we help?" style={input} /></label>
          <button type="submit" disabled={busy} style={{ background: '#2563eb', color: '#fff', border: 0, borderRadius: 10, padding: '12px 18px', fontWeight: 700, cursor: 'pointer' }}>
            {busy ? 'Sending…' : 'Send message'}
          </button>
          {status ? <p role="status" style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', padding: 12, borderRadius: 10 }}>{status}</p> : null}
        </form>
      </section>
    </main>
  );
}

const input = { display: 'block', width: '100%', boxSizing: 'border-box', marginTop: 6, padding: '11px 12px', border: '1px solid #cbd5e1', borderRadius: 10, font: 'inherit', background: '#fff' };
