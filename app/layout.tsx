import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MP Sentinel — Защита маржи, Авто-РНП и Аналитика WB / Ozon',
  description: 'Интеллектуальный терминал управления ценами и воронкой продаж',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="dark">
      <body className="min-h-screen antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
        {children}
      </body>
    </html>
  );
}
