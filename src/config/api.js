export const API_BASE_URL = 'https://api.frankfurter.app'

export const API_ENDPOINTS = {
  LATEST_RATES: (baseCurrency) => `${API_BASE_URL}/latest?from=${baseCurrency}`,
}

export const SUPPORTED_CURRENCIES = {
  EUR: 'Euro',
  USD: 'US Dollar',
  GBP: 'British Pound',
  JPY: 'Japanese Yen',
  MXN: 'Mexican Peso',
  CAD: 'Canadian Dollar',
  CHF: 'Swiss Franc',
  AUD: 'Australian Dollar',
  NZD: 'New Zealand Dollar',
  SEK: 'Swedish Krona',
  NOK: 'Norwegian Krone',
  DKK: 'Danish Krone',
  PLN: 'Polish Zloty',
  CZK: 'Czech Koruna',
  HUF: 'Hungarian Forint',
}

export const DEFAULT_CURRENCIES = ['EUR', 'USD', 'GBP', 'JPY', 'MXN', 'CAD', 'CHF']
