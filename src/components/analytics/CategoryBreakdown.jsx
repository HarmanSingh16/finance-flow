import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { getCategoryInfo } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/currencyFormatter';

export default function CategoryBreakdown({ transactions, currency = 'INR', convertAmount }) {
  const data = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const total = expenses.reduce((sum, t) => sum + Number(t.amount), 0);
    const categoryTotals = {};

    expenses.forEach((t) => {
      const cat = t.category || 'other';
      categoryTotals[cat] = (categoryTotals[cat] || 0) + Number(t.amount);
    });

    return Object.entries(categoryTotals)
      .map(([category, amount]) => {
        const info = getCategoryInfo(category);
        const displayAmount = convertAmount ? convertAmount(amount) : amount;
        return {
          category,
          label: info.label,
          icon: info.icon,
          color: info.color,
          amount: displayAmount,
          percentage: total > 0 ? (amount / total) * 100 : 0,
        };
      })
      .sort((a, b) => b.amount - a.amount);
  }, [transactions, convertAmount]);

  if (data.length === 0) {
    return (
      <div className="premium-card p-6">
        <h3 className="text-lg font-bold mb-6">Category Spends</h3>
        <div className="text-center py-10 opacity-50">
          <div className="text-4xl mb-2">📊</div>
          <p className="text-sm">No expenses to display</p>
        </div>
      </div>
    );
  }

  return (
    <div className="premium-card p-6">
      <h3 className="text-lg font-bold mb-8 flex items-center justify-between">
        Category Spends
        <span className="text-[10px] uppercase tracking-widest text-slate-500">Sorted by amount</span>
      </h3>
      <div className="space-y-6">
        {data.map((item, i) => (
          <motion.div
            key={item.category}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/5 border border-white/10 text-sm">
                  {item.icon}
                </div>
                <span className="text-sm font-semibold text-slate-200">{item.label}</span>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-white">{formatCurrency(item.amount, currency)}</p>
                <p className="text-[10px] font-bold opacity-40 uppercase">{item.percentage.toFixed(1)}%</p>
              </div>
            </div>
            
            <div className="progress-container h-2.5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.percentage}%` }}
                className="h-full rounded-full transition-all duration-700"
                style={{ 
                  backgroundColor: item.color,
                  boxShadow: `0 0 12px ${item.color}40`
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
