'use client';

import { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useAppContext } from '@/context/AppContext';
import InsightCard from '@/components/InsightCard';
import TransactionTable from '@/components/TransactionTable';
import {
  formatCurrency,
  getMonthlyData,
  getCategorySpending,
  getTotalIncome,
  getTotalExpenses,
} from '@/utils/helpers';
import {
  HiOutlineTrophy,
  HiOutlineBanknotes,
  HiOutlineCalendarDays,
  HiOutlineChartBar,
  HiOutlineReceiptPercent,
  HiOutlineArrowTrendingDown,
  HiOutlineArrowTrendingUp,
  HiOutlineArrowUp,
} from 'react-icons/hi2';

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; dataKey: string; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload) return null;
  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-sm)',
        padding: '10px 14px',
        boxShadow: 'var(--shadow-md)',
      }}
    >
      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4, fontWeight: 500 }}>
        {label}
      </p>
      {payload.map((entry, i) => (
        <p key={i} style={{ fontSize: '0.85rem', fontWeight: 600, color: entry.color }}>
          {entry.dataKey === 'income' ? 'Income' : 'Expenses'}: {formatCurrency(entry.value)}
        </p>
      ))}
    </div>
  );
}

export default function InsightsPage() {
  const { state } = useAppContext();
  const { transactions, role } = state;

  const insights = useMemo(() => {
    const monthlyData = getMonthlyData(transactions);
    const categorySpending = getCategorySpending(transactions);
    const totalIncome = getTotalIncome(transactions);
    const totalExpenses = getTotalExpenses(transactions);

    // Highest spending category
    const highestCategory = categorySpending[0] || null;

    // Average daily spending
    const dates = transactions.filter(t => t.type === 'expense').map(t => t.date);
    const uniqueDays = new Set(dates).size || 1;
    const avgDailySpending = totalExpenses / uniqueDays;

    // Savings rate
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

    // Largest transactions
    const largestExpense = [...transactions]
      .filter(t => t.type === 'expense')
      .sort((a, b) => b.amount - a.amount)[0] || null;

    const largestIncome = [...transactions]
      .filter(t => t.type === 'income')
      .sort((a, b) => b.amount - a.amount)[0] || null;

    // Top 5 largest transactions
    const top5 = [...transactions]
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);

    // Month over month change
    const lastMonth = monthlyData[monthlyData.length - 1];
    const prevMonth = monthlyData[monthlyData.length - 2];
    const expenseChange = lastMonth && prevMonth
      ? ((lastMonth.expense - prevMonth.expense) / prevMonth.expense) * 100
      : 0;

    // Total transactions count
    const txCount = transactions.length;
    const incomeCount = transactions.filter(t => t.type === 'income').length;
    const expenseCount = transactions.filter(t => t.type === 'expense').length;

    return {
      monthlyData,
      categorySpending,
      totalIncome,
      totalExpenses,
      highestCategory,
      avgDailySpending,
      savingsRate,
      largestExpense,
      largestIncome,
      top5,
      expenseChange,
      txCount,
      incomeCount,
      expenseCount,
    };
  }, [transactions]);

  return (
    <>
      <div className="page-header">
        <h1>
          Insights
          <span className={`role-badge ${role === 'admin' ? 'role-badge-admin' : 'role-badge-viewer'}`}>
            {role === 'admin' ? '⚙️ Admin' : '👁️ Viewer'}
          </span>
        </h1>
        <p>
          {role === 'admin'
            ? 'Analyze business financial patterns and performance metrics.'
            : 'Understand your personal spending habits and savings.'}
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid-3" style={{ marginBottom: '24px' }}>
        <InsightCard
          Icon={HiOutlineTrophy}
          title="Highest Spending Category"
          value={insights.highestCategory ? `${insights.highestCategory.icon} ${insights.highestCategory.name}` : 'N/A'}
          subtitle={insights.highestCategory ? formatCurrency(insights.highestCategory.value) : undefined}
          color={insights.highestCategory?.color}
        />
        <InsightCard
          Icon={HiOutlineBanknotes}
          title="Savings Rate"
          value={`${insights.savingsRate.toFixed(1)}%`}
          subtitle={`${formatCurrency(insights.totalIncome - insights.totalExpenses)} saved`}
          color="#10b981"
        />
        <InsightCard
          Icon={HiOutlineCalendarDays}
          title="Avg Daily Spending"
          value={formatCurrency(insights.avgDailySpending)}
          subtitle={`Across ${insights.expenseCount} expenses`}
          color="#f59e0b"
        />
      </div>

      <div className="grid-2" style={{ marginBottom: '24px' }}>
        <InsightCard
          Icon={HiOutlineChartBar}
          title="Monthly Expense Trend"
          value={`${insights.expenseChange >= 0 ? '↑' : '↓'} ${Math.abs(insights.expenseChange).toFixed(1)}%`}
          subtitle="vs previous month"
          color={insights.expenseChange >= 0 ? '#ef4444' : '#10b981'}
        />
        <InsightCard
          Icon={HiOutlineReceiptPercent}
          title="Total Transactions"
          value={insights.txCount.toString()}
          subtitle={`${insights.incomeCount} income · ${insights.expenseCount} expense`}
          color="#6366f1"
        />
      </div>

      <div className="grid-2" style={{ marginBottom: '24px' }}>
        <InsightCard
          Icon={HiOutlineArrowTrendingDown}
          title="Largest Expense"
          value={insights.largestExpense ? formatCurrency(insights.largestExpense.amount) : 'N/A'}
          subtitle={insights.largestExpense?.description}
          color="#ef4444"
        />
        <InsightCard
          Icon={HiOutlineArrowTrendingUp}
          title="Largest Income"
          value={insights.largestIncome ? formatCurrency(insights.largestIncome.amount) : 'N/A'}
          subtitle={insights.largestIncome?.description}
          color="#10b981"
        />
      </div>

      {/* Monthly Comparison Bar Chart */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="section-header">
          <span className="section-icon"><HiOutlineChartBar size={16} /></span>
          Monthly Income vs Expenses
        </div>
        {insights.monthlyData.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <HiOutlineChartBar size={48} />
            </div>
            <h3>No data available</h3>
            <p>Add transactions to see monthly comparison</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={insights.monthlyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }}
                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}
              />
              <Bar dataKey="income" name="Income" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" name="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Top 5 Transactions */}
      <div className="card">
        <div className="section-header">
          <span className="section-icon"><HiOutlineArrowUp size={16} /></span>
          Top 5 Largest Transactions
        </div>
        <TransactionTable transactions={insights.top5} compact />
      </div>
    </>
  );
}
