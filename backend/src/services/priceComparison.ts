import { cacheService } from './cache';
import { amazonService } from './platforms/amazon';
import { flipkartService } from './platforms/flipkart';
import { myntraService } from './platforms/myntra';
import { alibabaService } from './platforms/alibaba';
import { indiamartService } from './platforms/indiamart';
// import { productMatcher } from '../utils/productMatcher'; // Reserved for future use
import { currencyConverter } from '../utils/currencyConverter';

export interface ProductInfo {
  platform: string;
  productId?: string;
  title: string;
  currentPrice?: number;
  currency?: string;
}

export interface ComparisonResult {
  platform: string;
  productId?: string;
  title: string;
  price: number;
  currency: string;
  availability: string;
  imageUrl?: string;
  productUrl?: string;
  savings?: number;
  savingsPercentage?: number;
  lastUpdated: string;
}

export interface PriceComparisonResponse {
  success: boolean;
  originalProduct: {
    platform: string;
    title: string;
    price?: number;
    currency: string;
  };
  comparisons: ComparisonResult[];
  cheapest?: ComparisonResult;
  cached: boolean;
  timestamp: string;
}

class PriceComparisonService {
  /**
   * Generate mock/demo data for testing when API keys are not configured
   */
  private generateMockData(
    title: string,
    currentPrice: number | undefined,
    currency: string
  ): ComparisonResult[] {
    const basePrice = currentPrice || 100000;
    const platforms = ['flipkart', 'myntra', 'alibaba', 'indiamart'];
    
    return platforms.map((platform, index) => {
      // Generate prices with some variation (±10-20%)
      const variation = 0.8 + (index * 0.1); // 80% to 110% of base price
      const price = Math.round(basePrice * variation);
      const savings = currentPrice ? currentPrice - price : 0;
      const savingsPercentage = currentPrice ? (savings / currentPrice) * 100 : 0;

      return {
        platform,
        title: `${title} (${platform})`,
        price,
        currency,
        availability: 'in_stock',
        imageUrl: `https://via.placeholder.com/200?text=${platform}`,
        productUrl: `https://www.${platform}.com/product/${title.toLowerCase().replace(/\s+/g, '-')}`,
        savings: savings > 0 ? savings : undefined,
        savingsPercentage: savingsPercentage > 0 ? savingsPercentage : undefined,
        lastUpdated: new Date().toISOString(),
      };
    });
  }

  async comparePrices(productInfo: ProductInfo): Promise<PriceComparisonResponse> {
    const { platform, productId, title, currentPrice, currency = 'INR' } = productInfo;

    // Check cache first
    const cacheKey = `compare_${platform}_${productId || title}`;
    const cached = await cacheService.get(cacheKey);
    if (cached) {
      return { ...cached, cached: true };
    }

    // Fetch prices from all platforms in parallel
    const platformServices = {
      amazon: amazonService,
      flipkart: flipkartService,
      myntra: myntraService,
      alibaba: alibabaService,
      indiamart: indiamartService,
    };

    const promises = Object.entries(platformServices)
      .filter(([p]) => p !== platform) // Exclude current platform
      .map(async ([platformName, service]) => {
        try {
          const result = await service.searchProduct(title, productId);
          if (result) {
            // Convert currency if needed
            if (result.currency !== currency) {
              const convertedPrice = await currencyConverter.convert(
                result.price,
                result.currency,
                currency
              );
              result.price = convertedPrice;
              result.currency = currency;
            }

            // Calculate savings if current price is available
            if (currentPrice) {
              result.savings = currentPrice - result.price;
              result.savingsPercentage = (result.savings / currentPrice) * 100;
            }

            return result;
          }
          return null;
        } catch (error) {
          console.error(`Error fetching from ${platformName}:`, error);
          return null;
        }
      });

    const results = await Promise.allSettled(promises);
    let comparisons: ComparisonResult[] = results
      .filter((r) => r.status === 'fulfilled' && r.value !== null)
      .map((r) => (r as PromiseFulfilledResult<ComparisonResult>).value);

    // If no real results and we're in demo mode (no API keys), use mock data
    if (comparisons.length === 0 && process.env.NODE_ENV !== 'production') {
      console.log('No API results found, using demo/mock data for testing');
      comparisons = this.generateMockData(title, currentPrice, currency);
    }

    // Find cheapest option
    const cheapest = comparisons.length > 0
      ? comparisons.reduce((min, curr) => (curr.price < min.price ? curr : min))
      : undefined;

    const response: PriceComparisonResponse = {
      success: true,
      originalProduct: {
        platform,
        title,
        price: currentPrice,
        currency,
      },
      comparisons,
      cheapest,
      cached: false,
      timestamp: new Date().toISOString(),
    };

    // Cache the result for 10 minutes
    await cacheService.set(cacheKey, response, 600);

    return response;
  }

  async searchProducts(params: {
    query: string;
    platforms: string[];
    limit: number;
  }): Promise<ComparisonResult[]> {
    const { query, platforms, limit } = params;

    const platformServices: Record<string, any> = {
      amazon: amazonService,
      flipkart: flipkartService,
      myntra: myntraService,
      alibaba: alibabaService,
      indiamart: indiamartService,
    };

    const promises = platforms.map(async (platform) => {
      const service = platformServices[platform];
      if (!service) return [];

      try {
        const results = await service.search(query, limit);
        return results.map((r: any) => ({
          ...r,
          platform,
        }));
      } catch (error) {
        console.error(`Error searching ${platform}:`, error);
        return [];
      }
    });

    const results = await Promise.allSettled(promises);
    const allResults: ComparisonResult[] = results
      .filter((r) => r.status === 'fulfilled')
      .flatMap((r) => (r as PromiseFulfilledResult<ComparisonResult[]>).value);

    // Sort by price (ascending)
    return allResults.sort((a, b) => a.price - b.price).slice(0, limit * platforms.length);
  }
}

export const priceComparisonService = new PriceComparisonService();

