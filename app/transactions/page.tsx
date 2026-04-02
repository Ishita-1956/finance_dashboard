'use client';

import { useMemo, useState } from 'react';
import { useAppContext } from '@/context/AppContext';
import TransactionFilters from '@/components/TransactionFilters';
import TransactionTable from '@/components/TransactionTable';
import TransactionModal from '@/components/TransactionModal';
import ExportButton from '@/components/ExportButton';
import { HiOutlinePlusCircle } from 'react-icons/hi2';

export default function TransactionsPage() {
  const { state } = useAppContext();
  const { transactions, filters, role } = state;
  const [showModal, setShowModal] = useState(false);
  const isAdmin = role === 'admin';

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // Search filter
    if (filters.search) {
      const search = filters.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(search) ||
          t.category.toLowerCase().includes(search)
      );
    }

    // Category filter
    if (filters.category !== 'all') {
      result = result.filter((t) => t.category === filters.category);
    }

    // Type filter
    if (filters.type !== 'all') {
      result = result.filter((t) => t.type === filters.type);
    }

    // Sort
    result.sort((a, b) => {
      let cmp = 0;
      if (filters.sortBy === 'date') {
        cmp = new Date(a.date).getTime() - new Date(b.date).getTime();
      } else {
        cmp = a.amount - b.amount;
      }
      return filters.sortOrder === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [transactions, filters]);

  return (
    <>
      <div className="page-header">
        <h1>
          Transactions
          <span className={`role-badge ${role === 'admin' ? 'role-badge-admin' : 'role-badge-viewer'}`}>
            {role === 'admin' ? '⚙️ Admin' : '👁️ Viewer'}
          </span>
        </h1>
        <p>
          {isAdmin
            ? `Managing ${filteredTransactions.length} of ${transactions.length} business transactions`
            : `Viewing ${filteredTransactions.length} of ${transactions.length} personal transactions`}
        </p>
      </div>

      {/* Actions bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1 }}>
          <TransactionFilters />
        </div>
        <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
          <ExportButton transactions={filteredTransactions} />
          {isAdmin && (
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              <HiOutlinePlusCircle size={18} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ marginTop: '16px' }}>
        <TransactionTable transactions={filteredTransactions} />
      </div>

      {/* Add Modal */}
      {showModal && <TransactionModal onClose={() => setShowModal(false)} />}
    </>
  );
}
