# AZ Student Opportunity Hub

Arizona student opportunity directory and moderation platform built with React, Vite, TypeScript, Tailwind CSS, and a modular ingestion pipeline designed for PostgreSQL + Prisma + Next.js migration.

## Install

```bash
npm install
```

## Run locally

```bash
cp .env.example .env
npm run dev
```

## Build

```bash
npm run build
```

## Auth setup

Generate bcrypt hash:

```bash
npx node -e "import bcrypt from 'bcryptjs'; bcrypt.hash('your-admin-password', 10).then(console.log)"
```

Generate secret:

```bash
npx node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Prisma and PostgreSQL

Schema and seed templates are included for deployment migrations.

```bash
npx prisma migrate dev --name init
npx prisma db seed
```

## Vercel deployment

1. Push repo to GitHub.
2. Import project in Vercel.
3. Add environment variables from `.env.example`.
4. Configure cron to hit `/api/sync?token=YOUR_SYNC_ENDPOINT_SECRET` every 30-60 minutes.
5. Deploy.

## Source ingestion architecture

- Source registry with enable/disable, approval mode, adapter type, and parser strategy.
- Adapter pattern supports HTML, JSON API, RSS (parser stub), and manual import.
- Pipeline layers: fetch -> parse -> normalize -> dedupe -> persist -> sync logs.
- Deduplication fingerprint: title + organization + city + deadline + source URL.

## Notes

This Vite implementation keeps all core UX and ingestion logic runnable locally. It mirrors the requested Next.js architecture and includes migration-ready files (`prisma/schema.prisma`, `prisma/seed.ts`) for backend deployment.
