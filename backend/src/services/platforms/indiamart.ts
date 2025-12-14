import axios from 'axios';
import * as cheerio from 'cheerio';
import { PlatformService, ProductSearchResult } from './base';

class IndiaMARTService implements PlatformService {
  private baseUrl = 'https://www.indiamart.com';

  async searchProduct(title: string, productId?: string): Promise<ProductSearchResult | null> {
    try {
      const results = await this.search(title, 1);
      return results.length > 0 ? results[0] : null;
    } catch (error) {
      console.error('IndiaMART search error:', error);
      return null;
    }
  }

  async search(query: string, limit: number = 5): Promise<ProductSearchResult[]> {
    try {
      // IndiaMART is primarily B2B, may not have public API
      // Using web scraping as fallback
      
      const searchUrl = `${this.baseUrl}/search.php?q=${encodeURIComponent(query)}`;
      
      const response = await axios.get(searchUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
        timeout: 10000,
      });

      const $ = cheerio.load(response.data);
      const products: ProductSearchResult[] = [];

      // IndiaMART product selectors (may need to be updated)
      $('.prd-list-item, .product-item').slice(0, limit).each((index, element) => {
        try {
          const $el = $(element);
          const title = $el.find('.prd-name, .product-title, h3').text().trim();
          const priceText = $el.find('.prd-price, .price, .product-price').text().trim();
          const price = parseFloat(priceText.replace(/[₹,]/g, '')) || 0;
          const imageUrl = $el.find('img').attr('src') || $el.find('img').attr('data-src') || '';
          const productLink = $el.find('a').attr('href') || '';
          const productUrl = productLink.startsWith('http') 
            ? productLink 
            : `${this.baseUrl}${productLink}`;

          if (title && price > 0) {
            products.push({
              platform: 'indiamart',
              title,
              price,
              currency: 'INR',
              availability: 'in_stock', // Assume available if listed
              imageUrl,
              productUrl,
              lastUpdated: new Date().toISOString(),
            });
          }
        } catch (error) {
          console.error('Error parsing IndiaMART product:', error);
        }
      });

      return products;
    } catch (error: any) {
      console.error('IndiaMART search error:', error.message);
      return [];
    }
  }
}

export const indiamartService = new IndiaMARTService();

