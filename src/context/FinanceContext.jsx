import { createContext, useContext, useReducer, useEffect } from 'react';

const FinanceContext = createContext(null);

/* ── Categories ────────────────────────── */
export const CATEGORIES = [
  { value: 'food', label: 'Food & Dining', icon: '🍔', color: '#f59e0b' },
  { value: 'transport', label: 'Transport', icon: '🚗', color: '#06b6d4' },
  { value: 'shopping', label: 'Shopping', icon: '🛍️', color: '#8b5cf6' },
  { value: 'bills', label: 'Bills & Utilities', icon: '💡', color: '#f43f5e' },
  { value: 'entertainment', label: 'Entertainment', icon: '🎬', color: '#ec4899' },
  { value: 'health', label: 'Health', icon: '🏥', color: '#10b981' },
  { value: 'education', label: 'Education', icon: '📚', color: '#3b82f6' },
  { value: 'salary', label: 'Salary', icon: '💰', color: '#10b981' },
  { value: 'freelance', label: 'Freelance', icon: '💻', color: '#06b6d4' },
  { value: 'investment', label: 'Investment', icon: '📈', color: '#8b5cf6' },
  { value: 'gift', label: 'Gift', icon: '🎁', color: '#ec4899' },
  { value: 'other', label: 'Other', icon: '📌', color: '#64748b' },
];

export const EXPENSE_CATEGORIES = CATEGORIES.filter((c) =>
  ['food', 'transport', 'shopping', 'bills', 'entertainment', 'health', 'education', 'other'].includes(c.value)
);

export const INCOME_CATEGORIES = CATEGORIES.filter((c) =>
  ['salary', 'freelance', 'investment', 'gift', 'other'].includes(c.value)
);

export function getCategoryInfo(value) {
  return CATEGORIES.find((c) => c.value === value) || CATEGORIES[CATEGORIES.length - 1];
}

/* ── Seed Data ─────────────────────────── */
function generateSeedData() {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();

  return [
    { id: 'seed-1', title: 'Monthly Salary', amount: 75000, type: 'income', category: 'salary', date: `${y}-${String(m + 1).padStart(2, '0')}-01`, notes: 'April salary credited' },
    { id: 'seed-2', title: 'Freelance Project', amount: 15000, type: 'income', category: 'freelance', date: `${y}-${String(m + 1).padStart(2, '0')}-05`, notes: 'Logo design project' },
    { id: 'seed-3', title: 'Grocery Shopping', amount: 3200, type: 'expense', category: 'food', date: `${y}-${String(m + 1).padStart(2, '0')}-03`, notes: 'Weekly groceries from BigBasket' },
    { id: 'seed-4', title: 'Electricity Bill', amount: 2100, type: 'expense', category: 'bills', date: `${y}-${String(m + 1).padStart(2, '0')}-07`, notes: 'March electricity bill' },
    { id: 'seed-5', title: 'Uber Rides', amount: 850, type: 'expense', category: 'transport', date: `${y}-${String(m + 1).padStart(2, '0')}-10`, notes: 'Weekly commute rides' },
    { id: 'seed-6', title: 'Netflix Subscription', amount: 649, type: 'expense', category: 'entertainment', date: `${y}-${String(m + 1).padStart(2, '0')}-01`, notes: 'Monthly subscription' },
    { id: 'seed-7', title: 'New Shoes', amount: 4500, type: 'expense', category: 'shopping', date: `${y}-${String(m + 1).padStart(2, '0')}-12`, notes: 'Running shoes from Nike' },
    { id: 'seed-8', title: 'Doctor Visit', amount: 1500, type: 'expense', category: 'health', date: `${y}-${String(m + 1).padStart(2, '0')}-08`, notes: 'General checkup' },
    { id: 'seed-9', title: 'Online Course', amount: 2999, type: 'expense', category: 'education', date: `${y}-${String(m + 1).padStart(2, '0')}-06`, notes: 'React advanced course on Udemy' },
    { id: 'seed-10', title: 'Mutual Fund Returns', amount: 5000, type: 'income', category: 'investment', date: `${y}-${String(m + 1).padStart(2, '0')}-15`, notes: 'Monthly SIP returns' },
    // Previous month data for charts
    { id: 'seed-11', title: 'March Salary', amount: 75000, type: 'income', category: 'salary', date: `${y}-${String(m).padStart(2, '0')}-01`, notes: 'March salary' },
    { id: 'seed-12', title: 'Rent Payment', amount: 18000, type: 'expense', category: 'bills', date: `${y}-${String(m).padStart(2, '0')}-05`, notes: 'Monthly rent' },
    { id: 'seed-13', title: 'Restaurant Dinner', amount: 2800, type: 'expense', category: 'food', date: `${y}-${String(m).padStart(2, '0')}-14`, notes: 'Birthday dinner' },
    { id: 'seed-14', title: 'Movie Tickets', amount: 600, type: 'expense', category: 'entertainment', date: `${y}-${String(m).padStart(2, '0')}-20`, notes: 'Weekend movie' },
    { id: 'seed-15', title: 'Amazon Shopping', amount: 3500, type: 'expense', category: 'shopping', date: `${y}-${String(m).padStart(2, '0')}-18`, notes: 'Headphones' },
  ];
}

/* ── Reducer ───────────────────────────── */
const STORAGE_KEY_TRANSACTIONS = 'financeflow_transactions';
const STORAGE_KEY_BUDGET = 'financeflow_budget';

function loadFromStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

const initialState = {
  transactions: loadFromStorage(STORAGE_KEY_TRANSACTIONS, null),
  budget: loadFromStorage(STORAGE_KEY_BUDGET, 50000),
};

// Seed on first visit
if (initialState.transactions === null) {
  initialState.transactions = generateSeedData();
}

function financeReducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };
    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    case 'SET_BUDGET':
      return {
        ...state,
        budget: action.payload,
      };
    default:
      return state;
  }
}

/* ── Provider ──────────────────────────── */
export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(financeReducer, initialState);

  // Persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_TRANSACTIONS, JSON.stringify(state.transactions));
  }, [state.transactions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_BUDGET, JSON.stringify(state.budget));
  }, [state.budget]);

  // Computed values
  const totalIncome = state.transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpenses = state.transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = totalIncome - totalExpenses;

  // Current month expenses for budget tracking
  const now = new Date();
  const currentMonthExpenses = state.transactions
    .filter((t) => {
      if (t.type !== 'expense') return false;
      const d = new Date(t.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((sum, t) => sum + Number(t.amount), 0);

  // Actions
  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: `txn-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    };
    dispatch({ type: 'ADD_TRANSACTION', payload: newTransaction });
    return newTransaction;
  };

  const editTransaction = (transaction) => {
    dispatch({ type: 'EDIT_TRANSACTION', payload: transaction });
  };

  const deleteTransaction = (id) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  };

  const setBudget = (amount) => {
    dispatch({ type: 'SET_BUDGET', payload: Number(amount) });
  };

  const value = {
    transactions: state.transactions,
    budget: state.budget,
    totalIncome,
    totalExpenses,
    balance,
    currentMonthExpenses,
    addTransaction,
    editTransaction,
    deleteTransaction,
    setBudget,
  };

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

/* ── Hook ──────────────────────────────── */
export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
}

export default FinanceContext;
