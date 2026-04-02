import { Category } from '@/types';

export const categories: Category[] = [
  { name: 'Salary', color: '#10b981', icon: '💰' },
  { name: 'Freelance', color: '#3b82f6', icon: '💻' },
  { name: 'Investment', color: '#8b5cf6', icon: '📈' },
  { name: 'Food', color: '#f59e0b', icon: '🍔' },
  { name: 'Transport', color: '#ef4444', icon: '🚗' },
  { name: 'Shopping', color: '#ec4899', icon: '🛍️' },
  { name: 'Utilities', color: '#6366f1', icon: '⚡' },
  { name: 'Entertainment', color: '#14b8a6', icon: '🎬' },
  { name: 'Healthcare', color: '#f43f5e', icon: '🏥' },
  { name: 'Education', color: '#0ea5e9', icon: '📚' },
];

export const getCategoryMeta = (name: string): Category => {
  return categories.find(c => c.name === name) || { name, color: '#94a3b8', icon: '📦' };
};
