-- Create product_cache table
CREATE TABLE IF NOT EXISTS product_cache (
    id SERIAL PRIMARY KEY,
    cache_key VARCHAR(255) UNIQUE NOT NULL,
    data JSONB NOT NULL,
    cached_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_product_cache_key ON product_cache(cache_key);
CREATE INDEX IF NOT EXISTS idx_product_cache_expires ON product_cache(expires_at);

-- Create function to clean expired cache entries
CREATE OR REPLACE FUNCTION clean_expired_cache()
RETURNS void AS $$
BEGIN
    DELETE FROM product_cache WHERE expires_at < NOW();
END;
$$ LANGUAGE plpgsql;

