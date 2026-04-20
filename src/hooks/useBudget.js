import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';

/**
 * Hook for budget tracking and threshold monitoring
 * @returns {Object}
 */
export function useBudget() {
  const { budget, setBudget, currentMonthExpenses, totalExpenses } = useFinance();

  const budgetData = useMemo(() => {
    const percentUsed = budget > 0 ? Math.min((currentMonthExpenses / budget) * 100, 100) : 0;
    const remaining = budget - currentMonthExpenses;
    const isOverBudget = currentMonthExpenses > budget;
    const isNearBudget = percentUsed >= 80 && !isOverBudget;
    const overAmount = isOverBudget ? currentMonthExpenses - budget : 0;

    let status = 'safe';
    if (isOverBudget) status = 'over';
    else if (isNearBudget) status = 'warning';

    return {
      budget,
      setBudget,
      currentMonthExpenses,
      totalExpenses,
      percentUsed,
      remaining,
      isOverBudget,
      isNearBudget,
      overAmount,
      status,
    };
  }, [budget, setBudget, currentMonthExpenses, totalExpenses]);

  return budgetData;
}

export default useBudget;
