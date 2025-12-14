# Testing Checklist

## Pre-Deployment Testing

### Backend API Testing

- [ ] **Health Check**
  - [ ] GET `/api/v1/health` returns 200
  - [ ] Response includes database status
  - [ ] Response includes Redis status
  - [ ] Response includes platform statuses

- [ ] **Compare Endpoint**
  - [ ] POST `/api/v1/compare` with valid data returns 200
  - [ ] Returns price comparisons
  - [ ] Handles missing fields (returns 400)
  - [ ] Handles invalid platform (returns 400)
  - [ ] Caching works (second request is faster)

- [ ] **Search Endpoint**
  - [ ] POST `/api/v1/search` with query returns results
  - [ ] Handles empty query (returns 400)
  - [ ] Respects limit parameter
  - [ ] Filters by platforms correctly

- [ ] **Error Handling**
  - [ ] Invalid JSON returns proper error
  - [ ] Missing required fields returns 400
  - [ ] Server errors return 500
  - [ ] Error messages are user-friendly

- [ ] **Rate Limiting**
  - [ ] Too many requests returns 429
  - [ ] Rate limit headers are present
  - [ ] Rate limit resets correctly

### Database Testing

- [ ] **Connection**
  - [ ] Backend connects to PostgreSQL
  - [ ] Backend connects to Redis
  - [ ] Connection errors are handled gracefully

- [ ] **Caching**
  - [ ] Cache entries are created
  - [ ] Cache expires correctly
  - [ ] Cache retrieval works
  - [ ] Database fallback works if Redis fails

### Extension Testing

- [ ] **Installation**
  - [ ] Extension loads without errors
  - [ ] No console errors on load
  - [ ] Manifest is valid

- [ ] **Product Detection**
  - [ ] Detects Amazon products
  - [ ] Detects Flipkart products
  - [ ] Detects Myntra products
  - [ ] Detects Alibaba products
  - [ ] Detects IndiaMART products
  - [ ] Doesn't trigger on non-product pages

- [ ] **UI Components**
  - [ ] Overlay appears on product pages
  - [ ] Overlay shows correct product info
  - [ ] Price comparison displays correctly
  - [ ] Cheapest option is highlighted
  - [ ] Links work correctly
  - [ ] Minimize/maximize works
  - [ ] Close button works

- [ ] **Popup Interface**
  - [ ] Popup opens without errors
  - [ ] Search functionality works
  - [ ] Recent comparisons display
  - [ ] Settings link works

- [ ] **API Communication**
  - [ ] Extension calls backend API
  - [ ] Responses are handled correctly
  - [ ] Errors are displayed to user
  - [ ] Caching works in browser storage

- [ ] **Error Handling**
  - [ ] Network errors are handled
  - [ ] API errors are displayed
  - [ ] Invalid responses are handled
  - [ ] Extension doesn't crash on errors

### Cross-Platform Testing

- [ ] **Amazon**
  - [ ] Product detection works
  - [ ] Price extraction works
  - [ ] Comparison shows other platforms

- [ ] **Flipkart**
  - [ ] Product detection works
  - [ ] Price extraction works
  - [ ] Comparison shows other platforms

- [ ] **Myntra**
  - [ ] Product detection works
  - [ ] Price extraction works
  - [ ] Comparison shows other platforms

- [ ] **Alibaba**
  - [ ] Product detection works
  - [ ] Price extraction works
  - [ ] Currency conversion works

- [ ] **IndiaMART**
  - [ ] Product detection works
  - [ ] Price extraction works
  - [ ] Comparison shows other platforms

### Browser Compatibility

- [ ] **Chrome**
  - [ ] Extension loads
  - [ ] All features work
  - [ ] No console errors

- [ ] **Edge**
  - [ ] Extension loads
  - [ ] All features work
  - [ ] No console errors

- [ ] **Firefox**
  - [ ] Extension loads
  - [ ] All features work
  - [ ] No console errors

### Performance Testing

- [ ] **Response Times**
  - [ ] API responds in < 2 seconds
  - [ ] Extension loads quickly
  - [ ] Overlay appears quickly
  - [ ] No lag when scrolling

- [ ] **Resource Usage**
  - [ ] Extension doesn't slow down browser
  - [ ] Memory usage is reasonable
  - [ ] CPU usage is minimal

### Security Testing

- [ ] **Input Validation**
  - [ ] Malicious input is sanitized
  - [ ] SQL injection attempts fail
  - [ ] XSS attempts are prevented

- [ ] **API Security**
  - [ ] Rate limiting works
  - [ ] CORS is configured correctly
  - [ ] Sensitive data is not exposed

## Production Readiness

- [ ] **Environment Variables**
  - [ ] All required vars are set
  - [ ] No hardcoded secrets
  - [ ] Production values are different from dev

- [ ] **Logging**
  - [ ] Errors are logged
  - [ ] API calls are logged
  - [ ] Logs don't contain sensitive data

- [ ] **Monitoring**
  - [ ] Health check endpoint works
  - [ ] Error tracking is set up
  - [ ] Performance monitoring is active

- [ ] **Documentation**
  - [ ] README is complete
  - [ ] API documentation exists
  - [ ] Setup guide is clear

## Post-Deployment Testing

- [ ] **Deployed Backend**
  - [ ] API is accessible
  - [ ] Health check works
  - [ ] Database connection works
  - [ ] Redis connection works

- [ ] **Extension with Production API**
  - [ ] Extension uses production API URL
  - [ ] All features work
  - [ ] No CORS errors
  - [ ] Performance is acceptable

## Test Scenarios

### Happy Path
1. User visits Amazon product page
2. Extension detects product
3. Overlay shows price comparison
4. User clicks on cheapest option
5. User is redirected to product page

### Error Scenarios
1. Backend is down → Error message shown
2. API returns error → Error message shown
3. Product not found → Empty state shown
4. Network error → Retry option shown

### Edge Cases
1. Very long product title → Truncated correctly
2. Missing price → Handled gracefully
3. Multiple products on page → Correct one detected
4. Page navigation (SPA) → Overlay updates

## Sign-off

- [ ] All critical tests passed
- [ ] No blocking bugs
- [ ] Performance is acceptable
- [ ] Security review completed
- [ ] Ready for production deployment

