'use client';

import { useAppContext } from '@/context/AppContext';
import SummaryCard from '@/components/SummaryCard';
import BalanceTrendChart from '@/components/charts/BalanceTrendChart';
import SpendingBreakdownChart from '@/components/charts/SpendingBreakdownChart';
import TransactionTable from '@/components/TransactionTable';
import {
  formatCurrency,
  getBalance,
  getTotalIncome,
  getTotalExpenses,
  getMonthlyData,
  getCategorySpending,
} from '@/utils/helpers';
import Link from 'next/link';
import { HiOutlineArrowRight, HiOutlineClipboardDocumentList } from 'react-icons/hi2';

export default function DashboardPage() {
  const { state } = useAppContext();
  const { transactions, role } = state;

  const balance = getBalance(transactions);
  const totalIncome = getTotalIncome(transactions);
  const totalExpenses = getTotalExpenses(transactions);
  const monthlyData = getMonthlyData(transactions);
  const categorySpending = getCategorySpending(transactions);

  // Calculate trend (compare last 2 months)
  const incomeTrend =
    monthlyData.length >= 2
      ? ((monthlyData[monthlyData.length - 1].income - monthlyData[monthlyData.length - 2].income) /
          monthlyData[monthlyData.length - 2].income) *
        100
      : 0;

  const expenseTrend =
    monthlyData.length >= 2
      ? ((monthlyData[monthlyData.length - 1].expense - monthlyData[monthlyData.length - 2].expense) /
          monthlyData[monthlyData.length - 2].expense) *
        100
      : 0;

  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <>
      <div className="page-header">
        <h1>
          Dashboard
          <span className={`role-badge ${role === 'admin' ? 'role-badge-admin' : 'role-badge-viewer'}`}>
            {role === 'admin' ? '⚙️ Admin' : '👁️ Viewer'}
          </span>
        </h1>
        <p>
          {role === 'admin'
            ? 'Business financial overview — manage and track corporate finances.'
            : 'Personal financial summary — view your spending and income.'}
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid-3" style={{ marginBottom: '24px' }}>
        <SummaryCard
          title="Total Balance"
          value={formatCurrency(balance)}
          icon="balance"
          trend={{ value: ((totalIncome - totalExpenses) / totalIncome) * 100, label: 'savings rate' }}
          variant="balance"
        />
        <SummaryCard
          title="Total Income"
          value={formatCurrency(totalIncome)}
          icon="income"
          trend={{ value: incomeTrend, label: 'vs last month' }}
          variant="income"
        />
        <SummaryCard
          title="Total Expenses"
          value={formatCurrency(totalExpenses)}
          icon="expense"
          trend={{ value: expenseTrend, label: 'vs last month' }}
          variant="expense"
        />
      </div>

      {/* Charts */}
      <div className="grid-2" style={{ marginBottom: '24px' }}>
        <BalanceTrendChart data={monthlyData} />
        <SpendingBreakdownChart data={categorySpending} />
      </div>

      {/* Recent Transactions */}
      <div className="card animate-in" style={{ animationDelay: '0.3s' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-icon"><HiOutlineClipboardDocumentList size={16} /></span>
            Recent Transactions
          </div>
          <Link href="/transactions" className="btn btn-secondary btn-sm">
            View All <HiOutlineArrowRight size={14} />
          </Link>
        </div>
        <TransactionTable transactions={recentTransactions} compact />
      </div>
    </>
  );
}
