import { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area } from 'recharts';
import { getMonthlyData } from '../../utils/dateHelpers';
import { formatCurrency } from '../../utils/currencyFormatter';

export default function SpendingLineChart({ transactions, currency = 'INR', convertAmount }) {
  const data = useMemo(() => {
    const monthly = getMonthlyData(transactions);
    return monthly.map((m) => ({
      ...m,
      expenses: convertAmount ? convertAmount(m.expenses) : m.expenses,
    }));
  }, [transactions, convertAmount]);

  return (
    <div className="glass-card-static chart-container">
      <h3 className="section-heading">Monthly Spending Trend</h3>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="spendingGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
            </linearGradient>
          </defs>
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
            formatter={(value) => [formatCurrency(value, currency), 'Expenses']}
            contentStyle={{
              background: '#252550',
              border: '1px solid rgba(255,255,255,0.10)',
              borderRadius: '12px',
              color: '#f1f5f9',
              fontSize: '13px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
            }}
          />
          <Area
            type="monotone"
            dataKey="expenses"
            fill="url(#spendingGradient)"
            stroke="transparent"
          />
          <Line
            type="monotone"
            dataKey="expenses"
            stroke="#f43f5e"
            strokeWidth={3}
            dot={{ fill: '#f43f5e', strokeWidth: 2, stroke: '#1a1a3e', r: 5 }}
            activeDot={{ r: 7, fill: '#fb7185', stroke: '#1a1a3e', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
