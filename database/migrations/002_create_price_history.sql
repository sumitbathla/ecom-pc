-- Create price_history table (optional, for future features)
CREATE TABLE IF NOT EXISTS price_history (
    id SERIAL PRIMARY KEY,
    product_identifier VARCHAR(255) NOT NULL,
    platform VARCHAR(50) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) NOT NULL,
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_price_history_product ON price_history(product_identifier, platform, recorded_at);
CREATE INDEX IF NOT EXISTS idx_price_history_recorded ON price_history(recorded_at);

