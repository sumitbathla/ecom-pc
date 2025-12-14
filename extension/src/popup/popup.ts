import { PriceComparisonResponse } from '../shared/types';
import { API_BASE_URL } from '../shared/config';

// DOM elements
const searchInput = document.getElementById('searchInput') as HTMLInputElement;
const searchButton = document.getElementById('searchButton') as HTMLButtonElement;
const recentComparisons = document.getElementById('recentComparisons') as HTMLElement;
const statusDot = document.getElementById('statusDot') as HTMLElement;
const statusText = document.getElementById('statusText') as HTMLElement;
const settingsLink = document.getElementById('settingsLink') as HTMLAnchorElement;
const helpLink = document.getElementById('helpLink') as HTMLAnchorElement;

// Load recent comparisons on popup open
document.addEventListener('DOMContentLoaded', () => {
  loadRecentComparisons();
  updateStatus('ready');
});

// Search functionality
searchButton.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    handleSearch();
  }
});

// Settings link
settingsLink.addEventListener('click', (e) => {
  e.preventDefault();
  chrome.runtime.openOptionsPage();
});

// Help link
helpLink.addEventListener('click', (e) => {
  e.preventDefault();
  chrome.tabs.create({ url: 'https://github.com/your-repo/price-compare-extension' });
});

async function handleSearch(): Promise<void> {
  const query = searchInput.value.trim();
  if (!query) {
    return;
  }

  updateStatus('searching');
  searchButton.disabled = true;

  try {
    const response = await fetch(`${API_BASE_URL}/search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        platforms: ['amazon', 'flipkart', 'myntra', 'alibaba', 'indiamart'],
        limit: 5,
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.results && data.results.length > 0) {
      // Save to recent comparisons
      await saveRecentComparison(query, data.results);
      loadRecentComparisons();
      
      // Open results in new tab or show in popup
      updateStatus('success');
    } else {
      updateStatus('no-results');
    }
  } catch (error) {
    console.error('Search error:', error);
    updateStatus('error');
  } finally {
    searchButton.disabled = false;
  }
}

async function loadRecentComparisons(): Promise<void> {
  try {
    const result = await chrome.storage.local.get('recentComparisons');
    const recent = result.recentComparisons || [];

    if (recent.length === 0) {
      recentComparisons.innerHTML = '<p class="empty-state">No recent comparisons</p>';
      return;
    }

    recentComparisons.innerHTML = recent
      .slice(0, 5)
      .map((item: any) => `
        <div class="recent-item" data-query="${escapeHtml(item.query)}">
          <div class="recent-item-title">${escapeHtml(item.query)}</div>
          <div class="recent-item-platform">${item.platforms?.join(', ') || 'All platforms'}</div>
        </div>
      `)
      .join('');

    // Add click handlers
    recentComparisons.querySelectorAll('.recent-item').forEach((item) => {
      item.addEventListener('click', () => {
        const query = item.getAttribute('data-query');
        if (query) {
          searchInput.value = query;
          handleSearch();
        }
      });
    });
  } catch (error) {
    console.error('Error loading recent comparisons:', error);
  }
}

async function saveRecentComparison(query: string, results: any[]): Promise<void> {
  try {
    const result = await chrome.storage.local.get('recentComparisons');
    const recent = result.recentComparisons || [];

    // Add to beginning, remove duplicates, limit to 10
    const updated = [
      { query, results, timestamp: Date.now() },
      ...recent.filter((item: any) => item.query !== query),
    ].slice(0, 10);

    await chrome.storage.local.set({ recentComparisons: updated });
  } catch (error) {
    console.error('Error saving recent comparison:', error);
  }
}

function updateStatus(status: 'ready' | 'searching' | 'success' | 'error' | 'no-results'): void {
  statusDot.className = 'status-dot';
  
  switch (status) {
    case 'ready':
      statusText.textContent = 'Ready';
      statusDot.style.background = '#10b981';
      break;
    case 'searching':
      statusText.textContent = 'Searching...';
      statusDot.style.background = '#f59e0b';
      break;
    case 'success':
      statusText.textContent = 'Found results';
      statusDot.style.background = '#10b981';
      break;
    case 'error':
      statusText.textContent = 'Error occurred';
      statusDot.style.background = '#ef4444';
      break;
    case 'no-results':
      statusText.textContent = 'No results found';
      statusDot.style.background = '#6b7280';
      break;
  }
}

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

