import axios from 'axios';
import dotenv from 'dotenv';
import { PlatformService, ProductSearchResult } from './base';

dotenv.config();

class FlipkartService implements PlatformService {
  private affiliateId: string;
  private affiliateToken: string;
  private trackingId: string;
  private baseUrl = 'https://affiliate-api.flipkart.net/affiliate/api';

  constructor() {
    this.affiliateId = process.env.FLIPKART_AFFILIATE_ID || '';
    this.affiliateToken = process.env.FLIPKART_AFFILIATE_TOKEN || '';
    this.trackingId = process.env.FLIPKART_TRACKING_ID || '';
  }

  async searchProduct(title: string, productId?: string): Promise<ProductSearchResult | null> {
    try {
      const results = await this.search(title, 1);
      return results.length > 0 ? results[0] : null;
    } catch (error) {
      console.error('Flipkart API error:', error);
      return null;
    }
  }

  async search(query: string, limit: number = 5): Promise<ProductSearchResult[]> {
    try {
      if (!this.affiliateId || !this.affiliateToken) {
        console.warn('Flipkart API credentials not configured');
        return [];
      }

      const url = `${this.baseUrl}/${this.affiliateId}.json`;
      const params = {
        query,
        resultCount: limit,
      };

      const response = await axios.get(url, {
        params,
        headers: {
          'Fk-Affiliate-Id': this.affiliateId,
          'Fk-Affiliate-Token': this.affiliateToken,
        },
      });

      if (response.data && response.data.productInfoList) {
        return response.data.productInfoList.map((item: any) => this.normalizeProduct(item));
      }

      return [];
    } catch (error: any) {
      console.error('Flipkart search error:', error.message);
      return [];
    }
  }

  private normalizeProduct(item: any): ProductSearchResult {
    const product = item.productBaseInfo || item.productBaseInfoV1 || {};
    const pricing = product.productPricing || product.productPricingV1 || {};

    return {
      platform: 'flipkart',
      productId: product.productId,
      title: product.productName || product.title || '',
      price: parseFloat(pricing.sellingPrice?.amount || pricing.maximumRetailPrice?.amount || '0'),
      currency: pricing.sellingPrice?.currency || 'INR',
      availability: product.inStock ? 'in_stock' : 'out_of_stock',
      imageUrl: product.productImage || product.imageUrls?.values?.[0],
      productUrl: product.productUrl || product.productURL,
      lastUpdated: new Date().toISOString(),
    };
  }

  async healthCheck(): Promise<void> {
    if (!this.affiliateId || !this.affiliateToken) {
      throw new Error('Flipkart API credentials not configured');
    }
  }
}

export const flipkartService = new FlipkartService();

