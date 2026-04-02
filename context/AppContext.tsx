'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Transaction, FilterState, Role, Theme } from '@/types';
import { adminTransactions, viewerTransactions } from '@/data/transactions';

interface AppState {
  transactions: Transaction[];
  filters: FilterState;
  role: Role;
  theme: Theme;
}

type Action =
  | { type: 'SET_TRANSACTIONS'; payload: Transaction[] }
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'EDIT_TRANSACTION'; payload: Transaction }
  | { type: 'DELETE_TRANSACTION'; payload: string }
  | { type: 'SET_FILTERS'; payload: Partial<FilterState> }
  | { type: 'SET_ROLE'; payload: Role }
  | { type: 'TOGGLE_THEME' }
  | { type: 'LOAD_STATE'; payload: Partial<AppState> };

const defaultFilters: FilterState = {
  search: '',
  category: 'all',
  type: 'all',
  sortBy: 'date',
  sortOrder: 'desc',
};

const initialState: AppState = {
  transactions: adminTransactions,
  filters: defaultFilters,
  role: 'admin',
  theme: 'dark',
};

function getTransactionsForRole(role: Role): Transaction[] {
  return role === 'admin' ? adminTransactions : viewerTransactions;
}

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_TRANSACTIONS':
      return { ...state, transactions: action.payload };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      };
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'SET_ROLE':
      return {
        ...state,
        role: action.payload,
        transactions: getTransactionsForRole(action.payload),
        filters: defaultFilters,
      };
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    case 'LOAD_STATE':
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  editTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  setRole: (role: Role) => void;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load theme from localStorage on mount
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('finance-dashboard-theme');
      const savedRole = localStorage.getItem('finance-dashboard-role');
      if (savedTheme) {
        dispatch({ type: 'LOAD_STATE', payload: { theme: savedTheme as Theme } });
      }
      if (savedRole) {
        dispatch({ type: 'SET_ROLE', payload: savedRole as Role });
      }
    } catch {
      // ignore parse errors
    }
  }, []);

  // Save preferences to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('finance-dashboard-theme', state.theme);
      localStorage.setItem('finance-dashboard-role', state.role);
    } catch {
      // ignore storage errors
    }
  }, [state.theme, state.role]);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    dispatch({ type: 'ADD_TRANSACTION', payload: newTransaction });
  };

  const editTransaction = (transaction: Transaction) => {
    dispatch({ type: 'EDIT_TRANSACTION', payload: transaction });
  };

  const deleteTransaction = (id: string) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  };

  const setFilters = (filters: Partial<FilterState>) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const setRole = (role: Role) => {
    dispatch({ type: 'SET_ROLE', payload: role });
  };

  const toggleTheme = () => {
    dispatch({ type: 'TOGGLE_THEME' });
  };

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        addTransaction,
        editTransaction,
        deleteTransaction,
        setFilters,
        setRole,
        toggleTheme,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
