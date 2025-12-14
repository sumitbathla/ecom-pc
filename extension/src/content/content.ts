import { extractProductInfo } from './platformDetector';
import { injectOverlay, removeOverlay } from './overlay/overlay';

// Check if we're on a product page
function isProductPage(): boolean {
  const productInfo = extractProductInfo();
  return productInfo !== null;
}

// Main content script execution
(function () {
  'use strict';

  // Wait for page to load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    const productInfo = extractProductInfo();
    
    if (!productInfo) {
      return; // Not a product page
    }

    console.log('PriceCompare: Product detected', productInfo);

    // Send message to background script
    chrome.runtime.sendMessage(
      {
        action: 'comparePrices',
        productInfo: productInfo,
      },
      (response) => {
        if (chrome.runtime.lastError) {
          console.error('PriceCompare: Error sending message', chrome.runtime.lastError);
          return;
        }

        if (response && response.success && response.comparisons) {
          injectOverlay(response);
        } else if (response && response.error) {
          console.error('PriceCompare: API error', response.error);
          // Show error state in overlay
          injectOverlay({
            success: false,
            error: response.error,
            originalProduct: productInfo,
            comparisons: [],
          });
        }
      }
    );

    // Listen for messages from background script
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.action === 'updateComparison') {
        if (message.data) {
          injectOverlay(message.data);
        } else {
          removeOverlay();
        }
      }
      return true;
    });

    // Handle page navigation (SPA)
    let lastUrl = location.href;
    new MutationObserver(() => {
      const url = location.href;
      if (url !== lastUrl) {
        lastUrl = url;
        // Remove old overlay and reinitialize
        removeOverlay();
        setTimeout(init, 1000); // Wait for page to update
      }
    }).observe(document, { subtree: true, childList: true });
  }
})();

