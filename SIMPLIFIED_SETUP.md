# 🚀 JanSetu Setup — Simplified

Your JanSetu project now has a **single, clean environment file** for both local and cloud deployment.

## ✅ What Was Fixed

### Before

- ❌ Multiple `.env` files (`.env`, `.env.local`, `.env.production`)
- ❌ Complex environment loading logic
- ❌ Confusing which file to edit
- ❌ Port 5000 conflicts

### After

- ✅ **Single `.env` file** for local development
- ✅ **`.env.example`** template for reference
- ✅ **Production overrides** via Render.com dashboard (no file needed)
- ✅ Clean, simple configuration
- ✅ Port freed up

---

## 📂 Environment Files

```
backend/
├── .env              👈 Use THIS for local development
├── .env.example      👈 Template (reference only)
└── src/config/env.ts 👈 Simplified loader
```

**For Production (Render.com):**

- No .env file needed in git
- All variables set in Render dashboard
- Same variable names as .env

---

## ⚡ Quick Start

### Terminal 1: Backend

```bash
cd backend
npm run dev
# Starts on http://localhost:5000 ✅
```

### Terminal 2: Frontend

```bash
cd frontend
npm run dev
# Starts on http://localhost:5173 (or 5174 if 5173 in use)
```

### Visit

```
http://localhost:5173
```

---

## 📋 Environment Variables

Everything is in `backend/.env` — one file!

**Required (always):**

- `NODE_ENV=development`
- `PORT=5000`
- `DATABASE_URL=` (PostgreSQL connection)

**APIs (pre-configured for you):**

- `FIREBASE_PROJECT_ID=jansetu-5b84b`
- `GROQ_API_KEY=gsk_...`
- `CLOUDINARY_CLOUD_NAME=dgfz1rhtq`
- etc.

**For production:** Just change `NODE_ENV=production` and all services adjust automatically.

---

## 🌍 Cloud Deployment (Render.com)

### Setup

1. Connect GitHub repo to Render.com
2. In Render dashboard → Environment Variables → Set:
   ```
   NODE_ENV=production
   DATABASE_URL=<your-neon-db>
   FRONTEND_URL=<your-vercel-url>
   [other vars same as .env]
   ```
3. Done! Auto-deploys on every git push

**Note:** No .env file committed to git for production!

---

## 🔧 Files Changed

| File                          | Change                         |
| ----------------------------- | ------------------------------ |
| `backend/.env`                | Consolidated to single file    |
| `backend/.env.example`        | Updated template               |
| `backend/src/config/env.ts`   | Simplified to load just `.env` |
| `.gitignore`                  | Updated to exclude only `.env` |
| ~~`backend/.env.local`~~      | ❌ Deleted                     |
| ~~`backend/.env.production`~~ | ❌ Deleted                     |

---

## ✨ Key Benefits

1. **Single file** — No confusion about which .env to edit
2. **Works locally** — Pre-configured with free services
3. **Works in cloud** — Override via Render dashboard
4. **Git clean** — Only .env.example committed
5. **Simple code** — Environment loader is straightforward

---

## 📞 Troubleshooting

**"Port 5000 already in use"**

Use this command to completely clear the port:

```bash
# Option 1: Force kill by port (most reliable)
sudo fuser -k 5000/tcp

# Option 2: If above doesn't work
lsof -i :5000 | awk 'NR!=1 {print $2}' | xargs kill -9

# Option 3: As last resort
pkill -9 node
```

Then wait 2 seconds and start backend fresh:

```bash
cd backend
npm run dev
```

**"DATABASE_URL is missing"**

- Ensure `.env` has `DATABASE_URL` line
- Check PostgreSQL connection URL is correct

**"Can't connect to API from frontend"**

- Backend must be running: `npm run dev` (backend/)
- Check frontend `.env` has `VITE_API_URL=http://localhost:5000`

---

## 🎉 You're All Set!

Run the servers and start coding:

```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev

# Browser
http://localhost:5173
```

Happy coding! 🚀
