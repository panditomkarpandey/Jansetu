# JanSetu — जनसेतु 🇮🇳

> India's civic intelligence platform — Your bridge to civic justice

**100% free. Zero paid services. Built for 1,000–10,000 Indian users.**

---

## ✨ Features

| Feature                 | Description                                                                          |
| ----------------------- | ------------------------------------------------------------------------------------ |
| 📋 **Complaint Filing** | AI-categorized civic complaints with photo evidence, GPS tagging, real-time tracking |
| 🗺️ **Live Map**         | CartoDB dark-tile map showing complaints across India with category filters          |
| ✨ **Scheme Wizard**    | AI matches you to 150+ govt welfare schemes based on your profile                    |
| 📊 **MLA Scorecard**    | Track your elected representative's civic performance score                          |
| 📄 **RTI Generator**    | AI-drafted Right to Information applications, downloadable as PDF                    |
| 🔐 **OTP Auth**         | Firebase Phone Authentication — no passwords                                         |
| 🌍 **4 Languages**      | English, Hindi, Tamil, Bengali                                                       |
| 📱 **PWA**              | Installable as mobile app, works offline                                             |

---

## 🆓 Free Stack (Zero Cost)

| Service             | Provider                | Free Limit         |
| ------------------- | ----------------------- | ------------------ |
| Frontend hosting    | Vercel Hobby            | Unlimited          |
| Backend hosting     | Render.com              | 750 hrs/month      |
| Database            | Neon.tech PostgreSQL    | 0.5GB              |
| Cache/Rate limiting | Upstash Redis           | 10k req/day        |
| Auth + OTP          | Firebase Phone Auth     | 10k OTP/month      |
| AI Primary          | Groq (Llama 3.3 70B)    | 14,400 req/day     |
| AI Fallback         | Gemini 1.5 Flash        | 1,500 req/day      |
| Maps                | Leaflet + CartoDB tiles | Unlimited          |
| Image storage       | Cloudinary              | 25GB/month         |
| Email               | Resend                  | 3,000/month        |
| PDF generation      | pdf-lib (npm)           | Unlimited          |
| CDN + WAF           | Cloudflare Free         | Unlimited          |
| Error tracking      | Sentry Free             | 5,000 errors/month |
| **TOTAL**           |                         | **₹0/month**       |

---

## 🚀 Quick Start

### For Local Development

```bash
# Backend (Terminal 1)
cd backend
npm install
npm run dev
# Runs on http://localhost:5000

# Frontend (Terminal 2)
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

### For Cloud Deployment

See **[SETUP.md](./SETUP.md)** for complete setup & deployment guide.

---

## 📁 Project Structure

```
jansetu/
├── backend/                 # Express + TypeScript + Prisma
│   ├── src/
│   │   ├── app.ts           # Express server
│   │   ├── config/          # Database, env, Firebase
│   │   ├── routes/          # API endpoints
│   │   ├── controllers/      # Route handlers
│   │   ├── services/        # Business logic
│   │   └── middleware/      # Express middleware
│   ├── prisma/
│   │   └── schema.prisma    # Database schema
│   ├── package.json
│   └── README.md            # Backend docs
│
├── frontend/                # React + TypeScript + Vite
│   ├── src/
│   │   ├── pages/           # Route pages
│   │   ├── components/      # React components
│   │   ├── services/        # API calls
│   │   ├── store/           # Zustand state
│   │   └── i18n/            # Translations
│   ├── vite.config.ts
│   ├── package.json
│   └── README.md            # Frontend docs
│
├── SETUP.md                 # ❗ Complete setup & deployment guide
├── render.yaml              # Cloud deployment config
└── README.md                # This file
```

---

## 🛠️ Technology Stack

### Backend

- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** PostgreSQL (Neon)
- **ORM:** Prisma
- **Auth:** Firebase Admin SDK
- **Cache:** Redis (Upstash)
- **AI:** Groq + Gemini APIs
- **File Upload:** Cloudinary
- **Email:** Resend
- **PDF:** pdf-lib
- **Validation:** Zod

### Frontend

- **Framework:** React 18
- **Language:** TypeScript
- **Build:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router v6
- **State:** Zustand
- **Forms:** React Hook Form
- **Maps:** Leaflet
- **Charts:** Recharts
- **i18n:** react-i18next
- **Auth:** Firebase SDK
- **HTTP:** Axios

---

## 📚 Documentation

- **[Backend README](./backend/README.md)** — Backend setup, API docs
- **[Frontend README](./frontend/README.md)** — Frontend setup, components
- **[SETUP.md](./SETUP.md)** — ❗ Complete deployment guide
- **[render.yaml](./render.yaml)** — Cloud config for Render.com

---

## 🚀 Deployment

### Frontend → Vercel

1. Push to GitHub
2. Connect GitHub repo in [Vercel](https://vercel.com)
3. Auto-deploys on every push
4. Set env vars in Vercel dashboard (see [SETUP.md](./SETUP.md))

**[Detailed frontend deployment](./frontend/README.md#deployment-to-vercel)**

### Backend → Render

1. Push to GitHub
2. Connect GitHub repo in [Render](https://render.com)
3. Use `render.yaml` for auto-config
4. Set env vars in Render dashboard (see [SETUP.md](./SETUP.md))

**[Detailed backend deployment](./backend/README.md)**

---

## 🔧 Environment Setup

### Quick Checklist

- [ ] Backend `.env.local` created (copy from `.env.example`)
- [ ] Database URL added (PostgreSQL connection)
- [ ] Frontend `.env` created with API URL
- [ ] `npm install` run in both folders
- [ ] `npm run dev` runs without errors
- [ ] API health check: `curl http://localhost:5000/health`

