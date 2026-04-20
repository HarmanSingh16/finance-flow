import { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { getCategoryInfo } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/currencyFormatter';

const RADIAN = Math.PI / 180;

function renderCustomLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent }) {
  if (percent < 0.05) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

export default function ExpensePieChart({ transactions, currency = 'INR', convertAmount }) {
  const data = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const categoryTotals = {};

    expenses.forEach((t) => {
      const cat = t.category || 'other';
      categoryTotals[cat] = (categoryTotals[cat] || 0) + Number(t.amount);
    });

    return Object.entries(categoryTotals)
      .map(([category, amount]) => {
        const info = getCategoryInfo(category);
        const displayAmount = convertAmount ? convertAmount(amount) : amount;
        return {
          name: info.label,
          value: displayAmount,
          color: info.color,
          icon: info.icon,
        };
      })
      .sort((a, b) => b.value - a.value);
  }, [transactions, convertAmount]);

  if (data.length === 0) {
    return (
      <div className="glass-card-static chart-container">
        <h3 className="section-heading">Expense Breakdown</h3>
        <div className="empty-state">
          <div className="empty-state__icon">🥧</div>
          <p className="empty-state__text">No expense data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card-static chart-container">
      <h3 className="section-heading">Expense Breakdown</h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={100}
            paddingAngle={3}
            dataKey="value"
            labelLine={false}
            label={renderCustomLabel}
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => formatCurrency(value, currency)}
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
            formatter={(value) => <span style={{ color: '#94a3b8', fontSize: '12px' }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
