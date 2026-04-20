import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { isWithinRange, sortTransactions } from '../utils/dateHelpers';

/**
 * Hook for filtering, searching, and sorting transactions
 * @param {Object} options
 * @param {string} options.searchQuery - Search by title or notes
 * @param {string} options.categoryFilter - Filter by category value
 * @param {string} options.typeFilter - 'income' | 'expense' | ''
 * @param {string} options.dateFrom - Start date (YYYY-MM-DD)
 * @param {string} options.dateTo - End date (YYYY-MM-DD)
 * @param {string} options.sortBy - 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'
 * @returns {Object}
 */
export function useTransactions({
  searchQuery = '',
  categoryFilter = '',
  typeFilter = '',
  dateFrom = '',
  dateTo = '',
  sortBy = 'date-desc',
} = {}) {
  const { transactions, addTransaction, editTransaction, deleteTransaction } = useFinance();

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          (t.notes && t.notes.toLowerCase().includes(query))
      );
    }

    // Category filter
    if (categoryFilter) {
      result = result.filter((t) => t.category === categoryFilter);
    }

    // Type filter
    if (typeFilter) {
      result = result.filter((t) => t.type === typeFilter);
    }

    // Date range filter
    if (dateFrom || dateTo) {
      result = result.filter((t) => isWithinRange(t.date, dateFrom, dateTo));
    }

    // Sort
    result = sortTransactions(result, sortBy);

    return result;
  }, [transactions, searchQuery, categoryFilter, typeFilter, dateFrom, dateTo, sortBy]);

  return {
    transactions: filteredTransactions,
    allTransactions: transactions,
    addTransaction,
    editTransaction,
    deleteTransaction,
    count: filteredTransactions.length,
    totalCount: transactions.length,
  };
}

export default useTransactions;
