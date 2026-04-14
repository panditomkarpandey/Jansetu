# 🚀 JanSetu Backend

Express + TypeScript + Prisma + PostgreSQL

## Quick Start

### Local Development

```bash
npm install
npm run dev
```

Runs on `http://localhost:5000`

### Cloud (Render.com)

```bash
npm install
npm run build
npm start
```

## Environment Setup

See [SETUP.md](../SETUP.md) for complete guide.

**Quick config:**

- Copy `.env.example` to `.env.local`
- Add `DATABASE_URL` (PostgreSQL connection)
- Run `npm run db:push:dev` to sync database

## Project Structure

```
src/
├── app.ts                 # Express app setup
├── config/
│   ├── database.ts        # Prisma client
│   ├── env.ts            # Environment validation
│   ├── firebase-admin.ts # Firebase setup
│   └── redis.ts          # Redis client
├── controllers/          # Route handlers
├── routes/              # API endpoints
├── middleware/          # Express middleware
├── services/            # Business logic
└── utils/              # Helpers
```

## API Endpoints

- `GET /health` - Health check
- `POST /api/auth/*` - Authentication
- `POST /api/complaints/*` - Complaints
- `GET /api/schemes/*` - Government schemes
- `GET /api/mla/*` - MLA information
- `POST /api/rti/*` - RTI requests
- `GET /api/user/*` - User profile

## Database

Uses PostgreSQL with Prisma ORM.

### Migrations

```bash
npm run db:migrate:dev    # Create/apply locally
npm run db:push:dev       # Sync schema directly
npm run db:studio         # Browse data GUI
```

## Development Commands

| Command                  | Purpose                       |
| ------------------------ | ----------------------------- |
| `npm run dev`            | Start dev server (hot reload) |
| `npm run build`          | Build for production          |
| `npm start`              | Run production build          |
| `npm run type:check`     | Check TypeScript              |
| `npm run db:migrate:dev` | Create migration              |
| `npm run db:push:dev`    | Sync schema                   |
| `npm run db:studio`      | Prisma GUI                    |
| `npm run db:seed`        | Run seed script               |

## Environment Variables

See `.env.example` for full list. Required for production:

- `DATABASE_URL`
- `FIREBASE_*` (if using Firebase)
- `UPSTASH_REDIS_*` (if using Redis)
- `CLOUDINARY_*` (if using cloud storage)
- `GROQ_API_KEY` or `GEMINI_API_KEY` (AI features)
- `RESEND_API_KEY` (email)

## Troubleshooting

**Port 5000 in use:**

```bash
PORT=5001 npm run dev
```

**Prisma issues:**

```bash
rm -rf node_modules/.prisma
npm run db:generate
```

**Database connection failed:**

- Check `DATABASE_URL` in `.env.local`
- Verify PostgreSQL is running
- Test: `psql <DATABASE_URL>`

See [SETUP.md](../SETUP.md) for more help.
