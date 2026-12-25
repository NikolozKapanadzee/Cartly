# Cartly

Mini e-commerce checkout: React (Vite) client + NestJS server.

## Database (Docker)

Postgres runs in Docker. You do **not** need pgAdmin — TablePlus is enough.

```bash
docker compose up -d
```

Connect in TablePlus:

| Field    | Value     |
| -------- | --------- |
| Host     | 127.0.0.1 |
| Port     | 5433      |
| User     | cartly    |
| Password | cartly    |
| Database | cartly    |

## Server

```bash
cd server
cp .env.example .env   # already created locally
npm install
npm run start:dev
```

API: http://localhost:3000  
Swagger UI: http://localhost:3000/docs

## Client

```bash
cd client
npm install
npm run dev
```

App: http://localhost:5173
