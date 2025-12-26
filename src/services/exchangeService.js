import axios from 'axios'
import { API_ENDPOINTS } from '../config/api.js'

export const fetchExchangeRates = async (baseCurrency) => {
  const response = await axios.get(API_ENDPOINTS.LATEST_RATES(baseCurrency))
  return response.data.rates
}
