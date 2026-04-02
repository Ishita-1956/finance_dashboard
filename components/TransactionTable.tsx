'use client';

import { Transaction } from '@/types';
import { formatCurrency, formatDate } from '@/utils/helpers';
import { getCategoryMeta } from '@/data/categories';
import { useAppContext } from '@/context/AppContext';
import styles from './TransactionTable.module.css';
import { useState } from 'react';
import TransactionModal from './TransactionModal';
import { HiOutlinePencilSquare, HiOutlineTrash } from 'react-icons/hi2';

interface TransactionTableProps {
  transactions: Transaction[];
  compact?: boolean;
}

export default function TransactionTable({ transactions, compact = false }: TransactionTableProps) {
  const { state, deleteTransaction } = useAppContext();
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);
  const isAdmin = state.role === 'admin';

  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📭</div>
        <h3>No transactions found</h3>
        <p>Try adjusting your filters or add a new transaction</p>
      </div>
    );
  }

  return (
    <>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Type</th>
              <th className={styles.amountCol}>Amount</th>
              {isAdmin && !compact && <th className={styles.actionsCol}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => {
              const cat = getCategoryMeta(tx.category);
              return (
                <tr key={tx.id} className={styles.row}>
                  <td className={styles.date}>{formatDate(tx.date)}</td>
                  <td className={styles.description}>{tx.description}</td>
                  <td>
                    <span className={styles.categoryBadge}>
                      <span>{cat.icon}</span>
                      <span>{tx.category}</span>
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${tx.type === 'income' ? 'badge-income' : 'badge-expense'}`}>
                      {tx.type === 'income' ? '↑ Income' : '↓ Expense'}
                    </span>
                  </td>
                  <td className={`${styles.amount} ${tx.type === 'income' ? styles.amountIncome : styles.amountExpense}`}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </td>
                  {isAdmin && !compact && (
                    <td className={styles.actions}>
                      <button
                        className={`btn btn-sm btn-secondary ${styles.actionBtn}`}
                        onClick={() => setEditingTx(tx)}
                        title="Edit"
                      >
                        <HiOutlinePencilSquare size={15} />
                      </button>
                      <button
                        className={`btn btn-sm btn-danger ${styles.actionBtn}`}
                        onClick={() => deleteTransaction(tx.id)}
                        title="Delete"
                      >
                        <HiOutlineTrash size={15} />
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {editingTx && (
        <TransactionModal
          transaction={editingTx}
          onClose={() => setEditingTx(null)}
        />
      )}
    </>
  );
}
