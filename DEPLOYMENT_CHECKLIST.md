# 📋 Deployment Checklist

## Pre-Deployment (Local)

### Backend Setup

- [ ] `.env.local` file exists in `backend/`
- [ ] `DATABASE_URL` is set (PostgreSQL connection)
- [ ] `npm install` completed without errors
- [ ] `npm run type:check` passes (no TypeScript errors)
- [ ] `npm run build` succeeds
- [ ] `npm run dev` starts server on port 5000
- [ ] `curl http://localhost:5000/health` returns `200 OK`

### Frontend Setup

- [ ] `.env` file exists in `frontend/`
- [ ] `VITE_API_URL=http://localhost:5000` set
- [ ] `npm install` completed without errors
- [ ] `npm run type:check` passes (no TypeScript errors)
- [ ] `npm run build` succeeds
- [ ] `npm run dev` starts dev on port 5173
- [ ] Frontend loads at `http://localhost:5173`

### Database

- [ ] PostgreSQL connection working
- [ ] `npm run db:push:dev` completes successfully
- [ ] Prisma Studio accessible: `npm run db:studio`
- [ ] Tables created (check in Prisma Studio)

---

## Cloud Deployment (Render + Vercel)

### Prerequisite: GitHub

- [ ] Code pushed to GitHub
- [ ] `.env.local`, `.env.production` NOT committed
- [ ] `.env.example` committed (template)
- [ ] All migrations committed to `prisma/migrations/`

### Backend (Render.com)

#### Service Setup

