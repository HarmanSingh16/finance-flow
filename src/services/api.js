/**
 * API integration services
 */

const EXCHANGE_RATE_BASE = 'https://open.er-api.com/v6/latest';

/**
 * Fetch real-time exchange rates from ExchangeRate-API (free, no key required)
 * @param {string} baseCurrency - ISO 4217 code, default "INR"
 * @returns {Promise<{rates: Object, lastUpdate: string}>}
 */
export async function fetchExchangeRates(baseCurrency = 'INR') {
  try {
    const response = await fetch(`${EXCHANGE_RATE_BASE}/${baseCurrency}`);
    if (!response.ok) throw new Error('Failed to fetch exchange rates');
    const data = await response.json();
    return {
      rates: data.rates,
      lastUpdate: data.time_last_update_utc || new Date().toISOString(),
    };
  } catch (error) {
    console.error('Exchange rate fetch error:', error);
    throw error;
  }
}

/**
 * Fetch financial news headlines (placeholder — NewsAPI requires API key)
 * Returns mock data for demo purposes
 * @returns {Promise<Array>}
 */
export async function fetchFinanceNews() {
  // NewsAPI requires an API key and has CORS restrictions on browser requests.
  // Returning curated mock headlines for demo.
  return [
    {
      id: 1,
      title: 'RBI Keeps Repo Rate Unchanged at 6.5%',
      source: 'Economic Times',
      url: '#',
      publishedAt: new Date().toISOString(),
    },
    {
      id: 2,
      title: 'Mutual Fund SIP Investments Hit Record High in March',
      source: 'Mint',
      url: '#',
      publishedAt: new Date().toISOString(),
    },
    {
      id: 3,
      title: 'Gold Prices Surge Past ₹75,000 Per 10 Grams',
      source: 'Business Standard',
      url: '#',
      publishedAt: new Date().toISOString(),
    },
    {
      id: 4,
      title: '5 Smart Strategies to Build an Emergency Fund',
      source: 'Forbes India',
      url: '#',
      publishedAt: new Date().toISOString(),
    },
  ];
}
