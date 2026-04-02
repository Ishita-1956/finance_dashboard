import { Transaction, MonthlyData, CategorySpending } from '@/types';
import { getCategoryMeta } from '@/data/categories';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getMonthlyData(transactions: Transaction[]): MonthlyData[] {
  const monthlyMap: Record<string, { income: number; expense: number }> = {};

  transactions.forEach(t => {
    const date = new Date(t.date);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    if (!monthlyMap[key]) {
      monthlyMap[key] = { income: 0, expense: 0 };
    }
    if (t.type === 'income') {
      monthlyMap[key].income += t.amount;
    } else {
      monthlyMap[key].expense += t.amount;
    }
  });

  const sortedKeys = Object.keys(monthlyMap).sort();
  let runningBalance = 0;

  return sortedKeys.map(key => {
    const data = monthlyMap[key];
    runningBalance += data.income - data.expense;
    const date = new Date(key + '-01');
    return {
      month: date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
      income: Math.round(data.income * 100) / 100,
      expense: Math.round(data.expense * 100) / 100,
      balance: Math.round(runningBalance * 100) / 100,
    };
  });
}

export function getCategorySpending(transactions: Transaction[]): CategorySpending[] {
  const expenseMap: Record<string, number> = {};

  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      expenseMap[t.category] = (expenseMap[t.category] || 0) + t.amount;
    });

  return Object.entries(expenseMap)
    .map(([name, value]) => {
      const meta = getCategoryMeta(name);
      return {
        name,
        value: Math.round(value * 100) / 100,
        color: meta.color,
        icon: meta.icon,
      };
    })
    .sort((a, b) => b.value - a.value);
}

export function getTotalIncome(transactions: Transaction[]): number {
  return transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getTotalExpenses(transactions: Transaction[]): number {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getBalance(transactions: Transaction[]): number {
  return getTotalIncome(transactions) - getTotalExpenses(transactions);
}

export function exportToCSV(transactions: Transaction[]): void {
  const headers = ['Date', 'Description', 'Amount', 'Category', 'Type'];
  const rows = transactions.map(t => [
    t.date,
    `"${t.description}"`,
    t.amount.toString(),
    t.category,
    t.type,
  ]);

  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
