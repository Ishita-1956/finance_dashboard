'use client';

import { AppProvider } from '@/context/AppContext';
import Sidebar from '@/components/Sidebar';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <div className="app-layout">
        {/* Animated background orbs */}
        <div className="bg-animation">
          <div className="bg-orb bg-orb-1" />
          <div className="bg-orb bg-orb-2" />
          <div className="bg-orb bg-orb-3" />
        </div>
        <Sidebar />
        <main className="main-content">{children}</main>
      </div>
    </AppProvider>
  );
}
