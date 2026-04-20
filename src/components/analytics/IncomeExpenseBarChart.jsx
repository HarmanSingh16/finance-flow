import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { getMonthlyData } from '../../utils/dateHelpers';
import { formatCurrency } from '../../utils/currencyFormatter';

export default function IncomeExpenseBarChart({ transactions, currency = 'INR', convertAmount }) {
  const data = useMemo(() => {
    const monthly = getMonthlyData(transactions);
    return monthly.map((m) => ({
      ...m,
      income: convertAmount ? convertAmount(m.income) : m.income,
      expenses: convertAmount ? convertAmount(m.expenses) : m.expenses,
    }));
  }, [transactions, convertAmount]);

  return (
    <div className="glass-card-static chart-container">
      <h3 className="section-heading">Income vs Expenses</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }} barCategoryGap="20%">
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis
            dataKey="month"
            tick={{ fill: '#94a3b8', fontSize: 12 }}
            axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#94a3b8', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip
            formatter={(value, name) => [
              formatCurrency(value, currency),
              name === 'income' ? 'Income' : 'Expenses',
            ]}
            contentStyle={{
              background: '#252550',
              border: '1px solid rgba(255,255,255,0.10)',
              borderRadius: '12px',
              color: '#f1f5f9',
              fontSize: '13px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
            }}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span style={{ color: '#94a3b8', fontSize: '12px', textTransform: 'capitalize' }}>
                {value}
              </span>
            )}
          />
          <Bar dataKey="income" fill="#10b981" radius={[6, 6, 0, 0]} />
          <Bar dataKey="expenses" fill="#f43f5e" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
