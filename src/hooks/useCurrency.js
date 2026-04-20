import { useState, useEffect, useCallback } from 'react';
import { fetchExchangeRates } from '../services/api';

/**
 * Hook for currency conversion using live exchange rates
 * @param {string} baseCurrency - Default base currency
 * @returns {Object}
 */
export function useCurrency(baseCurrency = 'INR') {
  const [selectedCurrency, setSelectedCurrency] = useState(baseCurrency);
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const loadRates = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchExchangeRates(baseCurrency);
      setRates(data.rates);
      setLastUpdated(data.lastUpdate);
    } catch (err) {
      setError(err.message);
      // Set fallback rates so the app doesn't break
      setRates({ INR: 1, USD: 0.012, EUR: 0.011, GBP: 0.0095 });
    } finally {
      setLoading(false);
    }
  }, [baseCurrency]);

  useEffect(() => {
    loadRates();
  }, [loadRates]);

  /**
   * Convert an amount from base currency to selected currency
   * @param {number} amount - Amount in base currency
   * @returns {number}
   */
  const convert = useCallback(
    (amount) => {
      if (!rates || selectedCurrency === baseCurrency) return amount;
      const rate = rates[selectedCurrency];
      return rate ? amount * rate : amount;
    },
    [rates, selectedCurrency, baseCurrency]
  );

  return {
    selectedCurrency,
    setSelectedCurrency,
    rates,
    loading,
    error,
    lastUpdated,
    convert,
    refresh: loadRates,
  };
}

export default useCurrency;
