export interface ProductInfo {
  platform: string;
  productId?: string;
  title: string;
  price?: number;
  currency?: string;
  imageUrl?: string;
}

export function detectCurrentPlatform(): string | null {
  const hostname = window.location.hostname.toLowerCase();
  
  if (hostname.includes('amazon')) return 'amazon';
  if (hostname.includes('flipkart')) return 'flipkart';
  if (hostname.includes('myntra')) return 'myntra';
  if (hostname.includes('alibaba')) return 'alibaba';
  if (hostname.includes('indiamart')) return 'indiamart';
  
  return null;
}

export function extractAmazonProduct(): ProductInfo | null {
  // Amazon URL patterns: /dp/{ASIN} or /gp/product/{ASIN}
  const asinMatch = window.location.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/);
  if (!asinMatch) return null;

  const asin = asinMatch[1];
  const titleElement = document.querySelector('#productTitle');
  const priceElement = document.querySelector('.a-price-whole, .a-offscreen');
  const imageElement = document.querySelector('#landingImage, #imgBlkFront');

  const title = titleElement?.textContent?.trim() || '';
  const priceText = priceElement?.textContent?.replace(/[₹$,]/g, '') || '';
  const price = parseFloat(priceText.replace(/,/g, '')) || undefined;
  const imageUrl = (imageElement as HTMLImageElement)?.src || '';

  if (!title) return null;

  return {
    platform: 'amazon',
    productId: asin,
    title,
    price,
    currency: 'INR',
    imageUrl,
  };
}

export function extractFlipkartProduct(): ProductInfo | null {
  // Flipkart URL pattern: /p/{product-slug}/{product-id}
  const urlMatch = window.location.pathname.match(/\/p\/([^/]+)\/([^/?]+)/);
  if (!urlMatch) return null;

  const productId = urlMatch[2];
  const titleElement = document.querySelector('span.B_NuCI, h1.yhB1nd');
  const priceElement = document.querySelector('div._30jeq3._16Jk6d, ._30jeq3');
  const imageElement = document.querySelector('._396cs4._2amPTt._3P9x9X, img._2r_T1I');

  const title = titleElement?.textContent?.trim() || '';
  const priceText = priceElement?.textContent?.replace(/[₹,]/g, '') || '';
  const price = parseFloat(priceText) || undefined;
  const imageUrl = (imageElement as HTMLImageElement)?.src || '';

  if (!title) return null;

  return {
    platform: 'flipkart',
    productId,
    title,
    price,
    currency: 'INR',
    imageUrl,
  };
}

export function extractMyntraProduct(): ProductInfo | null {
  // Myntra URL pattern: /product/{product-name}/{product-id}
  const urlMatch = window.location.pathname.match(/\/product\/([^/]+)\/(\d+)/);
  if (!urlMatch) return null;

  const productId = urlMatch[2];
  const titleElement = document.querySelector('h1.pdp-name, .pdp-product-name');
  const priceElement = document.querySelector('.pdp-price, .pdp-product-price');
  const imageElement = document.querySelector('.image-grid-image img, .pdp-product-images img');

  const title = titleElement?.textContent?.trim() || '';
  const priceText = priceElement?.textContent?.replace(/[₹,]/g, '') || '';
  const price = parseFloat(priceText) || undefined;
  const imageUrl = (imageElement as HTMLImageElement)?.src || '';

  if (!title) return null;

  return {
    platform: 'myntra',
    productId,
    title,
    price,
    currency: 'INR',
    imageUrl,
  };
}

export function extractAlibabaProduct(): ProductInfo | null {
  // Alibaba URL pattern: /product-detail/{product-id}.html
  const urlMatch = window.location.pathname.match(/\/product-detail\/(\d+)\.html/);
  if (!urlMatch) return null;

  const productId = urlMatch[1];
  const titleElement = document.querySelector('.product-title-text, h1.product-title');
  const priceElement = document.querySelector('.price-value, .product-price');
  const imageElement = document.querySelector('.detail-gallery-main img, .product-image img');

  const title = titleElement?.textContent?.trim() || '';
  const priceText = priceElement?.textContent?.replace(/[$,\s]/g, '') || '';
  const price = parseFloat(priceText) || undefined;
  const imageUrl = (imageElement as HTMLImageElement)?.src || '';

  if (!title) return null;

  return {
    platform: 'alibaba',
    productId,
    title,
    price,
    currency: 'USD',
    imageUrl,
  };
}

export function extractIndiaMARTProduct(): ProductInfo | null {
  // IndiaMART URL pattern: /product/{product-name}-{product-id}.html
  const urlMatch = window.location.pathname.match(/\/product\/([^-]+)-(\d+)\.html/);
  if (!urlMatch) return null;

  const productId = urlMatch[2];
  const titleElement = document.querySelector('h1.prod-title, .product-title');
  const priceElement = document.querySelector('.price-box .price, .product-price');
  const imageElement = document.querySelector('.prod-img img, .product-image img');

  const title = titleElement?.textContent?.trim() || '';
  const priceText = priceElement?.textContent?.replace(/[₹,]/g, '') || '';
  const price = parseFloat(priceText) || undefined;
  const imageUrl = (imageElement as HTMLImageElement)?.src || '';

  if (!title) return null;

  return {
    platform: 'indiamart',
    productId,
    title,
    price,
    currency: 'INR',
    imageUrl,
  };
}

export function extractProductInfo(): ProductInfo | null {
  const platform = detectCurrentPlatform();
  if (!platform) return null;

  switch (platform) {
    case 'amazon':
      return extractAmazonProduct();
    case 'flipkart':
      return extractFlipkartProduct();
    case 'myntra':
      return extractMyntraProduct();
    case 'alibaba':
      return extractAlibabaProduct();
    case 'indiamart':
      return extractIndiaMARTProduct();
    default:
      return null;
  }
}

