export type Role = 'viewer' | 'admin';
export type Theme = 'light' | 'dark';
export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  type: TransactionType;
}

export interface Category {
  name: string;
  color: string;
  icon: string;
}

export interface FilterState {
  search: string;
  category: string;
  type: 'all' | TransactionType;
  sortBy: 'date' | 'amount';
  sortOrder: 'asc' | 'desc';
}

export interface AppState {
  transactions: Transaction[];
  filters: FilterState;
  role: Role;
  theme: Theme;
}

export interface MonthlyData {
  month: string;
  income: number;
  expense: number;
  balance: number;
}

export interface CategorySpending {
  name: string;
  value: number;
  color: string;
  icon: string;
}
