# 🎨 JanSetu Frontend

React + TypeScript + Vite + Tailwind CSS

## Quick Start

### Local Development

```bash
npm install
npm run dev
```

Runs on `http://localhost:5173`

### Build for Production

```bash
npm install
npm run build
npm preview
```

## Environment Setup

### Local Development

Create `.env.local`:

```env
VITE_API_URL=http://localhost:5000
VITE_FIREBASE_API_KEY=AIzaSyCelqnOUVQyW0rzd5fu-aTlzbDsdw3J1JY
VITE_FIREBASE_AUTH_DOMAIN=jansetu-5b84b.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=jansetu-5b84b
VITE_SENTRY_DSN=
```

### Production (Vercel)

Set in Vercel dashboard:

```env
VITE_API_URL=https://jansetu-backend.onrender.com
VITE_FIREBASE_API_KEY=AIzaSyCelqnOUVQyW0rzd5fu-aTlzbDsdw3J1JY
VITE_FIREBASE_AUTH_DOMAIN=jansetu-5b84b.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=jansetu-5b84b
VITE_SENTRY_DSN=https://xxx@o0.ingest.sentry.io/0
```

See `.env.example` for template.

## Project Structure

```
src/
├── App.tsx               # Root component
├── main.tsx             # Entry point
├── components/
│   ├── layout/          # Navbar, Footer, etc
│   ├── map/            # Map components
│   └── ui/             # Reusable components
├── pages/              # Route pages
├── services/           # API calls, Firebase
├── store/              # Zustand state
├── hooks/              # Custom hooks
├── utils/              # Helpers
├── types/              # TypeScript types
└── i18n/              # Translations (EN, HI, BN, TA)
```

## Key Features

- 🗺️ **Interactive Maps** - Leaflet.js for complaint mapping
- 📊 **Dashboards** - Recharts for data visualization
- 🌍 **Multilingual** - English, Hindi, Bengali, Tamil
- 🔐 **Firebase Auth** - Phone/Email authentication
- 📱 **PWA** - Offline support, installable
- ⚡ **Fast** - Code-splitting, lazy loading
- 🎨 **Responsive** - Mobile-first design

## Commands

| Command              | Purpose                  |
| -------------------- | ------------------------ |
| `npm run dev`        | Start dev server         |
| `npm run build`      | Build for production     |
| `npm run preview`    | Preview production build |
| `npm run lint`       | Lint code                |
| `npm run type:check` | Check TypeScript         |

## API Integration

All API calls go through `/src/services/api.ts`. It:

- Uses `VITE_API_URL` environment variable
- Attaches Firebase auth token to every request
- Handles timeouts (30s)
- Logs errors

Example:

```typescript
import { complaintApi } from "@/services/api";

// Create complaint
await complaintApi.create(formData);

// Get all complaints
await complaintApi.getAll({ status: "OPEN" });
```

## State Management

Using **Zustand** for global state:

- `appStore` - UI state (language, filters)
- `authStore` - User authentication

Example:

```typescript
import { useAuthStore } from "@/store/authStore";

const { user, logout } = useAuthStore();
```

## Routing

React Router v6:

- `/` - Landing
- `/login` - Authentication
- `/dashboard` - User dashboard
- `/complaint/file` - File complaint
- `/complaint/:id` - View complaint
- `/mla-scorecard` - MLA tracking
- `/schemes` - Government schemes
- `/rti-generator` - RTI tool

## Deployment to Vercel

### One-time Setup

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Sign in with GitHub
4. Click "New Project" → Select repo

### Configuration (Auto-detected)

- Framework: Vite
- Build: `npm run build`
- Output: `dist`

### Environment Variables

In Vercel Settings → Environment Variables, add:

```
VITE_API_URL=https://jansetu-backend.onrender.com
VITE_FIREBASE_API_KEY=AIzaSyCelqnOUVQyW0rzd5fu-aTlzbDsdw3J1JY
VITE_FIREBASE_AUTH_DOMAIN=jansetu-5b84b.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=jansetu-5b84b
VITE_SENTRY_DSN=your-sentry-dsn
```

### Deploy

Just push to GitHub - Vercel auto-deploys!

## Troubleshooting

**`VITE_API_URL` not found:**

- Check `.env.local` exists
- Ensure variable name starts with `VITE_`
- Restart dev server

**Port 5173 in use:**

```bash
npm run dev -- --port 5174
```

**Build fails:**

```bash
npm run type:check  # Find TS errors
npm run lint        # Find lint issues
```

**Blank page after build:**

- Check browser console for errors
- Verify API_URL is correct
- Check Firebase config

## Performance Tips

- Lazy load pages: `React.lazy()`
- Code-split: Already configured in `vite.config.ts`
- Image optimization: Use WebP
- Monitor bundle: `npm run build` shows size

## Security

- Never commit `.env.local`
- Firebase key is public (client-side auth)
- Sensitive operations use server routes
- CORS configured on backend
- CSP headers recommended

See [../SETUP.md](../SETUP.md) for full guide.
