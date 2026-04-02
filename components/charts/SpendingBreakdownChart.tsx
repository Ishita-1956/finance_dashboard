'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { CategorySpending } from '@/types';
import styles from './Charts.module.css';
import { formatCurrency } from '@/utils/helpers';
import { HiOutlineChartPie } from 'react-icons/hi2';

interface SpendingBreakdownChartProps {
  data: CategorySpending[];
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: CategorySpending }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || !payload[0]) return null;
  const data = payload[0].payload;
  return (
    <div className={styles.tooltip}>
      <p className={styles.tooltipLabel}>
        {data.icon} {data.name}
      </p>
      <p className={styles.tooltipValue} style={{ color: data.color }}>
        {formatCurrency(data.value)}
      </p>
    </div>
  );
}

export default function SpendingBreakdownChart({ data }: SpendingBreakdownChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className={`${styles.chartCard} animate-in`}>
      <div className={styles.chartHeader}>
        <h3 className={styles.chartTitle}>
          <span className={styles.chartIcon}><HiOutlineChartPie size={16} /></span>
          Spending Breakdown
        </h3>
        <span className={styles.chartSubtitle}>By category</span>
      </div>
      <div className={styles.chartBody}>
        {data.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon"><HiOutlineChartPie size={48} /></div>
            <h3>No spending data</h3>
            <p>Add expense transactions to see your breakdown</p>
          </div>
        ) : (
          <div className={styles.donutLayout}>
            <div className={styles.donutChart}>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className={styles.donutCenter}>
                <span className={styles.donutTotal}>{formatCurrency(total)}</span>
                <span className={styles.donutLabel}>Total Spent</span>
              </div>
            </div>
            <div className={styles.legend}>
              {data.slice(0, 6).map((cat, i) => (
                <div key={i} className={styles.legendItem}>
                  <div className={styles.legendDot} style={{ background: cat.color }} />
                  <span className={styles.legendName}>
                    {cat.icon} {cat.name}
                  </span>
                  <span className={styles.legendValue}>{formatCurrency(cat.value)}</span>
                  <span className={styles.legendPercent}>
                    {((cat.value / total) * 100).toFixed(0)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
