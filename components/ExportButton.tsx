'use client';

import { Transaction } from '@/types';
import { exportToCSV } from '@/utils/helpers';
import { HiOutlineArrowDownTray } from 'react-icons/hi2';

interface ExportButtonProps {
  transactions: Transaction[];
}

export default function ExportButton({ transactions }: ExportButtonProps) {
  return (
    <button
      className="btn btn-secondary"
      onClick={() => exportToCSV(transactions)}
      disabled={transactions.length === 0}
    >
      <HiOutlineArrowDownTray size={16} /> Export CSV
    </button>
  );
}
