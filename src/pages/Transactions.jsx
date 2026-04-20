import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import PageWrapper from '../components/layout/PageWrapper';
import TransactionFilters from '../components/transactions/TransactionFilters';
import TransactionList from '../components/transactions/TransactionList';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import { useTransactions } from '../hooks/useTransactions';
import { useDebounce } from '../hooks/useDebounce';

export default function Transactions({ currency, convertAmount }) {
  const [searchInput, setSearchInput] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');

  const searchQuery = useDebounce(searchInput, 300);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { transactions, deleteTransaction, count, totalCount } = useTransactions({
    searchQuery,
    categoryFilter,
    typeFilter,
    dateFrom,
    dateTo,
    sortBy,
  });

  const handleDelete = useCallback((id) => {
    setDeleteTarget(id);
  }, []);

  const confirmDelete = () => {
    if (deleteTarget) {
      deleteTransaction(deleteTarget);
      toast.success('Transaction deleted successfully!');
      setDeleteTarget(null);
    }
  };

  const handleEdit = useCallback(() => {
    toast.info('Edit feature: modify the transaction via the form.');
  }, []);

  return (
    <PageWrapper
      title="Transactions"
      subtitle="Manage and filter all your transactions"
      action={
        <Link to="/add">
          <Button icon="➕">Add Transaction</Button>
        </Link>
      }
    >
      <div className="mb-6">
        <TransactionFilters
          searchQuery={searchInput}
          onSearchChange={setSearchInput}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
          typeFilter={typeFilter}
          onTypeChange={setTypeFilter}
          dateFrom={dateFrom}
          onDateFromChange={setDateFrom}
          dateTo={dateTo}
          onDateToChange={setDateTo}
          sortBy={sortBy}
          onSortChange={setSortBy}
          resultCount={count}
          totalCount={totalCount}
        />
      </div>

      <TransactionList
        transactions={transactions}
        onEdit={handleEdit}
        onDelete={handleDelete}
        currency={currency}
        convertAmount={convertAmount}
        emptyMessage="No transactions match your filters. Try adjusting your search or filters."
      />

      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete Transaction"
        size="sm"
      >
        <p className="text-sm mb-6" style={{ color: '#94a3b8' }}>
          Are you sure you want to delete this transaction? This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button variant="danger" onClick={confirmDelete}>Delete</Button>
        </div>
      </Modal>
    </PageWrapper>
  );
}
