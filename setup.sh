#!/bin/bash

# JanSetu Setup Script
# Automates local development setup

set -e

echo "================================"
echo "🚀 JanSetu Setup Script"
echo "================================"
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check Node.js
echo "📋 Checking prerequisites..."
if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js not found${NC}"
    echo "  Install from: https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v)
echo -e "${GREEN}✓ Node.js ${NODE_VERSION}${NC}"

if ! command -v npm &> /dev/null; then
    echo -e "${RED}✗ npm not found${NC}"
    exit 1
fi

NPM_VERSION=$(npm -v)
echo -e "${GREEN}✓ npm ${NPM_VERSION}${NC}"

# Setup Backend
echo ""
echo "================================"
echo "🔧 Setting up Backend"
echo "================================"

if [ ! -f backend/.env.local ]; then
    echo -e "${YELLOW}⚠  backend/.env.local not found${NC}"
    echo "    Copy from backend/.env.example and update DATABASE_URL"
    exit 1
fi

cd backend

echo "📦 Installing dependencies..."
npm install

echo ""
echo "Checking environment variables..."
if ! grep -q "DATABASE_URL" .env.local; then
    echo -e "${RED}✗ DATABASE_URL not found in .env.local${NC}"
    exit 1
fi
echo -e "${GREEN}✓ DATABASE_URL configured${NC}"

echo ""
echo "🗂️  Generating Prisma client..."
npm run db:generate

echo ""
echo "📝 Checking TypeScript..."
npm run type:check

echo ""
echo "🏗️  Building..."
npm run build

echo -e "${GREEN}✓ Backend ready!${NC}"
echo ""
echo "To start backend dev server:"
echo "  cd backend && npm run dev"
echo ""

# Setup Frontend
echo "================================"
echo "🎨 Setting up Frontend"
echo "================================"

cd ../frontend

if [ ! -f .env.local ]; then
    echo "📝 Creating frontend/.env.local..."
    cat > .env.local << 'EOF'
VITE_API_URL=http://localhost:5000
VITE_FIREBASE_API_KEY=AIzaSyCelqnOUVQyW0rzd5fu-aTlzbDsdw3J1JY
VITE_FIREBASE_AUTH_DOMAIN=jansetu-5b84b.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=jansetu-5b84b
VITE_SENTRY_DSN=
EOF
    echo -e "${GREEN}✓ .env.local created${NC}"
fi

echo "📦 Installing dependencies..."
npm install

echo ""
echo "📝 Checking TypeScript..."
npm run type:check

echo ""
echo "🏗️  Building..."
npm run build

echo -e "${GREEN}✓ Frontend ready!${NC}"

# Done
echo ""
echo "================================"
echo -e "${GREEN}✅ Setup Complete!${NC}"
echo "================================"
echo ""
echo "Next steps:"
echo ""
echo "1️⃣  Terminal 1 - Start Backend:"
echo "    cd backend"
echo "    npm run dev"
echo ""
echo "2️⃣  Terminal 2 - Start Frontend:"
echo "    cd frontend"
echo "    npm run dev"
echo ""
echo "3️⃣  Open browser:"
echo "    http://localhost:5173"
echo ""
echo "📚 For more help, see SETUP.md"
echo ""
