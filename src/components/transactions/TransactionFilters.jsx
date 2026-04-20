import Input from '../common/Input';
import Select from '../common/Select';
import { CATEGORIES } from '../../context/FinanceContext';

const typeOptions = [
  { value: '', label: 'All Types' },
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expense' },
];

const sortOptions = [
  { value: 'date-desc', label: 'Newest First' },
  { value: 'date-asc', label: 'Oldest First' },
  { value: 'amount-desc', label: 'Highest Amount' },
  { value: 'amount-asc', label: 'Lowest Amount' },
];

const categoryOptions = [
  { value: '', label: 'All Categories' },
  ...CATEGORIES.map((c) => ({ value: c.value, label: `${c.icon} ${c.label}` })),
];

export default function TransactionFilters({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  typeFilter,
  onTypeChange,
  dateFrom,
  onDateFromChange,
  dateTo,
  onDateToChange,
  sortBy,
  onSortChange,
  resultCount,
  totalCount,
}) {
  const hasActiveFilters = searchQuery || categoryFilter || typeFilter || dateFrom || dateTo;

  const clearFilters = () => {
    onSearchChange('');
    onCategoryChange('');
    onTypeChange('');
    onDateFromChange('');
    onDateToChange('');
  };

  return (
    <div className="glass-card-static" style={{ padding: '1.25rem' }}>
      {/* Search Bar */}
      <Input
        placeholder="Search by title or notes..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        icon="🔍"
      />

      {/* Filter Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
        <Select
          options={categoryOptions}
          value={categoryFilter}
          onChange={(e) => onCategoryChange(e.target.value)}
          placeholder="Category"
        />
        <Select
          options={typeOptions}
          value={typeFilter}
          onChange={(e) => onTypeChange(e.target.value)}
          placeholder="Type"
        />
        <Input
          type="date"
          value={dateFrom}
          onChange={(e) => onDateFromChange(e.target.value)}
          placeholder="From"
        />
        <Input
          type="date"
          value={dateTo}
          onChange={(e) => onDateToChange(e.target.value)}
          placeholder="To"
        />
      </div>

      {/* Sort & Info Row */}
      <div className="flex items-center justify-between gap-3 mt-4">
        <div className="flex items-center gap-3">
          <p className="text-xs" style={{ color: '#64748b' }}>
            Showing <span style={{ color: '#94a3b8', fontWeight: 500 }}>{resultCount}</span> of{' '}
            <span style={{ color: '#94a3b8', fontWeight: 500 }}>{totalCount}</span>
          </p>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-xs transition-colors cursor-pointer"
              style={{ color: '#8b5cf6' }}
            >
              Clear filters
            </button>
          )}
        </div>
        <Select
          options={sortOptions}
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="!w-auto"
          style={{ minWidth: '160px' }}
        />
      </div>
    </div>
  );
}
