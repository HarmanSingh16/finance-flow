import { AnimatePresence } from 'framer-motion';
import TransactionCard from './TransactionCard';

export default function TransactionList({
  transactions,
  onEdit,
  onDelete,
  currency = 'INR',
  convertAmount,
  emptyMessage = 'No transactions found.',
}) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="glass-card p-12 text-center">
        <div className="text-4xl mb-3">📭</div>
        <p className="text-text-secondary text-sm">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <AnimatePresence mode="popLayout">
        {transactions.map((transaction, index) => (
          <TransactionCard
            key={transaction.id}
            transaction={transaction}
            onEdit={onEdit}
            onDelete={onDelete}
            currency={currency}
            convertAmount={convertAmount}
            index={index}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
