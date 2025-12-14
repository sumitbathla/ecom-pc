-- Create api_usage_logs table
CREATE TABLE IF NOT EXISTS api_usage_logs (
    id SERIAL PRIMARY KEY,
    platform VARCHAR(50) NOT NULL,
    endpoint VARCHAR(255),
    status_code INTEGER,
    response_time_ms INTEGER,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_agent TEXT
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_api_logs_platform_time ON api_usage_logs(platform, timestamp);
CREATE INDEX IF NOT EXISTS idx_api_logs_timestamp ON api_usage_logs(timestamp);

