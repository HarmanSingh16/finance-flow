import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getCategoryInfo } from '../../context/FinanceContext';
import { formatDate } from '../../utils/dateHelpers';
import { formatCurrency } from '../../utils/currencyFormatter';

export default function RecentActivity({ transactions, currency = 'INR', convertAmount }) {
  const recent = transactions.slice(0, 5);

  return (
    <div className="premium-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white tracking-tight">Recent Activity</h3>
        <Link
          to="/transactions"
          className="text-xs font-bold text-primary hover:text-primary-light transition-colors uppercase tracking-widest"
        >
          View all history
        </Link>
      </div>

      <div className="space-y-1">
        {recent.length === 0 ? (
          <div className="py-12 text-center opacity-40">
            <div className="text-3xl mb-2">📭</div>
            <p className="text-sm">No recent transactions</p>
          </div>
        ) : (
          recent.map((t, i) => {
            const cat = getCategoryInfo(t.category);
            const isIncome = t.type === 'income';
            const displayAmount = convertAmount ? convertAmount(Number(t.amount)) : Number(t.amount);
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/[0.03] transition-colors group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 bg-white/5 border border-white/5 shadow-inner"
                >
                  {cat.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-100 truncate group-hover:text-primary-light transition-colors">{t.title}</p>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">{cat.label} • {formatDate(t.date)}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-black ${isIncome ? 'text-income text-glow-income' : 'text-expense text-glow-expense'}`}>
                    {isIncome ? '+' : '-'}{formatCurrency(displayAmount, currency)}
                  </p>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}
