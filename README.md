# ShopSathi - E-commerce REST API

> A Production ready backend rest api for a mock e-commerce platform built with Node.js, Express, Mongodb, JWT authentication.

---

## Features

- **JWT Authentication**
- **Role Based Access Control (RBAC)**
- **Full Crud**
- **Request Validation**
- **Stock Management**
- **Interactive API Docs**
- **Docker Compose**
- **Structured Logging**

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js 24 | 
| Language | TypeScript 5.9 |
| Framework | Express 5 |
| Database | MongoDB 7 + Mongoose |
| Auth | JSON Webtoken + Bcrypt |
| Validation | Zod |
| Docs | Scalar + OpenAPI 3.0 |
| Build | esbuild (ESM Bundle)
| Logging | Pino + Pino-Pretty |
| Container | Docker Compose (fully not completed) | 
| Package Manager | NPM, PNPM, YARN, BUN, etc.. |

## Project Structure

```
src/
├── features/
├   ├── auth
├   ├   ├── auth.routes.ts # /api/auth/*
├   ├── docs
├   ├   ├── docs.route.ts # /api/docs
├   ├── health
├   ├   ├── health.routes.ts # /api/healthz
├   ├── orders
├   ├   ├── orders.routes.ts # /api/orders/*
├   ├── products
├   ├   ├── products.routes.ts # /api/products/*
├   ├── users
├   ├   ├── users.routes.ts /api/users/*
├   ├── index.routes.ts
├── shared
├   ├── config
├   ├── lib
├   ├── middleware
├   ├── model
├   ├── types
├   ├── utils
├── app.ts
├── server.ts
```


---

## Getting Started

### Prerequisites

- Node.js 24+
- npm, pnpm, yarn, bun, etc..
- MongoDB Atlas URI **or** Docker (for local MongoDB)

### Environment Variables

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string (e.g. `mongodb://localhost:27017/shopsathi`) |
| `JWT_SECRET` | Random 32+ character string used to sign tokens |
| `PORT` | Port the server listens on (set automatically by Replit) |

### Run locally (Replit)

```bash
pnpm run dev
```

### Run with Docker Compose

```bash
JWT_SECRET=your-secret-here docker compose up
```

This starts:
- **MongoDB** on port `27017` with a persistent volume
- **API server** on port `5000` connected to the local MongoDB instance

---

## Interactive API Docs

Live documentation with a built-in request runner is available at:

```
/api/docs
```

The raw OpenAPI 3.0 spec is available at:

```
/api/openapi.json
```

**How to authenticate in the docs:**
1. Call `POST /api/auth/login` (or `/register`) to get a token
2. Click **Auth Type → Bearer** in the right panel
3. Paste the token — it will be sent automatically on all subsequent requests



## Decisions

**Scalar for docs** — Scalar renders OpenAPI 3.0 specs with a modern UI, live request runner, and auto-generated code samples in multiple languages, served directly from the Express app with no external service needed.