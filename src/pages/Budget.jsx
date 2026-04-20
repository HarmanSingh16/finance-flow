import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import PageWrapper from '../components/layout/PageWrapper';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import CategoryBreakdown from '../components/analytics/CategoryBreakdown';
import { useBudget } from '../hooks/useBudget';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/currencyFormatter';

export default function Budget({ currency, convertAmount }) {
  const {
    budget,
    setBudget,
    currentMonthExpenses,
    percentUsed,
    remaining,
    isOverBudget,
    status,
    overAmount,
  } = useBudget();

  const { transactions } = useFinance();
  const [editMode, setEditMode] = useState(false);
  const [budgetInput, setBudgetInput] = useState(budget.toString());

  const handleSave = () => {
    const value = Number(budgetInput);
    if (value > 0) {
      setBudget(value);
      setEditMode(false);
      toast.success('Monthly budget updated! 🎯');
    } else {
      toast.error('Budget must be a positive number');
    }
  };

  const displayBudget = convertAmount ? convertAmount(budget) : budget;
  const displayExpenses = convertAmount ? convertAmount(currentMonthExpenses) : currentMonthExpenses;
  const displayRemaining = convertAmount ? convertAmount(remaining) : remaining;
  const displayOverAmount = convertAmount ? convertAmount(overAmount) : overAmount;

  const fillClass = isOverBudget ? 'progress-fill--danger' : percentUsed >= 80 ? 'progress-fill--warning' : 'progress-fill--safe';

  return (
    <PageWrapper
      title="Budget Hub"
      subtitle="Master your spending with real-time tracking"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="premium-card p-8 relative">
            <div className="card-glow opacity-10" />
            
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border ${
                status === 'over' ? 'border-expense/50 text-expense bg-expense/10' : 
                status === 'warning' ? 'border-warning/50 text-warning bg-warning/10' : 
                'border-income/50 text-income bg-income/10'
              }`}>
                {status === 'over' ? '🚨 Over Budget' : status === 'warning' ? '⚠️ Near Limit' : '✅ On Track'}
              </div>
              {!editMode && (
                <Button variant="ghost" size="sm" onClick={() => setEditMode(true)}>
                  Edit Budget
                </Button>
              )}
            </div>

            {/* Main Value */}
            {editMode ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4 mb-10">
                <div className="flex-1">
                  <Input type="number" value={budgetInput} onChange={(e) => setBudgetInput(e.target.value)} placeholder="0.00" icon="🎯" />
                </div>
                <Button onClick={handleSave}>Save</Button>
                <Button variant="secondary" onClick={() => setEditMode(false)}>Cancel</Button>
              </motion.div>
            ) : (
              <div className="mb-10">
                <p className="text-slate-400 text-sm font-medium mb-1">Monthly Limit</p>
                <p className="text-5xl font-display font-black text-white">
                  {formatCurrency(displayBudget, currency)}
                </p>
              </div>
            )}

            {/* Progress Section */}
            <div className="mb-10">
              <div className="flex justify-between items-end mb-4">
                <div className="space-y-1">
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-tighter">Current Utilization</p>
                  <p className="text-2xl font-display font-bold">{formatCurrency(displayExpenses, currency)}</p>
                </div>
                <div className="text-right">
                  <p className={`text-4xl font-display font-black ${isOverBudget ? 'text-expense' : 'text-white'}`}>
                    {percentUsed.toFixed(0)}<span className="text-lg font-bold opacity-50">%</span>
                  </p>
                </div>
              </div>
              
              <div className="progress-container h-4">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(percentUsed, 100)}%` }}
                  className={`progress-bar ${fillClass}`}
                />
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-1">
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Initial</p>
                <p className="text-lg font-bold">{formatCurrency(displayBudget, currency)}</p>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-1">
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Spent</p>
                <p className="text-lg font-bold text-expense">{formatCurrency(displayExpenses, currency)}</p>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-1 col-span-2 md:col-span-1">
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">{isOverBudget ? 'Over Limit' : 'Remaining'}</p>
                <p className={`text-lg font-bold ${isOverBudget ? 'text-expense' : 'text-income'}`}>
                  {isOverBudget ? formatCurrency(displayOverAmount, currency) : formatCurrency(displayRemaining, currency)}
                </p>
              </div>
            </div>
          </div>

          {isOverBudget && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl border border-expense/20 bg-expense/5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-expense/10 flex items-center justify-center text-2xl shadow-[0_0_20px_rgba(244,63,94,0.2)]">🚨</div>
              <div>
                <p className="font-bold text-expense">Budget Threshold Exceeded</p>
                <p className="text-sm text-slate-400">You have surpassed your planned monthly limit by {formatCurrency(displayOverAmount, currency)}.</p>
              </div>
            </motion.div>
          )}
        </div>

        <div className="space-y-6">
          <CategoryBreakdown transactions={transactions} currency={currency} convertAmount={convertAmount} />
        </div>
      </div>
    </PageWrapper>
  );
}
