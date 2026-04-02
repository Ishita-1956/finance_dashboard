'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAppContext } from '@/context/AppContext';
import styles from './Sidebar.module.css';
import { useState } from 'react';
import {
  HiOutlineChartPie,
  HiOutlineCreditCard,
  HiOutlineLightBulb,
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlineEye,
  HiOutlineCog6Tooth,
} from 'react-icons/hi2';

const navItems = [
  { href: '/', label: 'Dashboard', icon: HiOutlineChartPie },
  { href: '/transactions', label: 'Transactions', icon: HiOutlineCreditCard },
  { href: '/insights', label: 'Insights', icon: HiOutlineLightBulb },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { state, setRole, toggleTheme } = useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile hamburger */}
      <button
        className={styles.hamburger}
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        <span className={`${styles.hamburgerLine} ${mobileOpen ? styles.open : ''}`} />
        <span className={`${styles.hamburgerLine} ${mobileOpen ? styles.open : ''}`} />
        <span className={`${styles.hamburgerLine} ${mobileOpen ? styles.open : ''}`} />
      </button>

      {/* Overlay for mobile */}
      {mobileOpen && (
        <div className={styles.overlay} onClick={() => setMobileOpen(false)} />
      )}

      <aside className={`${styles.sidebar} ${mobileOpen ? styles.sidebarOpen : ''}`}>
        {/* Logo */}
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
          <span className={styles.logoText}>FinDash</span>
        </div>

        {/* Navigation */}
        <nav className={styles.nav}>
          <span className={styles.navLabel}>MENU</span>
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navItem} ${pathname === item.href ? styles.active : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                <Icon className={styles.navIcon} size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom controls */}
        <div className={styles.controls}>
          {/* Role Switcher */}
          <div className={styles.controlGroup}>
            <span className={styles.controlLabel}>SWITCH ROLE</span>
            <div className={styles.roleSwitch}>
              <button
                className={`${styles.roleBtn} ${state.role === 'viewer' ? styles.roleBtnActive : ''}`}
                onClick={() => setRole('viewer')}
              >
                <HiOutlineEye size={14} />
                Viewer
              </button>
              <button
                className={`${styles.roleBtn} ${state.role === 'admin' ? styles.roleBtnActive : ''}`}
                onClick={() => setRole('admin')}
              >
                <HiOutlineCog6Tooth size={14} />
                Admin
              </button>
            </div>
            <span className={styles.roleHint}>
              {state.role === 'admin'
                ? 'Business data • Full access'
                : 'Personal data • View only'}
            </span>
          </div>

          {/* Theme Toggle */}
          <button className={styles.themeToggle} onClick={toggleTheme}>
            {state.theme === 'dark' ? <HiOutlineSun size={18} /> : <HiOutlineMoon size={18} />}
            <span>{state.theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
