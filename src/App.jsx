import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { FinanceProvider } from './context/FinanceContext';
import { useCurrency } from './hooks/useCurrency';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';

import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import AddTransaction from './pages/AddTransaction';
import Budget from './pages/Budget';
import Analytics from './pages/Analytics';

function AppContent() {
  const { selectedCurrency, setSelectedCurrency, convert, loading } = useCurrency('INR');
  const convertAmount = selectedCurrency === 'INR' ? null : convert;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        selectedCurrency={selectedCurrency}
        onCurrencyChange={setSelectedCurrency}
      />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <Routes>
              <Route
                path="/"
                element={<Dashboard currency={selectedCurrency} convertAmount={convertAmount} />}
              />
              <Route
                path="/transactions"
                element={<Transactions currency={selectedCurrency} convertAmount={convertAmount} />}
              />
              <Route path="/add" element={<AddTransaction />} />
              <Route
                path="/budget"
                element={<Budget currency={selectedCurrency} convertAmount={convertAmount} />}
              />
              <Route
                path="/analytics"
                element={<Analytics currency={selectedCurrency} convertAmount={convertAmount} />}
              />
            </Routes>
          </AnimatePresence>
        </main>
      </div>

      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        limit={3}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <FinanceProvider>
        <AppContent />
      </FinanceProvider>
    </BrowserRouter>
  );
}
