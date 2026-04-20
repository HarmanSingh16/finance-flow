import PageWrapper from '../components/layout/PageWrapper';
import SummaryCards from '../components/dashboard/SummaryCards';
import ExpensePieChart from '../components/analytics/ExpensePieChart';
import SpendingLineChart from '../components/analytics/SpendingLineChart';
import IncomeExpenseBarChart from '../components/analytics/IncomeExpenseBarChart';
import CategoryBreakdown from '../components/analytics/CategoryBreakdown';
import { useFinance } from '../context/FinanceContext';

export default function Analytics({ currency, convertAmount }) {
  const { transactions, totalIncome, totalExpenses, balance } = useFinance();

  return (
    <PageWrapper
      title="Analytics"
      subtitle="Deep dive into your financial data"
    >
      {/* Summary at top */}
      <SummaryCards
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        balance={balance}
        currency={currency}
        convertAmount={convertAmount}
      />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Pie Chart */}
        <ExpensePieChart
          transactions={transactions}
          currency={currency}
          convertAmount={convertAmount}
        />

        {/* Category Breakdown */}
        <CategoryBreakdown
          transactions={transactions}
          currency={currency}
          convertAmount={convertAmount}
        />

        {/* Spending Line Chart */}
        <SpendingLineChart
          transactions={transactions}
          currency={currency}
          convertAmount={convertAmount}
        />

        {/* Income vs Expenses Bar Chart */}
        <IncomeExpenseBarChart
          transactions={transactions}
          currency={currency}
          convertAmount={convertAmount}
        />
      </div>
    </PageWrapper>
  );
}
