# JanSetu — Prisma Migrations

This folder is managed by Prisma Migrate.

## Quick Setup

```bash
# For first-time setup (development):
npx prisma db push

# For production (after setting DATABASE_URL):
npx prisma migrate deploy
```

## Create a new migration (development only)

```bash
npx prisma migrate dev --name your_migration_name
```
