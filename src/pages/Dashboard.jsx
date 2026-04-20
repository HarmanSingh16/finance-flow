import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import PageWrapper from '../components/layout/PageWrapper';
import SummaryCards from '../components/dashboard/SummaryCards';
import RecentActivity from '../components/dashboard/RecentActivity';
import Button from '../components/common/Button';
import { useFinance } from '../context/FinanceContext';
import { getMonthlyData, sortTransactions } from '../utils/dateHelpers';

export default function Dashboard({ currency, convertAmount }) {
  const { transactions, totalIncome, totalExpenses, balance, budget, currentMonthExpenses } = useFinance();
  const sorted = sortTransactions(transactions, 'date-desc');
  const monthlyData = getMonthlyData(transactions);

  const budgetPercent = budget > 0 ? Math.min((currentMonthExpenses / budget) * 100, 100) : 0;
  const budgetStatus = budgetPercent >= 90 ? 'over' : budgetPercent >= 70 ? 'warning' : 'safe';

  return (
    <PageWrapper
      title="Global Dashboard"
      subtitle="Comprehensive view of your financial health"
      action={
        <Link to="/add">
          <Button icon="➕" size="lg">Add Transaction</Button>
        </Link>
      }
    >
      <div className="space-y-8">
        {/* Summary Cards Section */}
        <SummaryCards
          totalIncome={totalIncome}
          totalExpenses={totalExpenses}
          balance={balance}
          currency={currency}
          convertAmount={convertAmount}
        />

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side: Recent Activity */}
          <div className="lg:col-span-2">
            <RecentActivity
              transactions={sorted}
              currency={currency}
              convertAmount={convertAmount}
            />
          </div>

          {/* Right Side: Charts & Status */}
          <div className="space-y-8">
            {/* Spending Trend Mini Chart */}
            <div className="premium-card p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold">Spending Trend</h3>
                  <p className="text-xs text-slate-400">Monthly progression</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold text-expense bg-expense/10 px-2 py-0.5 rounded border border-expense/20">LIVE</span>
                </div>
              </div>
              
              <div className="h-32 w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyData}>
                    <Line
                      type="monotone"
                      dataKey="expenses"
                      stroke="#f43f5e"
                      strokeWidth={4}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Budget Utilization Snapshot */}
            <div className="premium-card p-6 border-primary/20 bg-primary/5">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">Budget Status</h3>
                <Link to="/budget" className="text-xs font-bold text-primary hover:text-primary-light transition-colors">
                  Details →
                </Link>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Monthly Limit</span>
                  <span className={`text-2xl font-black ${budgetPercent >= 90 ? 'text-expense' : 'text-white'}`}>
                    {budgetPercent.toFixed(0)}%
                  </span>
                </div>
                
                <div className="progress-container h-3.5 bg-black/40">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${budgetPercent}%` }}
                    className={`progress-bar ${
                      budgetStatus === 'over' ? 'bg-expense' : 
                      budgetStatus === 'warning' ? 'bg-warning' : 
                      'bg-primary'
                    }`}
                    style={{
                      boxShadow: budgetStatus === 'over' ? '0 0 15px rgba(244, 63, 94, 0.4)' : '0 0 15px rgba(139, 92, 246, 0.4)'
                    }}
                  />
                </div>
                
                <p className="text-[11px] text-slate-400 leading-relaxed italic">
                  {budgetStatus === 'over' ? "You've exceeded your limit. Tighten spending!" : 
                   budgetStatus === 'warning' ? "Approaching threshold. Spend carefully." : 
                   "You're doing great! Keep it up."}
                </p>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <Link to="/analytics" className="premium-card p-4 hover:bg-primary/10 transition-colors group">
                <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">📈</div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Analysis</p>
              </Link>
              <Link to="/transactions" className="premium-card p-4 hover:bg-secondary/10 transition-colors group">
                <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">💳</div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">History</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
