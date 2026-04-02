import styles from './SummaryCard.module.css';
import {
  HiOutlineBanknotes,
  HiOutlineArrowTrendingUp,
  HiOutlineArrowTrendingDown,
} from 'react-icons/hi2';

interface SummaryCardProps {
  title: string;
  value: string;
  icon: 'balance' | 'income' | 'expense';
  trend?: { value: number; label: string };
  variant: 'balance' | 'income' | 'expense';
}

const iconMap = {
  balance: HiOutlineBanknotes,
  income: HiOutlineArrowTrendingUp,
  expense: HiOutlineArrowTrendingDown,
};

export default function SummaryCard({ title, value, icon, trend, variant }: SummaryCardProps) {
  const Icon = iconMap[icon];

  return (
    <div className={`${styles.card} ${styles[variant]} animate-in`}>
      <div className={styles.header}>
        <div className={styles.iconWrap}>
          <Icon size={22} className={styles.icon} />
        </div>
        <span className={styles.title}>{title}</span>
      </div>
      <div className={styles.value}>{value}</div>
      {trend && (
        <div className={`${styles.trend} ${trend.value >= 0 ? styles.trendUp : styles.trendDown}`}>
          <span>{trend.value >= 0 ? '↑' : '↓'}</span>
          <span>{Math.abs(trend.value).toFixed(1)}%</span>
          <span className={styles.trendLabel}>{trend.label}</span>
        </div>
      )}
      <div className={styles.glow} />
    </div>
  );
}
