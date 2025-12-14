#!/bin/bash

# Start backend server script

echo "Starting backend server..."

# Check if .env exists
if [ ! -f "backend/.env" ]; then
    echo "❌ .env file not found!"
    echo "Please create backend/.env from backend/.env.example"
    exit 1
fi

# Check if node_modules exists
if [ ! -d "backend/node_modules" ]; then
    echo "Installing dependencies..."
    cd backend
    npm install
    cd ..
fi

# Start server
echo "Starting server on http://localhost:3000"
cd backend
npm run dev

