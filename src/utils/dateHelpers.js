import { format, parseISO, isWithinInterval, startOfMonth, endOfMonth, subMonths } from 'date-fns';

/**
 * Format a date string or Date object for display
 * @param {string|Date} date
 * @returns {string} e.g. "Apr 20, 2026"
 */
export function formatDate(date) {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'MMM dd, yyyy');
}

/**
 * Format a date to short format
 * @param {string|Date} date
 * @returns {string} e.g. "Apr 20"
 */
export function formatDateShort(date) {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'MMM dd');
}

/**
 * Get month-year string
 * @param {string|Date} date
 * @returns {string} e.g. "Apr 2026"
 */
export function getMonthYear(date) {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'MMM yyyy');
}

/**
 * Get short month name
 * @param {string|Date} date
 * @returns {string} e.g. "Apr"
 */
export function getShortMonth(date) {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'MMM');
}

/**
 * Check if a date falls within a range
 * @param {string|Date} date
 * @param {string|Date|null} start
 * @param {string|Date|null} end
 * @returns {boolean}
 */
export function isWithinRange(date, start, end) {
  if (!start && !end) return true;
  const d = typeof date === 'string' ? parseISO(date) : date;
  const s = start ? (typeof start === 'string' ? parseISO(start) : start) : new Date(0);
  const e = end ? (typeof end === 'string' ? parseISO(end) : end) : new Date(2099, 11, 31);
  return isWithinInterval(d, { start: s, end: e });
}

/**
 * Group transactions by month and calculate totals
 * Returns last 6 months of data for charts
 * @param {Array} transactions
 * @returns {Array<{month: string, income: number, expenses: number}>}
 */
export function getMonthlyData(transactions) {
  const now = new Date();
  const months = [];

  for (let i = 5; i >= 0; i--) {
    const monthDate = subMonths(now, i);
    const monthStart = startOfMonth(monthDate);
    const monthEnd = endOfMonth(monthDate);
    const label = format(monthDate, 'MMM');

    let income = 0;
    let expenses = 0;

    transactions.forEach((t) => {
      const tDate = typeof t.date === 'string' ? parseISO(t.date) : t.date;
      if (isWithinInterval(tDate, { start: monthStart, end: monthEnd })) {
        if (t.type === 'income') {
          income += Number(t.amount);
        } else {
          expenses += Number(t.amount);
        }
      }
    });

    months.push({ month: label, income, expenses });
  }

  return months;
}

/**
 * Get today's date formatted as YYYY-MM-DD for input[type="date"]
 * @returns {string}
 */
export function getTodayISO() {
  return format(new Date(), 'yyyy-MM-dd');
}

/**
 * Sort transactions by date or amount
 * @param {Array} transactions
 * @param {'date-desc'|'date-asc'|'amount-desc'|'amount-asc'} sortBy
 * @returns {Array}
 */
export function sortTransactions(transactions, sortBy = 'date-desc') {
  const sorted = [...transactions];
  switch (sortBy) {
    case 'date-desc':
      return sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
    case 'date-asc':
      return sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
    case 'amount-desc':
      return sorted.sort((a, b) => Number(b.amount) - Number(a.amount));
    case 'amount-asc':
      return sorted.sort((a, b) => Number(a.amount) - Number(b.amount));
    default:
      return sorted;
  }
}
