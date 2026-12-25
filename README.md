# Cartly

Mini e-commerce checkout: React (Vite) client + NestJS server.

## Run the whole app with Docker

Start Docker Desktop (or Docker Engine with Compose v2). Stop any local Vite
and NestJS processes using ports 5173 and 3000. From the repository root:

```bash
docker compose up -d --build --wait
```

- Storefront: http://localhost:5173
- API: http://localhost:3000
- Swagger: http://localhost:3000/docs

Docker builds the React app and serves it through NGINX, which forwards
`/api/` requests to NestJS. No local Node installation or `.env` files are
needed. A fresh database is empty. Add products with `POST /products` in
Swagger or use the [Postman collection](#try-the-api-with-postman) below.

Run `docker compose logs -f server` to inspect API logs. After code changes,
rerun the startup command to rebuild. `docker compose down` stops the stack
and keeps products and orders in the `postgres_data` volume.

For port conflicts, set `CARTLY_CLIENT_PORT`, `CARTLY_API_PORT`, or
`CARTLY_DB_PORT` in your shell before starting Compose. These change only
the host ports. The default credentials below are for local development.

### Try the API with Postman

1. In Postman, choose **Import** and select
   [Cartly.postman_collection.json](postman/Cartly.postman_collection.json).
2. The collection variable `baseUrl` defaults to `http://localhost:3000`.
   If you changed the API port, update this value without a trailing slash.
3. To load sample data, select **Populate Database → Run folder**. Run all
   requests in order, once. This adds nine products only if the catalog is
   empty. Refresh the storefront to see both pages.

Run the other folders separately, in their listed request order:

- **Products** lists two pages, then creates, reads, updates and deletes a
  temporary product using the ID returned by the API.
- **Orders** places a real order for one available item, reads it back and
  lists orders. **Running this folder or the whole collection reduces stock.**
- **Validation** checks expected `400` and `404` responses, including invalid
  quantities, insufficient stock and client-supplied prices.

### Connect with TablePlus

| Field    | Value     |
| -------- | --------- |
| Host     | 127.0.0.1 |
| Port     | 5433      |
| User     | cartly    |
| Password | cartly    |
| Database | cartly    |

## Local development with hot reload

To run Vite and NestJS locally, stop the full stack first with `docker compose down`.
Start just Postgres from the repository root:

```bash
docker compose up -d --wait db
```

Run the server and client in separate terminals. Copy the example files
only on first setup.

### Server

```bash
cd server
cp -n .env.example .env
npm ci
npm run start:dev
```

### Client

```bash
cd client
cp -n .env.example .env
npm ci
npm run dev
```

## Server tests

From the repository root, with Node.js and npm installed:

```bash
cd server
npm ci
npm test
npm run test:e2e
npm run test:integration
```

The unit tests and HTTP health check run without Docker. The integration
suite requires Docker Compose v2. It builds the API and starts PostgreSQL 16
in a separate Compose project with dynamically assigned local ports and a
fresh volume. The regular store can stay running. No `.env` file is needed.

The suite checks order persistence, price snapshots, stock updates, rollback,
concurrent checkout and pagination. It removes the test containers and volume
after the run, including when an assertion fails.
