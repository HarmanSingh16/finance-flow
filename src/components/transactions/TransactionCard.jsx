import { motion } from 'framer-motion';
import { getCategoryInfo } from '../../context/FinanceContext';
import { formatDate } from '../../utils/dateHelpers';
import { formatCurrency } from '../../utils/currencyFormatter';

export default function TransactionCard({
  transaction,
  onEdit,
  onDelete,
  currency = 'INR',
  convertAmount,
  index = 0,
}) {
  const category = getCategoryInfo(transaction.category);
  const isIncome = transaction.type === 'income';
  const displayAmount = convertAmount
    ? convertAmount(Number(transaction.amount))
    : Number(transaction.amount);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      className="glass-card group"
      style={{ padding: '1rem 1.25rem' }}
    >
      <div className="flex items-center gap-4">
        {/* Category Icon */}
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center text-lg shrink-0"
          style={{ backgroundColor: `${category.color}20` }}
        >
          {category.icon}
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-semibold truncate" style={{ color: '#f1f5f9' }}>
              {transaction.title}
            </h4>
            <span className={`badge ${isIncome ? 'badge--income' : 'badge--expense'}`}>
              {transaction.type}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs" style={{ color: '#64748b' }}>{category.label}</span>
            <span style={{ color: '#64748b' }}>·</span>
            <span className="text-xs" style={{ color: '#64748b' }}>{formatDate(transaction.date)}</span>
          </div>
          {transaction.notes && (
            <p className="text-xs mt-1 truncate" style={{ color: '#64748b' }}>{transaction.notes}</p>
          )}
        </div>

        {/* Amount */}
        <div className="text-right shrink-0">
          <p className="text-base font-bold" style={{ color: isIncome ? '#10b981' : '#f43f5e' }}>
            {isIncome ? '+' : '-'}{formatCurrency(displayAmount, currency)}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          {onEdit && (
            <button
              onClick={() => onEdit(transaction)}
              className="p-2 rounded-lg transition-all cursor-pointer"
              style={{ color: '#64748b' }}
              title="Edit"
              onMouseEnter={(e) => { e.currentTarget.style.color = '#8b5cf6'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.background = 'transparent'; }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(transaction.id)}
              className="p-2 rounded-lg transition-all cursor-pointer"
              style={{ color: '#64748b' }}
              title="Delete"
              onMouseEnter={(e) => { e.currentTarget.style.color = '#f43f5e'; e.currentTarget.style.background = 'rgba(244,63,94,0.1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.background = 'transparent'; }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
