# ai-chat

> Persistent multi-user AI chat — built as part of a 6-month AI Engineer pivot roadmap.

Built at 4h/week. M2 of the journey, after the warmup project [`ai-warmup`](https://github.com/envoituretomtom/ai-warmup).

## Status

🚧 In progress — currently at S5/M2 (DB schema setup).

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript strict |
| AI SDK | Vercel AI SDK 6 |
| Provider | Anthropic Claude Sonnet 4.5 |
| Database | Neon Postgres + Drizzle ORM |
| Auth | Clerk (coming in S6) |
| UI | Tailwind + shadcn/ui |
| Deploy | Vercel |

## What's planned

- **S5** ✅ Drizzle schema + Neon setup
- **S6** Clerk auth + protected routes
- **S7** Persistent streaming chat with conversation history
- **S8** Polish + deployment

## Local setup

```bash
pnpm install
cp .env.example .env.local   # add Neon URL + API keys
pnpm db:migrate              # apply schema to your DB
pnpm dev
```

Required env vars:
- `DATABASE_URL` — Neon Postgres connection string
- `ANTHROPIC_API_KEY`
- (later) Clerk keys

## Schema

```
conversations { id, userId, title, createdAt, updatedAt }
  └─ messages { id, conversationId, role, content, createdAt }
```

Indexed on `(userId, updatedAt desc)` for sidebar queries.

## License

MIT