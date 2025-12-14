import { PriceComparisonResponse } from '../../shared/types';

const OVERLAY_ID = 'price-compare-overlay';
const OVERLAY_TOGGLE_ID = 'price-compare-toggle';

let overlayElement: HTMLElement | null = null;
let isMinimized = false;

export function injectOverlay(data: PriceComparisonResponse | any): void {
  // Remove existing overlay if any
  removeOverlay();

  // Create overlay container
  overlayElement = document.createElement('div');
  overlayElement.id = OVERLAY_ID;
  overlayElement.className = 'price-compare-overlay';

  // Generate overlay content
  overlayElement.innerHTML = generateOverlayHTML(data);

  // Append to body
  document.body.appendChild(overlayElement);

  // Attach event listeners
  attachEventListeners();

  // Animate in
  setTimeout(() => {
    overlayElement?.classList.add('show');
  }, 10);
}

export function removeOverlay(): void {
  const existing = document.getElementById(OVERLAY_ID);
  if (existing) {
    existing.classList.remove('show');
    setTimeout(() => {
      existing.remove();
    }, 300);
  }
  overlayElement = null;
  isMinimized = false;
}

function generateOverlayHTML(data: PriceComparisonResponse | any): string {
  if (!data.success && data.error) {
    return generateErrorHTML(data.error);
  }

  const { originalProduct, comparisons, cheapest } = data;

  let html = `
    <div class="price-compare-header">
      <h3>Price Comparison</h3>
      <div class="price-compare-actions">
        <button class="price-compare-minimize" id="${OVERLAY_TOGGLE_ID}" title="Minimize">
          <span>−</span>
        </button>
        <button class="price-compare-close" title="Close">×</button>
      </div>
    </div>
    <div class="price-compare-content">
      <div class="price-compare-current">
        <div class="platform-badge current">${originalProduct.platform}</div>
        <div class="product-title">${escapeHtml(originalProduct.title)}</div>
        ${originalProduct.price ? `<div class="product-price current">₹${formatPrice(originalProduct.price)}</div>` : ''}
      </div>
      <div class="price-compare-list">
  `;

  if (comparisons.length === 0) {
    html += `
      <div class="price-compare-empty">
        <p>No price comparisons found</p>
      </div>
    `;
  } else {
    comparisons.forEach((comparison: any) => {
      const isCheapest = cheapest && comparison.platform === cheapest.platform;
      const savings = comparison.savings || 0;
      const savingsPercentage = comparison.savingsPercentage || 0;

      html += `
        <div class="price-compare-item ${isCheapest ? 'cheapest' : ''}">
          <div class="platform-badge ${isCheapest ? 'best' : ''}">${comparison.platform}</div>
          <div class="product-info">
            <div class="product-title">${escapeHtml(comparison.title)}</div>
            <div class="product-price">₹${formatPrice(comparison.price)}</div>
            ${savings > 0 ? `
              <div class="product-savings">
                Save ₹${formatPrice(savings)} (${savingsPercentage.toFixed(1)}%)
              </div>
            ` : ''}
          </div>
          <a href="${comparison.productUrl || '#'}" target="_blank" class="price-compare-link">
            View Product →
          </a>
        </div>
      `;
    });
  }

  html += `
      </div>
    </div>
  `;

  return html;
}

function generateErrorHTML(error: any): string {
  return `
    <div class="price-compare-header">
      <h3>Price Comparison</h3>
      <button class="price-compare-close" title="Close">×</button>
    </div>
    <div class="price-compare-content">
      <div class="price-compare-error">
        <p>Unable to fetch price comparison</p>
        <p class="error-message">${escapeHtml(error.message || 'Unknown error')}</p>
        <button class="price-compare-retry">Retry</button>
      </div>
    </div>
  `;
}

function attachEventListeners(): void {
  if (!overlayElement) return;

  // Close button
  const closeBtn = overlayElement.querySelector('.price-compare-close');
  closeBtn?.addEventListener('click', removeOverlay);

  // Minimize button
  const minimizeBtn = overlayElement.querySelector(`#${OVERLAY_TOGGLE_ID}`);
  minimizeBtn?.addEventListener('click', () => {
    isMinimized = !isMinimized;
    overlayElement?.classList.toggle('minimized', isMinimized);
    const toggleSpan = minimizeBtn.querySelector('span');
    if (toggleSpan) {
      toggleSpan.textContent = isMinimized ? '+' : '−';
    }
  });

  // Retry button (if error state)
  const retryBtn = overlayElement.querySelector('.price-compare-retry');
  retryBtn?.addEventListener('click', () => {
    // Trigger re-comparison
    window.location.reload();
  });
}

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatPrice(price: number): string {
  return price.toLocaleString('en-IN', {
    maximumFractionDigits: 0,
  });
}

