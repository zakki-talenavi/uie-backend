# UIE Backend

Backend API menggunakan **Bun** + **Hono** + **Supabase** dengan enterprise level (modular, testable, scalable).

---

## Table of Contents

1. [Setup Project](#setup-project)
2. [Environment Variables](#environment-variables)
3. [Middleware & Security](#middleware--security)
4. [Database Layer](#database-layer)
5. [Authentication & Authorization](#authentication--authorization)
6. [Validation & Sanitization](#validation--sanitization)
7. [Logging & Monitoring](#logging--monitoring)
8. [Utilities](#utilities)
9. [Testing](#testing)
10. [Linting & Formatting](#linting--formatting)
11. [Scripts](#scripts)
12. [References](#references)

---

## Setup Project

```bash
# Pastikan Node.js versi 22 terpasang
node -v
# v22.x.x

# Clone repository
git clone <repo-url>
cd uie-backend

# Install dependencies
bun install

# Jalankan development server
bun run dev
```

## Environment Variables

```bash
SUPABASE_URL=<your-supabase-url>
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
JWT_SECRET=<your-jwt-secret>
```

## Middleware & Security

- **Validation & Sanitization**: `validate.ts` & `sanitizeMiddleware.ts`
- **CORS**: Configurable whitelist
- **Logging**: Winston + custom request logger
- **Rate Limiter**: Optional middleware
- **Helmet**: HTTP header security (opsional di REST API Bun/Hono)

## Database Layer

- Menggunakan **Supabase** sebagai database
- CRUD, RPC, dan query disimpan di layer repository (`UserRepositoryFunction`, `AuthRepositoryFunction`)
- **Token management**: simpan token di tabel `user_tokens`
- Gunakan **ORM / Query Builder** opsional (misal Prisma, Drizzle) untuk project enterprise, tapi Supabase client sudah cukup untuk project sederhana
- **Token cleanup otomatis**: hapus token expired atau revoked via cron job

## Authentication & Authorization

- **JWT Service** untuk token-based auth
- **AuthController**: login, register, me, logout
- **RBAC/ABAC**: role & permission management
- **Token handling**:
  - Simpan token di DB
  - Revoke dulu untuk logout → hapus lewat cleanup job
  - Bisa logout berdasarkan device (`device_id`) tanpa logout device lain

## Validation & Sanitization

- **Zod schemas** per endpoint (`RegisterUserSchema`, `LoginUserSchema`, dsb)
- Middleware `validate.ts`:
  - Mem-parsing body JSON atau FormData
  - Menyimpan hasil validasi ke context (`c.set("validated", parsed)`)
- Middleware `sanitizeMiddleware.ts`:
  - Trim dan escape semua input sebelum masuk DB
  - Mendukung JSON, array, nested object

## Logging & Monitoring

- **Request logging**:
  - Menggunakan **Winston** + custom logger middleware
  - Level log berdasarkan status code
- **Healthcheck endpoints**:
  - `/health` → basic health check
  - `/ready` → readiness probe
- Monitoring opsional: bisa integrasi metrics atau APM

## Utilities

- **Date/Time utils**: `date-fns`
  - Format, timezone, add/subtract, parse
- **Password hashing**: `argon2`
  - Hash saat register, verify saat login
- **JWT service**: sign & verify token

## Testing

- Menggunakan **Vitest**
- Tipe test:
  - **Unit test** → mock Supabase, cepat, tidak memerlukan DB nyata
  - **Integration test** → pakai `.env.test` dengan Supabase nyata
- Test routes menggunakan `app.request(...)` dari Hono

## Linting & Formatting

- **ESLint + Prettier**
- Config flat untuk ESLint v9
- Pre-commit hooks bisa diaktifkan untuk format & lint otomatis

## Scripts

- `bun run dev` → jalankan dev server
- `bun run lint` → cek lint
- `bun run lint:fix` → perbaiki lint otomatis
- `bun run format` → format code via Prettier
- `bun run test` → jalankan Vitest
- `bun run cleanup-tokens` → hapus token expired/revoked

## References

- [Bun](https://bun.sh/) – JavaScript runtime, bundler, and package manager
- [Hono](https://hono.dev/) – Minimal and fast web framework for Bun/Node/Deno
- [Supabase](https://supabase.com/) – Open source Firebase alternative (PostgreSQL backend)
- [Zod](https://zod.dev/) – TypeScript-first schema validation library
- [Winston](https://github.com/winstonjs/winston) – Logging library for Node.js
- [Date-fns](https://date-fns.org/) – Modern JavaScript date utility library
- [Argon2](https://github.com/ranisalt/node-argon2) – Secure password hashing library
- [Vitest](https://vitest.dev/) – Vite-native unit testing framework
