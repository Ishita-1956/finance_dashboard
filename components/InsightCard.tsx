import { IconType } from 'react-icons';
import styles from './InsightCard.module.css';

interface InsightCardProps {
  Icon: IconType;
  title: string;
  value: string;
  subtitle?: string;
  color?: string;
}

export default function InsightCard({ Icon, title, value, subtitle, color }: InsightCardProps) {
  return (
    <div className={`${styles.card} animate-in`}>
      <div className={styles.iconWrap} style={color ? { background: `${color}15`, color } : {}}>
        <Icon size={22} />
      </div>
      <div className={styles.content}>
        <span className={styles.title}>{title}</span>
        <span className={styles.value} style={color ? { color } : {}}>{value}</span>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </div>
    </div>
  );
}
