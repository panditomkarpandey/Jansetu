# 🎯 Quick Start Guide

## For Impatient Developers 👨‍💻

### Option 1: Automated Setup (Recommended)

```bash
cd /home/omkar/Desktop/jansetu
bash setup.sh
```

This will:

- ✅ Check Node.js & npm
- ✅ Install backend dependencies
- ✅ Generate Prisma client
- ✅ Build backend
- ✅ Install frontend dependencies
- ✅ Build frontend
- ✅ Tell you what to do next

### Option 2: Manual Setup

```bash
# Terminal 1: Backend
cd backend
npm install
npm run build
npm run dev
# Runs at http://localhost:5000

# Terminal 2: Frontend
cd frontend
npm install
npm run build
npm run dev
# Runs at http://localhost:5173
```

Then open: **http://localhost:5173**

---

## Environment Setup

### Backend (`.env.local`)

Already created! Uses:

- **Database:** Neon PostgreSQL (free cloud DB)
- **Cache:** Upstash Redis
- **Auth:** Firebase
- **API Keys:** Pre-configured

No additional setup needed initially!

### Frontend (`.env`)

Also pre-configured to use:

- **API:** `http://localhost:5000`
- **Firebase:** Shared project

---

## Database Setup

### First Time Only

```bash
cd backend

# Create tables from Prisma schema
npm run db:push:dev

# Or if you prefer migrations with history:
npm run db:migrate:dev
```

### After Schema Changes

```bash
npm run db:push:dev
```

---

## Common Issues

| Issue                        | Fix                                   |
| ---------------------------- | ------------------------------------- |
| **Port 5000 in use**         | `PORT=5001 npm run dev`               |
| **Port 5173 in use**         | `npm run dev -- --port 5174`          |
| **Prisma client error**      | `npm run db:generate`                 |
| **"DATABASE_URL not found"** | Check `.env.local`                    |
| **Build fails**              | `npm run type:check` to see errors    |
| **API 404**                  | Ensure backend server is running      |
| **Blank frontend**           | Check browser console for CORS errors |

---

## Useful Commands

```bash
# Backend
npm run dev              # Hot-reload dev server
npm run build            # Build for production
npm run db:studio        # Visual database browser
npm run db:push:dev      # Sync schema changes
npm run type:check       # Check TypeScript

# Frontend
npm run dev              # Dev server with hot reload
npm run build            # Production build
npm run preview          # Test production build locally
npm run type:check       # Check TypeScript
```

---

## Files to Know

| File                      | Purpose                        |
| ------------------------- | ------------------------------ |
| `backend/.env.local`      | Backend config (DB, APIs, etc) |
| `frontend/.env`           | Frontend config (API URL)      |
| `SETUP.md`                | ⭐ Complete setup guide        |
| `DEPLOYMENT_CHECKLIST.md` | Cloud deployment steps         |
| `backend/README.md`       | Backend docs                   |
| `frontend/README.md`      | Frontend docs                  |

---

## Cloud Deployment TL;DR

1. Push to GitHub
2. [Render](https://render.com): Backend deploys automatically
3. [Vercel](https://vercel.com): Frontend deploys automatically
4. Set environment variables in cloud dashboards
5. Done! ✨

See `SETUP.md` and `DEPLOYMENT_CHECKLIST.md` for details.

---

## Tech Stack 🛠️

**Backend**

- Express.js (API server)
- Prisma (Database ORM)
- TypeScript (Type safety)
- PostgreSQL (Database)

**Frontend**

- React 18 (UI)
- Vite (Build tool)
- TypeScript (Type safety)
- Tailwind CSS (Styling)

---

## Next Steps

- [ ] Run setup.sh
- [ ] Start backend: `npm run dev` (backend/)
- [ ] Start frontend: `npm run dev` (frontend/)
- [ ] Open http://localhost:5173
- [ ] Test login flow
- [ ] Read SETUP.md for full docs
- [ ] Deploy to cloud when ready

---

## 📞 Need Help?

1. Check `SETUP.md` → Comprehensive guide
2. Check `backend/README.md` → Backend specifics
3. Check `frontend/README.md` → Frontend specifics
4. Check `DEPLOYMENT_CHECKLIST.md` → Deployment help

---

**Happy coding! 🚀**
