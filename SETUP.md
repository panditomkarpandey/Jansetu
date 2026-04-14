# JanSetu Backend Setup Guide

This guide covers setting up the JanSetu backend for both local development and cloud deployment.

## 🚀 Quick Start (Local Development)

### Prerequisites

- Node.js 18+
- npm/yarn
- PostgreSQL (local) OR Neon account (free cloud database)

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

The postinstall script will automatically generate Prisma client.

### Step 2: Configure Environment

The `.env.local` file is pre-configured with cloud services (Neon, Upstash, Firebase, etc.).

For **local PostgreSQL**, edit `.env.local`:

```env
# Option A: Local PostgreSQL (requires local setup)
DATABASE_URL=postgresql://postgres:password@localhost:5432/jansetu_dev?sslmode=disable

# Option B: Neon (Free cloud database - recommended)
DATABASE_URL=postgresql://neondb_owner:...@ep-royal-sky-...aws.neon.tech/neondb?sslmode=require
```

### Step 3: Setup Database

**First time only:**

```bash
# Create tables from schema
npm run db:push:dev

# Or if you want migration history:
npm run db:migrate:dev
```

**Subsequent times:**

```bash
# Sync schema changes
npm run db:push:dev

# Or apply migrations
npm run db:migrate:dev
```

### Step 4: Start Development Server

```bash
npm run dev
```

Server runs on `http://localhost:5000`  
API health check: `http://localhost:5000/health`

---

## ☁️ Cloud Deployment (Render.com)

### Prerequisites

- Render.com account (free)
- PostgreSQL database (Neon)
- Redis database (Upstash)
- GitHub repository

### Step 1: Setup Cloud Services

#### 1. PostgreSQL (Neon.tech)

1. Go to https://neon.tech (free tier available)
2. Create project → Copy connection string
3. Update `DATABASE_URL` in Render

#### 2. Redis (Upstash.io)

1. Go to https://upstash.com (free tier: 10,000 commands/day)
2. Create database → Copy REST URL and Token
3. Update `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`

#### 3. Firebase Admin

1. No additional setup needed - using shared project
2. Credentials already in `.env.production`

### Step 2: Deploy to Render

1. Push code to GitHub
2. Login to Render.com
3. Create Web Service:
   - Connect GitHub repo
   - Root directory: `backend`
   - Build: `npm install && npm run build`
   - Start: `npm start`
   - Port: `5000`

4. Add Environment Variables in Render Dashboard:

   ```
   NODE_ENV = production
   DATABASE_URL = <from Neon>
   UPSTASH_REDIS_REST_URL = <from Upstash>
   UPSTASH_REDIS_REST_TOKEN = <from Upstash>
   [other vars as needed]
   ```

5. Render automatically runs:
   - `npm install` → Install dependencies
   - `npx prisma generate` → Generate Prisma client (via postinstall)
   - `npm run build` → Build TypeScript
   - `npx prisma migrate deploy` → Apply migrations (preDeployCommand in render.yaml)
   - `npm start` → Start server

### Step 3: Database Migrations

For cloud migrations:

1. Create migration locally:

   ```bash
   npm run db:migrate:dev -- --name add_new_feature
   ```

2. Commit migration files to git:

   ```bash
   git add prisma/migrations/
   git commit -m "migration: add new feature"
   ```

3. Push to GitHub - Render will auto-apply migration on deploy

---

## 📝 Environment Files Explained

- **`.env.example`** - Template for all variables (check this first!)
- **`.env.local`** - Local development (git-ignored, use cloud services)
- **`.env.production`** - Cloud production settings (never commit, use Render dashboard)
- **`.gitignore`** - Prevents .env files from being committed

### Never Commit These!

```
.env
.env.*.local
.env.production
```

---

## 🔧 Common Commands

### Development

```bash
npm run dev              # Start dev server with hot reload
npm run db:studio       # Open Prisma Studio GUI
npm run db:push:dev     # Sync schema without migrations
npm run db:migrate:dev  # Create and apply migration
npm run db:seed         # Run seed script
npm run type:check      # Check TypeScript types
```

### Production

```bash
npm run build           # Build project
npm start               # Start production server (requires NODE_ENV=production)
npm run db:migrate      # Apply migrations (Render does this automatically)
```

---

## 🐛 Troubleshooting

### Error: `DATABASE_URL` is required

- ✅ Check `.env.local` has `DATABASE_URL`
- ✅ Verify PostgreSQL is running (if using local)
- ✅ Test connection: `psql <DATABASE_URL>`

### Prisma Generate Fails

```bash
# Clear and regenerate
rm -rf node_modules/.prisma
npm run db:generate
```

### Port 5000 Already in Use

```bash
# Use different port
PORT=5001 npm run dev

# Or kill existing process
lsof -i :5000 | grep -v PID | awk '{print $2}' | xargs kill -9
```

### Migrations Not Applying

```bash
# Check migration status
npx prisma migrate status

# Resolve conflicts
npx prisma migrate resolve --rolled-back <migration_name>
```

### Connection Pool Issues (Neon)

- Neon free tier has connection limits
- Already configured with connection pooling in schema
- Monitor: https://console.neon.tech

---

## 📊 Architecture Overview

```
┌─────────────────────────────────────────┐
│         Frontend (Vite + React)         │
│        (Vercel/Netlify)                 │
└──────────────────┬──────────────────────┘
                   │ HTTPS
┌──────────────────▼──────────────────────┐
│       Backend (Express + Prisma)        │
│        (Render.com)                     │
└──────────┬──────────────────┬───────────┘
           │                  │
        HTTP/1.1           HTTP/REST
           │                  │
    ┌──────▼────────┐  ┌──────▼──────────┐
    │  PostgreSQL   │  │  Redis/Upstash  │
    │   (Neon)      │  │  (Caching)      │
    └───────────────┘  └─────────────────┘

┌────────────────────────────────────────┐
│  External Services (Firebase, Groq, etc)
└────────────────────────────────────────┘
```

---

## 🔐 Security Notes

1. **Never commit `.env` files** - Git will prevent this via `.gitignore`
2. **Use strong credentials** - Especially Firebase private key
3. **Rotate tokens regularly** - Especially API keys
4. **Enable HTTPS only** - Production URLs must use HTTPS
5. **CORS configured** - Only allows frontend URLs

---

## 📚 Additional Resources

- [Prisma Docs](https://www.prisma.io/docs/)
- [Neon PostgreSQL Docs](https://neon.tech/docs/)
- [Upstash Redis Docs](https://upstash.com/docs/)
- [Render Deployment Docs](https://docs.render.com/)
- [Express.js Guide](https://expressjs.com/)

---

## ✅ Validation Checklist

Before deploying:

- [ ] `npm run type:check` passes (no TypeScript errors)
- [ ] `npm run build` succeeds
- [ ] `.env.local` is configured
- [ ] Database connection works
- [ ] `npm run dev` starts without errors
- [ ] API endpoints respond at `http://localhost:5000/health`
- [ ] All required env vars are set (see `src/config/env.ts`)

For cloud deployment:

- [ ] All env vars added to Render dashboard
- [ ] Database migrations committed to git
- [ ] GitHub repo connected to Render
- [ ] Build command: `npm install && npm run build`
- [ ] Start command: `npm start`