### Full Setup Guide

See **[SETUP.md](./SETUP.md)** — covers:

- Local PostgreSQL vs Neon database
- Firebase, Upstash, Cloudinary setup
- Local development vs cloud deployment
- Database migrations
- Troubleshooting

---

## 🔌 API Endpoints

### Auth

- `POST /api/auth/login` — OTP login
- `POST /api/auth/verify` — Verify OTP
- `GET /api/auth/me` — Get current user

### Complaints

- `POST /api/complaints` — File complaint
- `GET /api/complaints` — Get all complaints
- `GET /api/complaints/:id` — Get complaint details
- `POST /api/complaints/:id/vote` — Upvote complaint

### Schemes

- `GET /api/schemes` — List schemes
- `POST /api/schemes/match` — AI match schemes

### MLA

- `GET /api/mla` — MLA list
- `GET /api/mla/:id/scorecard` — MLA performance

### RTI

- `POST /api/rti/draft` — AI draft RTI
- `POST /api/rti/file` — File RTI request

[Full API docs](./backend/README.md)

---

## 🐛 Troubleshooting

### Backend won't start

```bash
# Check dependencies
npm install

# Check database URL
cat .env.local | grep DATABASE_URL

# Check Prisma
npm run db:generate
npm run build
```

### Frontend can't connect to API

- Check `VITE_API_URL` in `.env`
- Verify backend is running: `curl http://localhost:5000/health`
- Check browser console for CORS errors

### Database connection failed

```bash
# Test connection
psql <DATABASE_URL>

# If using Neon, check connection limits
# Free tier has limited concurrent connections
```

