import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import { useFinance } from '../context/FinanceContext';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../context/FinanceContext';
import { getTodayISO } from '../utils/dateHelpers';

const schema = yup.object().shape({
  title: yup.string().required('Title is required').min(2, 'Title must be at least 2 characters'),
  amount: yup
    .number()
    .typeError('Amount must be a number')
    .required('Amount is required')
    .positive('Amount must be positive'),
  type: yup.string().required('Type is required').oneOf(['income', 'expense']),
  category: yup.string().required('Category is required'),
  date: yup.string().required('Date is required'),
  notes: yup.string(),
});

export default function AddTransaction() {
  const navigate = useNavigate();
  const { addTransaction } = useFinance();
  const [transactionType, setTransactionType] = useState('expense');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: '',
      amount: '',
      type: 'expense',
      category: '',
      date: getTodayISO(),
      notes: '',
    },
  });

  const categories = transactionType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleTypeChange = (type) => {
    setTransactionType(type);
    setValue('type', type);
    setValue('category', '');
  };

  const onSubmit = (data) => {
    addTransaction(data);
    toast.success(`${data.type === 'income' ? 'Income' : 'Expense'} added successfully! 🎉`);
    reset();
    navigate('/transactions');
  };

  return (
    <PageWrapper
      title="Add Transaction"
      subtitle="Record a new income or expense"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-2xl mx-auto"
      >
        <div className="glass-card-static" style={{ padding: '2rem' }}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Type Selector */}
            <div>
              <label className="text-sm font-medium mb-2 block" style={{ color: '#94a3b8' }}>
                Transaction Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleTypeChange('expense')}
                  className="py-3 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer"
                  style={{
                    background: transactionType === 'expense'
                      ? 'linear-gradient(135deg, #f43f5e, #e11d48)'
                      : 'rgba(255, 255, 255, 0.06)',
                    color: transactionType === 'expense' ? '#ffffff' : '#94a3b8',
                    border: transactionType === 'expense' ? 'none' : '1px solid rgba(255, 255, 255, 0.10)',
                    boxShadow: transactionType === 'expense' ? '0 0 25px rgba(244, 63, 94, 0.3)' : 'none',
                  }}
                >
                  📉 Expense
                </button>
                <button
                  type="button"
                  onClick={() => handleTypeChange('income')}
                  className="py-3 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer"
                  style={{
                    background: transactionType === 'income'
                      ? 'linear-gradient(135deg, #10b981, #059669)'
                      : 'rgba(255, 255, 255, 0.06)',
                    color: transactionType === 'income' ? '#ffffff' : '#94a3b8',
                    border: transactionType === 'income' ? 'none' : '1px solid rgba(255, 255, 255, 0.10)',
                    boxShadow: transactionType === 'income' ? '0 0 25px rgba(16, 185, 129, 0.3)' : 'none',
                  }}
                >
                  📈 Income
                </button>
              </div>
              {errors.type && <p className="text-xs mt-1" style={{ color: '#f43f5e' }}>{errors.type.message}</p>}
            </div>

            <Input label="Title" placeholder="e.g., Grocery shopping" error={errors.title?.message} {...register('title')} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Amount" type="number" placeholder="0.00" icon="💰" error={errors.amount?.message} {...register('amount')} />
              <Input label="Date" type="date" error={errors.date?.message} {...register('date')} />
            </div>

            <Select
              label="Category"
              placeholder="Select a category"
              options={categories.map((c) => ({ value: c.value, label: `${c.icon} ${c.label}` }))}
              error={errors.category?.message}
              {...register('category')}
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium" style={{ color: '#94a3b8' }}>Notes (Optional)</label>
              <textarea
                {...register('notes')}
                rows={3}
                placeholder="Add any additional details..."
                className="form-input"
                style={{ resize: 'none' }}
              />
            </div>

            <div className="flex gap-3 pt-2">
              <Button type="submit" loading={isSubmitting} className="flex-1">
                {transactionType === 'income' ? '📈 Add Income' : '📉 Add Expense'}
              </Button>
              <Button variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
            </div>
          </form>
        </div>
      </motion.div>
    </PageWrapper>
  );
}
