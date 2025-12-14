import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

interface ExchangeRates {
  [currency: string]: number;
}

class CurrencyConverter {
  private cache: Map<string, { rates: ExchangeRates; timestamp: number }> = new Map();
  private cacheTTL = 3600000; // 1 hour

  async getExchangeRates(baseCurrency: string = 'INR'): Promise<ExchangeRates> {
    const cacheKey = `rates_${baseCurrency}`;
    const cached = this.cache.get(cacheKey);

    if (cached && Date.now() - cached.timestamp < this.cacheTTL) {
      return cached.rates;
    }

    try {
      const apiUrl = process.env.EXCHANGE_RATE_API_URL || 'https://api.exchangerate-api.com/v4/latest';
      const response = await axios.get(`${apiUrl}/${baseCurrency}`);
      const rates = response.data.rates;

      this.cache.set(cacheKey, {
        rates,
        timestamp: Date.now(),
      });

      return rates;
    } catch (error) {
      console.error('Error fetching exchange rates:', error);
      // Return cached rates if available, or default rates
      if (cached) {
        return cached.rates;
      }

      // Fallback to hardcoded approximate rates (should be updated regularly)
      return this.getDefaultRates(baseCurrency);
    }
  }

  private getDefaultRates(baseCurrency: string): ExchangeRates {
    // Approximate exchange rates (should be updated)
    const defaultRates: Record<string, ExchangeRates> = {
      INR: {
        USD: 0.012,
        EUR: 0.011,
        GBP: 0.0095,
        CNY: 0.086,
        INR: 1,
      },
      USD: {
        INR: 83.0,
        EUR: 0.92,
        GBP: 0.79,
        CNY: 7.2,
        USD: 1,
      },
    };

    return defaultRates[baseCurrency] || { [baseCurrency]: 1 };
  }

  async convert(
    amount: number,
    fromCurrency: string,
    toCurrency: string
  ): Promise<number> {
    if (fromCurrency === toCurrency) {
      return amount;
    }

    const rates = await this.getExchangeRates(fromCurrency);
    const rate = rates[toCurrency];

    if (!rate) {
      console.warn(`Exchange rate not found for ${fromCurrency} to ${toCurrency}`);
      return amount; // Return original amount if rate not found
    }

    return amount * rate;
  }
}

export const currencyConverter = new CurrencyConverter();

