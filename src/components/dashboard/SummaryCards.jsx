import { motion } from 'framer-motion';
import { formatCurrency } from '../../utils/currencyFormatter';

const cardConfig = [
  {
    key: 'income',
    label: 'Total Income',
    icon: '📈',
    themeClass: 'metric-card-income',
    valueColor: '#10b981',
    prefix: '+',
  },
  {
    key: 'expenses',
    label: 'Total Expenses',
    icon: '📉',
    themeClass: 'metric-card-expense',
    valueColor: '#f43f5e',
    prefix: '-',
  },
  {
    key: 'balance',
    label: 'Current Balance',
    icon: '💰',
    themeClass: 'metric-card-balance',
    valueColor: '#a78bfa',
    prefix: '',
  },
];

export default function SummaryCards({ totalIncome, totalExpenses, balance, currency = 'INR', convertAmount }) {
  const values = {
    income: convertAmount ? convertAmount(totalIncome) : totalIncome,
    expenses: convertAmount ? convertAmount(totalExpenses) : totalExpenses,
    balance: convertAmount ? convertAmount(balance) : balance,
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cardConfig.map((card, i) => (
        <motion.div
          key={card.key}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`premium-card p-6 ${card.themeClass}`}
        >
          <div className="card-glow" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-inner bg-white/5 border border-white/10">
                {card.icon}
              </div>
              <span className="text-sm font-semibold tracking-wider uppercase text-slate-400">{card.label}</span>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-display font-black tracking-tight" style={{ color: card.valueColor }}>
                {card.prefix}{formatCurrency(Math.abs(values[card.key]), currency)}
              </p>
              <div className="h-1 w-12 rounded-full opacity-50" style={{ backgroundColor: card.valueColor }} />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
