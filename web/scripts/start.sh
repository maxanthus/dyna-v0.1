#!/bin/bash

# Dyna Web Startup Script

set -e

echo "🚀 Starting Dyna Web..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js >= 22.9.0"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 22 ]; then
    echo "❌ Node.js version 22 or higher is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "⚠️  .env.local not found. Creating from .env.example..."
    if [ -f .env.example ]; then
        cp .env.example .env.local
        echo "📝 Please edit .env.local with your configuration"
    else
        echo "❌ .env.example not found. Please create .env.local manually"
        exit 1
    fi
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Check if .next exists for production mode
if [ "$1" = "production" ]; then
    if [ ! -d ".next" ]; then
        echo "🏗️  Building for production..."
        npm run build
    fi
    echo "🚀 Starting production server..."
    npm start
else
    echo "🚀 Starting development server..."
    npm run dev
fi