- [ ] Create account at [render.com](https://render.com)
- [ ] Connect GitHub repo
- [ ] Select `jansetu` fork
- [ ] Create Web Service

#### Configuration

- [ ] Runtime: Node
- [ ] Root: `backend`
- [ ] Build: `npm install && npm run build`
- [ ] Start: `npm start`
- [ ] Port: `5000`
- [ ] Health check: `/health`

#### Environment Variables (Render Dashboard)

```
NODE_ENV = production
PORT = 5000
DATABASE_URL = postgresql://...  [from Neon]
UPSTASH_REDIS_REST_URL = https://...
UPSTASH_REDIS_REST_TOKEN = ...
FIREBASE_PROJECT_ID = jansetu-5b84b
FIREBASE_CLIENT_EMAIL = firebase-adminsdk-...@jansetu-5b84b.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY = -----BEGIN PRIVATE KEY-----...
GROQ_API_KEY = gsk_...
GEMINI_API_KEY = AIzaSy...
CLOUDINARY_CLOUD_NAME = dgfz1rhtq
CLOUDINARY_API_KEY = 224337593656256
CLOUDINARY_API_SECRET = weikQKw...
RESEND_API_KEY = re_...
SENTRY_DSN = https://...@o....ingest.sentry.io/... [optional]
```

- [ ] All variables added
- [ ] No typos in keys

#### Database Prep (Before Deploy)

1. Go to [neon.tech](https://neon.tech), create free account
2. Create project, copy connection string
3. Add to Render env as `DATABASE_URL`
4. First deployment will create tables via `preDeployCommand`

#### Verify Deploy

- [ ] Render shows "Live" status (green)
- [ ] `curl https://<render-url>/health` returns `200 OK`
- [ ] No build errors in Render logs
- [ ] Database tables created (check Neon dashboard)

### Frontend (Vercel)

#### Service Setup

- [ ] Create account at [vercel.com](https://vercel.com)
- [ ] Sign in with GitHub
- [ ] Import GitHub repo
- [ ] Select root directory: `.` (project root)

#### Configuration (Auto-detected)

- [ ] Framework: Vite
- [ ] Build: `npm run build`
- [ ] Output: `dist`
- [ ] Node: Latest

#### Environment Variables (Vercel Dashboard)

```
VITE_API_URL = https://<render-backend-url>  [Backend URL from Render]
VITE_FIREBASE_API_KEY = AIzaSyCelqnOUVQyW0rzd5fu-aTlzbDsdw3J1JY
VITE_FIREBASE_AUTH_DOMAIN = jansetu-5b84b.firebaseapp.com
VITE_FIREBASE_PROJECT_ID = jansetu-5b84b
VITE_SENTRY_DSN = https://...  [optional]
```

- [ ] All variables added
- [ ] `VITE_API_URL` points to Render backend

#### Verify Deploy

- [ ] Vercel shows "Ready" status
- [ ] Frontend loads at Vercel URL
- [ ] Can navigate pages
- [ ] API calls work (check Network tab)

---

## Post-Deployment Testing

### Backend Health

```bash
curl https://<render-url>/health
# Should return:
# {"status":"ok","timestamp":"2024-04-05T...:","env":"production"}
```

### API Test

```bash
# Test auth endpoint
curl -X GET https://<render-url>/api/auth/me \
  -H "Authorization: Bearer <token>"
```

### Frontend Test

- [ ] Load frontend URL
- [ ] Login flow works
- [ ] File complaint works
- [ ] Map loads
- [ ] No console errors

### Database Test

- [ ] Neon dashboard shows active connections
- [ ] Tables exist and have data
- [ ] Auto-backups enabled

### Monitoring

- [ ] Render dashboard shows green lights
- [ ] No error logs
- [ ] CPU/Memory usage reasonable
- [ ] Sentry captures errors (if enabled)

---

## Maintenance

### Weekly

- [ ] Check Render logs for errors
- [ ] Check Vercel deployment status
- [ ] Monitor database size (Neon dashboard)

### Monthly

- [ ] Review Sentry errors
- [ ] Check API usage (Groq, Gemini, Cloudinary)
- [ ] Update dependencies: `npm outdated`

### As Needed

- [ ] Create database migrations: `npm run db:migrate:dev`
- [ ] Deploy updates: Push to GitHub, auto-deploy on Vercel/Render
- [ ] Rollback: Revert commit and push (new build auto-triggers)

---

## Troubleshooting During Deployment

### Build Fails

1. Check Render/Vercel logs
2. Run locally: `npm run build`
3. Fix issues, push, re-trigger deploy

### Environment Variables Not Found

1. Verify exact variable names (case-sensitive)
2. Restart Render service
3. Check `render.yaml` for `envVars` list

### Database Connection Failed

1. Verify `DATABASE_URL` in Render dashboard
2. Test connection: `psql <DATABASE_URL>`
3. Check Neon connection limits (free tier: 10 parallel)
4. Enable connection pooling (Neon does this)

### Frontend Can't Connect to Backend

1. Check `VITE_API_URL` in Vercel dashboard
2. Frontend must use full URL: `https://...` not `http://localhost`
3. Check Render backend URL is correct
4. Test: `curl https://<render-url>/health`

### Blank Frontend

1. Check browser console
2. Check Vercel build logs
3. Verify `VITE_*` vars are set (case-sensitive)
4. Restart Vercel deployment

---

## Disaster Recovery

### Lost Database

1. Neon has automated backups (7-day retention on free)
2. Restore via Neon dashboard
3. No data loss if restored within 7 days

### Compromised Keys

1. Rotate Firebase keys
2. Create new Groq/Gemini API keys
3. Update in Render/Vercel dashboards
4. Restart services

### Render/Vercel Down

1. Backend backup: Self-host on any Node provider
2. Spin up on DigitalOcean/AWS temporarily
3. Frontend: Deploy to Netlify as backup
4. Uses DNS failover to switch

---

## Success Criteria ✅

After deployment:

- [ ] Frontend loads from Vercel URL
- [ ] Backend responds from Render URL
- [ ] Database connection stable
- [ ] Authentication works (Firebase OTP)
- [ ] Complaints can be filed and saved
- [ ] Maps display without errors
- [ ] No CORS errors
- [ ] Mobile responsive
- [ ] PWA installable
- [ ] Zero frontend console errors

🎉 **Deployment Complete!**
