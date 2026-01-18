#!/bin/bash

# Arbitrage Flow Bot - Quick Setup Script
# This script helps you set up the bot quickly

set -e

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                                                                  ║"
echo "║        🎯 Arbitrage Flow Bot - Quick Setup                      ║"
echo "║                                                                  ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Check Node.js version
echo "📋 Checking Node.js version..."
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js 18+ is required. You have $(node -v)"
    exit 1
fi
echo "✅ Node.js version: $(node -v)"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp .env.example .env
    echo "✅ .env file created"
    echo ""
    echo "⚠️  IMPORTANT: Edit .env file to add your Telegram bot credentials!"
    echo "   nano .env"
    echo ""
else
    echo "✅ .env file already exists"
fi

# Install dependencies
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed"
    echo ""
else
    echo "✅ Dependencies already installed"
fi

# Install Playwright browser
echo "🌐 Installing Playwright browser..."
npx playwright install chromium
echo "✅ Playwright browser installed"
echo ""

# Build the project
echo "🔨 Building the project..."
npm run build
echo "✅ Build completed"
echo ""

# Create logs directory
if [ ! -d "logs" ]; then
    mkdir -p logs
    echo "✅ Created logs directory"
fi

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                  ✅ Setup Complete!                            ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo "🚀 Next Steps:"
echo ""
echo "1. Edit configuration:"
echo "   nano .env"
echo ""
echo "2. Run the demo:"
echo "   node demo.js"
echo ""
echo "3. Start the bot in development mode:"
echo "   npm run dev"
echo ""
echo "4. View logs:"
echo "   tail -f logs/ARBITRAGE.log"
echo ""
echo "5. Deploy to production:"
echo "   npm run pm2:start"
echo ""
echo "📖 For more information, see README.md and QUICKSTART.md"
echo ""
echo "🎯 Happy arbitrage hunting!"
echo ""