**More help:** See [SETUP.md](./SETUP.md#troubleshooting)

---

## 📊 Production Deployment

### Render Backend

- **Build:** `npm install && npm run build`
- **Start:** `npm start`
- **Env:** Set in Render dashboard
- **DB:** `npx prisma migrate deploy` (auto-run)

### Vercel Frontend

- **Build:** `npm run build`
- **Deploy:** Auto on GitHub push
- **Env:** Set in Vercel dashboard

### Database

- **Postgres:** Neon.tech (free tier, 0.5GB)
- **Backups:** Automated
- **Connection pooling:** Enabled

---

## 🔐 Security

- ✅ Environment variables never committed
- ✅ Firebase keys (client-side) are public
- ✅ Server-side operations use admin keys
- ✅ CORS configured to specific domains
- ✅ Rate limiting on sensitive endpoints
- ✅ Input validation & sanitization
- ✅ HTTPS enforced in production

---

## 📱 Features in Detail

### Complaint Filing

- **AI Categorization:** Groq auto-categorizes based on description
- **Photo Upload:** Via Cloudinary (25GB free)
- **GPS Tagging:** Browser geolocation API
- **Real-time Tracking:** Status updates via DB polling
- **Email Notifications:** Via Resend

### Scheme Matching

- **Profile Matching:** AI analyzes user profile
- **3-Step Wizard:** Simple onboarding
- **150+ Schemes:** Government welfare schemes DB
- **PDF Download:** Scheme details exportable

### MLA Scorecard

- **Civic Score:** Calculated from resolved complaints
- **Performance Metrics:** Response times, resolution rate
- **Constituency Map:** Ward-level aggregation

### RTI Generator

- **Draft Generation:** AI writes RTI request
- **Legal Compliance:** Pre-filled with required fields
- **PDF Export:** Ready to file manually or digitally

---

## 🤝 Contributing

This is a public project. Fork, modify, and deploy your own instance!

---

## 📄 License

MIT — Use freely, credit appreciated.

---

## 📞 Support

- **Docs:** [SETUP.md](./SETUP.md)
- **Issues:** Check [SETUP.md Troubleshooting](./SETUP.md#troubleshooting)
- **Backend:** [backend/README.md](./backend/README.md)
- **Frontend:** [frontend/README.md](./frontend/README.md)
  cd jansetu

# Backend

cd backend && npm install

# Frontend

cd ../frontend && npm install

```

### 2. Neon.tech (Free PostgreSQL)

1. Go to [neon.tech](https://neon.tech) → Create account
2. New Project → Name it `jansetu`
3. Copy the connection string
4. Paste as `DATABASE_URL` in `backend/.env`

```

DATABASE_URL=postgresql://user:pass@ep-xxx.neon.tech/jansetu?sslmode=require

```

### 3. Upstash (Free Redis)

1. Go to [upstash.com](https://upstash.com) → Create account
2. Create Redis → Choose region (prefer Mumbai for India)
3. REST API tab → Copy URL and Token
4. Add to `backend/.env`:

```

UPSTASH_REDIS_REST_URL=https://xxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=your_token

```

### 4. Firebase (OTP Auth)

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create new project → Disable Google Analytics (optional)
3. Authentication → Sign-in method → Phone → Enable
4. Add test phone numbers for development (optional)
5. Project Settings → Service Accounts → Generate new private key (downloads JSON)
6. Copy values to `backend/.env`:

```

FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your_project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_KEY\n-----END PRIVATE KEY-----\n"

```

7. Project Settings → General → Your apps → Add web app
8. Copy to `frontend/.env`:

```

VITE_FIREBASE_API_KEY=AIzaxxxxxxxxxx
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id

```

### 5. Groq (Primary AI)

1. Go to [console.groq.com](https://console.groq.com)
2. Create account → API Keys → Create
3. Add to `backend/.env`:

```

GROQ_API_KEY=gsk_xxxxxxxxxxxx

```

### 6. Gemini (AI Fallback)

1. Go to [aistudio.google.com](https://aistudio.google.com)
2. Get API Key → Create API key
3. Add to `backend/.env`:

```

GEMINI_API_KEY=AIzaxxxxxxxxxx

```

### 7. Cloudinary (Image Storage)

1. Go to [cloudinary.com](https://cloudinary.com) → Create account
2. Dashboard → copy Cloud Name, API Key, API Secret
3. Add to `backend/.env`:

```

CLOUDINARY_CLOUD_NAME=your_cloud
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret

```

### 8. Resend (Email)

1. Go to [resend.com](https://resend.com) → Create account
2. API Keys → Create API key
3. Add your sending domain OR use `onboarding@resend.dev` for testing
4. Add to `backend/.env`:

```

RESEND_API_KEY=re_xxxxxxxxxx

````

### 9. Local Development

```bash
# Terminal 1: Backend
cd backend
cp .env.example .env  # fill in your values
npx prisma generate
npx prisma db push    # creates tables in Neon
npm run dev           # starts on :5000

# Terminal 2: Frontend
cd frontend
cp .env.example .env  # fill in your values
npm run dev           # starts on :5173

# Seed data (run once)
curl http://localhost:5000/api/schemes/seed
curl http://localhost:5000/api/mla/seed
````

---

## 🚢 Deployment

### Backend → Render.com (Free)

1. Push code to GitHub
2. [render.com](https://render.com) → New Web Service → Connect GitHub repo
3. Settings:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install && npx prisma generate && npx prisma migrate deploy && npm run build`
   - **Start Command**: `npm start`
   - **Instance Type**: Free
4. Environment Variables → Add all from `backend/.env`
5. Deploy → copy your URL (e.g. `https://jansetu.onrender.com`)

### Frontend → Vercel (Free)

1. [vercel.com](https://vercel.com) → New Project → Import GitHub repo
2. Settings:
   - **Root Directory**: `frontend`
   - **Framework**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Environment Variables → Add all from `frontend/.env`:
   - `VITE_API_URL` = your Render.com URL
   - `VITE_FIREBASE_*` = Firebase config
4. Deploy → get your Vercel URL

5. Update `backend/.env` → set `FRONTEND_URL` = your Vercel URL (for CORS)
6. Redeploy backend on Render

### Optional: Cloudflare

1. Add your custom domain to Cloudflare
2. Proxy DNS → free SSL + DDoS protection + CDN

---

## 📁 Project Structure

```
jansetu/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/         (Badge, Skeleton, Modal)
│   │   │   ├── layout/     (Navbar, BottomNav, Footer)
│   │   │   └── map/        (WardMap — Leaflet)
│   │   ├── pages/          (Landing, Login, Dashboard, ...)
│   │   ├── store/          (authStore, appStore — Zustand)
│   │   ├── services/       (api.ts, firebase.ts)
│   │   ├── hooks/          (useAuth, useVoice)
│   │   ├── i18n/           (en, hi, ta, bn)
│   │   └── utils/          (validators, sanitize, keepAlive)
│   └── public/             (manifest.json)
│
└── backend/
    ├── src/
    │   ├── config/         (db, redis, firebase-admin, env)
    │   ├── middleware/      (auth, rateLimit, sanitize, validate, upload)
    │   ├── controllers/     (auth, complaint, scheme, mla, rti, user)
    │   ├── routes/          (all route files)
    │   ├── services/        (ai, storage, email, pdf)
    │   ├── prisma/          (schema.prisma)
    │   └── utils/           (logger, apiResponse)
    └── app.ts
```

---

## 🔐 Security

- **Firebase Admin** verifies every JWT token on the backend
- **Upstash rate limiting** — 100 req/min global, 10 complaints/day per IP
- **DOMPurify** sanitizes all user input (frontend + backend)
- **Helmet.js** sets security headers
- **HPP** prevents HTTP parameter pollution
- **CORS** restricted to your frontend domain
- **Zod** validates all forms and API bodies
- **Multer** restricts uploads to JPEG/PNG/WEBP, max 5MB

---

## 🤖 AI Architecture

```
User request
    │
    ▼
Groq (Llama 3.3 70B) ──── 429 rate limit ──→ Gemini 1.5 Flash
    │                                              │
    └──────────────────────────────────────────────┘
                         │
                    JSON response
```

AI is used for:

- **Complaint categorization** — category, department, priority
- **Scheme matching** — scores each scheme against user profile
- **RTI draft generation** — formal legal language

---

## 📱 PWA Features

- Installable on Android/iOS (Add to Home Screen)
- Offline support via Workbox service worker
- Shortcuts: File Complaint, Find Schemes
- Keep-alive ping every 14 min (prevents Render.com sleep)

---

## 🌍 Internationalization

Supported languages: **English · हिंदी · தமிழ் · বাংলা**

Add a new language by creating `src/i18n/[code].json` and importing it in `src/i18n/index.ts`.

---

## 📜 License

MIT — Free to use, fork, and deploy.

Built with ❤️ for India's 1.4 billion citizens. This project is aligned with the Digital India mission and RTI Act 2005.
