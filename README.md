# Togetherly Backend

Express + TypeScript backend with Supabase Postgres via Drizzle ORM, and S3 media storage.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment file:

```bash
cp .env.example .env
```

3. Update `.env` with your Postgres and AWS S3 values.

## Scripts

- `npm run dev` - Run server in watch mode.
- `npm run typecheck` - Type-check codebase.
- `npm run build` - Build TypeScript into `dist`.
- `npm run start` - Run built server.
- `npm run db:generate` - Generate Drizzle migration files.
- `npm run db:push` - Push schema to DB.

## API Endpoints

- `GET /api/health`
- `GET /api/users`
- `GET /api/users/:id`
- `POST /api/users`
- `POST /api/media/upload-url`
- `GET /api/media/download-url?key=<s3-key>`

### `POST /api/users` body

```json
{
  "email": "user@example.com",
  "fullName": "Togetherly User"
}
```

### `POST /api/media/upload-url` body

```json
{
  "kind": "image",
  "contentType": "image/jpeg",
  "extension": "jpg"
}
```
