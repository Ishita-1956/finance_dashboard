'use client';

import { useAppContext } from '@/context/AppContext';
import { categories } from '@/data/categories';
import styles from './TransactionFilters.module.css';

export default function TransactionFilters() {
  const { state, setFilters } = useAppContext();
  const { filters } = state;

  return (
    <div className={styles.filters}>
      {/* Search */}
      <div className={styles.searchWrap}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          type="text"
          className={`input ${styles.searchInput}`}
          placeholder="Search transactions..."
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
        />
        {filters.search && (
          <button
            className={styles.clearBtn}
            onClick={() => setFilters({ search: '' })}
          >
            ✕
          </button>
        )}
      </div>

      {/* Category filter */}
      <select
        className="select"
        value={filters.category}
        onChange={(e) => setFilters({ category: e.target.value })}
      >
        <option value="all">All Categories</option>
        {categories.map((cat) => (
          <option key={cat.name} value={cat.name}>
            {cat.icon} {cat.name}
          </option>
        ))}
      </select>

      {/* Type filter */}
      <div className={styles.typeFilter}>
        {(['all', 'income', 'expense'] as const).map((type) => (
          <button
            key={type}
            className={`${styles.typeBtn} ${filters.type === type ? styles.typeBtnActive : ''}`}
            onClick={() => setFilters({ type })}
          >
            {type === 'all' ? '📋 All' : type === 'income' ? '↑ Income' : '↓ Expense'}
          </button>
        ))}
      </div>

      {/* Sort */}
      <div className={styles.sortGroup}>
        <select
          className="select"
          value={filters.sortBy}
          onChange={(e) => setFilters({ sortBy: e.target.value as 'date' | 'amount' })}
        >
          <option value="date">Sort by Date</option>
          <option value="amount">Sort by Amount</option>
        </select>
        <button
          className={`${styles.sortOrderBtn} btn btn-secondary btn-sm`}
          onClick={() =>
            setFilters({ sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc' })
          }
        >
          {filters.sortOrder === 'asc' ? '↑ Asc' : '↓ Desc'}
        </button>
      </div>
    </div>
  );
}
