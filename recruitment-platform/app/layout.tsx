import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Makkah Ali Jobs Platform',
  description: 'Dynamic recruitment platform for Makkah Ali with admin dashboard, job management, and SEO optimized job pages.',
  openGraph: {
    title: 'Makkah Ali Recruitment Platform',
    description: 'Professional jobs management system for recruitment agency hiring abroad.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
