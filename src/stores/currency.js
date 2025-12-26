import { defineStore } from 'pinia'
import { fetchExchangeRates } from '../services/exchangeService.js'
import { APP_CONFIG } from '../config/app.js'
import { parseStoredFavorites, storeFavorites } from '../utils/currency.js'

export const useCurrencyStore = defineStore('currency', {
  state: () => ({
    rates: {},
    baseCurrency: APP_CONFIG.defaultBaseCurrency,
    amount: APP_CONFIG.defaultAmount,
    favorites: parseStoredFavorites(APP_CONFIG.localStorageKeys.favorites),
    loading: false,
    error: null,
  }),

  getters: {
    sortedRates: (state) => {
      const results = Object.entries(state.rates).map(([code, rate]) => ({
        code,
        rate,
        convertedAmount: rate * state.amount,
        isFavorite: state.favorites.includes(code),
      }))

      return results.sort((a, b) => {
        if (a.isFavorite && !b.isFavorite) return -1
        if (!a.isFavorite && b.isFavorite) return 1
        return a.code.localeCompare(b.code)
      })
    },
  },

  actions: {
    async fetchRates() {
      this.loading = true
      this.error = null

      try {
        this.rates = await fetchExchangeRates(this.baseCurrency)
      } catch (error) {
        this.error = 'Failed to load exchange rates. Please try again.'
        console.error('Exchange rates fetch error:', error)
      } finally {
        this.loading = false
      }
    },

    toggleFavorite(code) {
      const index = this.favorites.indexOf(code)
      if (index > -1) {
        this.favorites.splice(index, 1)
      } else {
        this.favorites.push(code)
      }
      storeFavorites(APP_CONFIG.localStorageKeys.favorites, this.favorites)
    },

    setBaseCurrency(code) {
      this.baseCurrency = code
      this.fetchRates()
    },

    setAmount(amount) {
      this.amount = Math.max(0, Number(amount) || 0)
    },
  },
})
