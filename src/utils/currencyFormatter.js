/**
 * Currency formatting utilities
 */

const CURRENCY_SYMBOLS = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  AUD: 'A$',
  CAD: 'C$',
  CHF: 'CHF',
  CNY: '¥',
  AED: 'د.إ',
};

const CURRENCY_LOCALES = {
  INR: 'en-IN',
  USD: 'en-US',
  EUR: 'de-DE',
  GBP: 'en-GB',
  JPY: 'ja-JP',
  AUD: 'en-AU',
  CAD: 'en-CA',
  CHF: 'de-CH',
  CNY: 'zh-CN',
  AED: 'ar-AE',
};

/**
 * Format a number as currency
 * @param {number} amount
 * @param {string} currencyCode - ISO 4217 currency code
 * @returns {string}
 */
export function formatCurrency(amount, currencyCode = 'INR') {
  const locale = CURRENCY_LOCALES[currencyCode] || 'en-IN';
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    const symbol = CURRENCY_SYMBOLS[currencyCode] || currencyCode;
    return `${symbol}${amount.toLocaleString()}`;
  }
}

/**
 * Get the symbol for a currency code
 * @param {string} code
 * @returns {string}
 */
export function parseCurrencySymbol(code = 'INR') {
  return CURRENCY_SYMBOLS[code] || code;
}

/**
 * List of supported currencies for the selector
 */
export const SUPPORTED_CURRENCIES = Object.keys(CURRENCY_SYMBOLS).map((code) => ({
  code,
  symbol: CURRENCY_SYMBOLS[code],
  label: `${code} (${CURRENCY_SYMBOLS[code]})`,
}));
