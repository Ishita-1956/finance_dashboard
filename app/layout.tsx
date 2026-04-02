import type { Metadata } from 'next';
import './globals.css';
import ClientLayout from './ClientLayout';

export const metadata: Metadata = {
  title: 'FinDash — Finance Dashboard',
  description: 'A modern, interactive finance dashboard to track and understand your financial activity.',
  keywords: 'finance, dashboard, budget, expenses, income, transactions',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
