import axios from 'axios';
import * as cheerio from 'cheerio';
import { PlatformService, ProductSearchResult } from './base';

class MyntraService implements PlatformService {
  private baseUrl = 'https://www.myntra.com';

  async searchProduct(title: string, productId?: string): Promise<ProductSearchResult | null> {
    try {
      const results = await this.search(title, 1);
      return results.length > 0 ? results[0] : null;
    } catch (error) {
      console.error('Myntra search error:', error);
      return null;
    }
  }

  async search(query: string, limit: number = 5): Promise<ProductSearchResult[]> {
    try {
      // Myntra doesn't have a public API, so we'll use web scraping
      // Note: This should be done with proper rate limiting and respect for robots.txt
      
      const searchUrl = `${this.baseUrl}/search/${encodeURIComponent(query)}`;
      
      const response = await axios.get(searchUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
        timeout: 10000,
      });

      const $ = cheerio.load(response.data);
      const products: ProductSearchResult[] = [];

      // Myntra product selectors (may need to be updated based on actual page structure)
      $('.product-base, .product-productMetaInfo').slice(0, limit).each((index, element) => {
        try {
          const $el = $(element);
          const title = $el.find('.product-product, .product-brand').text().trim();
          const priceText = $el.find('.product-discountedPrice, .product-price').text().trim();
          const price = parseFloat(priceText.replace(/[₹,]/g, '')) || 0;
          const imageUrl = $el.find('img').attr('src') || $el.find('img').attr('data-src') || '';
          const productLink = $el.find('a').attr('href') || '';
          const productUrl = productLink.startsWith('http') 
            ? productLink 
            : `${this.baseUrl}${productLink}`;

          if (title && price > 0) {
            products.push({
              platform: 'myntra',
              title,
              price,
              currency: 'INR',
              availability: 'in_stock', // Assume in stock if listed
              imageUrl,
              productUrl,
              lastUpdated: new Date().toISOString(),
            });
          }
        } catch (error) {
          console.error('Error parsing Myntra product:', error);
        }
      });

      return products;
    } catch (error: any) {
      console.error('Myntra search error:', error.message);
      return [];
    }
  }
}

export const myntraService = new MyntraService();

