export const metadata = {
  title: 'Tech Solutions — Sample',
  description: 'Sample Next.js, Supabase and Vercel landing page with a contact form test.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif' }}>{children}</body>
    </html>
  );
}
