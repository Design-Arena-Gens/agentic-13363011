import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Market Insight Dashboard',
  description: 'Professional trading dashboard powered by TradingView widgets.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
