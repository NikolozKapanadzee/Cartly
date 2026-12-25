# Cartly

A small storefront for browsing products, managing a cart and placing orders.
The browser remembers the cart between visits. At checkout, the server checks
stock, calculates the total from current prices and saves the order in PostgreSQL.

## Quick start

Start Docker Desktop or Docker Engine with Docker Compose v2. The Docker setup
does not require a local Node.js installation or any `.env` files.

```bash
git clone https://github.com/NikolozKapanadzee/Cartly.git
cd Cartly
docker compose up -d --build --wait
```

- [Storefront](http://localhost:5173) · [Cart](http://localhost:5173/cart)
- [API health](http://localhost:3000/) · [Swagger UI](http://localhost:3000/docs) · [OpenAPI JSON](http://localhost:3000/docs-json)

**A fresh catalog is empty.** Use [Postman](#postman-collection) to load nine
sample products, or create a single product with this command:

```bash
curl -i http://localhost:3000/products \
  -H 'Content-Type: application/json' \
  -d '{
    "name": "Wireless Headphones",
    "description": "Over-ear Bluetooth headphones",
    "price": 129.99,
    "stock": 3,
    "imageUrl": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop"
  }'
```

Refresh the storefront, add a product and change its quantity in the cart.
Reload the page to check that the cart persists. Choose **Place order** to see
the confirmation at `/orders/:id`. The cart clears on success. Return to the
catalog to see the updated stock.

## Postman collection

1. In Postman, choose **Import** and select
   [Cartly.postman_collection.json](postman/Cartly.postman_collection.json).
2. Keep `baseUrl` set to `http://localhost:3000`, or change it to your API
   address without a trailing slash.
3. Select **Populate Database → Run folder**. Run the requests in order for
   one iteration. This folder skips creation if **any** product already exists.
4. Refresh the storefront. The sample catalog spans two pages and includes
   an out-of-stock product and another with just one unit available.

The other folders use IDs returned by the API. Run each folder in order:

- **Products** lists two pages, then creates, reads, updates and deletes a temporary product.
- **Orders** places an order, retrieves it and lists orders. **Running this folder or the full collection reduces stock.**
- **Validation** checks expected `400` and `404` responses for invalid quantities, insufficient stock, client-supplied prices and missing products.

## API

Use `http://localhost:3000` as the base URL. Send request bodies as JSON.
The [Swagger UI](http://localhost:3000/docs) includes the request and response schemas.

- `GET /` returns `{"status":"ok"}` when the API is running.
- `GET /products` lists products by ascending ID. `GET /products/:id` retrieves one.
- `POST /products` creates a product. `PATCH /products/:id` updates selected fields.
  `DELETE /products/:id` removes a product only if no order references it.
- `POST /orders` places an order. `GET /orders` lists orders newest first.
  `GET /orders/:id` returns the saved order, its line items and their products.

Both lists accept `page` (starts at `1`) and `limit` (default `6`, maximum `100`).
For example, [GET /products?page=2&limit=6](http://localhost:3000/products?page=2&limit=6)
returns `items`, `page`, `limit`, `total` and `totalPages`.

### Place an order

Use a product ID returned by `GET /products`. For example, if product `9` has
at least two units available, send this body to `POST /orders`:

```json
{
  "items": [{ "productId": 9, "quantity": 2 }]
}
```

The API returns `201 Created` with the confirmed order. Prices and totals are
decimal strings, such as `"259.98"`. An empty cart, invalid quantity, extra
fields such as `unitPrice`, or insufficient stock returns `400 Bad Request`.
A missing product returns `404 Not Found`.

## Architecture and checkout behavior

- **[Client](client/src)** — React, TypeScript, Vite, Tailwind CSS and React Router.
  The [cart provider](client/src/cart/CartProvider.tsx) stores items in
  `localStorage` and disables edits during checkout. A rejected order leaves
  the cart intact.
- **[Server](server/src)** — NestJS with `class-validator` and TypeORM.
  In Docker, [NGINX](client/nginx.conf) serves the React build and forwards
  `/api/` requests to NestJS. The browser never needs a Docker hostname.
- **Database** — PostgreSQL 16 stores products, orders and order items.
  Each item records the quantity and unit price at purchase, so changing a
  product's price does not change past totals.

Adding an item to the cart does **not** reserve it. The cart total is an
estimate until checkout. The [orders service](server/src/orders/orders.service.ts)
locks product rows in ascending ID order so competing carts acquire locks
consistently. It reads current prices, checks stock, deducts quantities and
saves the order in one transaction. If any line fails, PostgreSQL rolls back
the entire order, including earlier stock deductions.

**Scope:** This is a local demo without authentication or payment processing.
Orders are not private to a user, and `confirmed` means the order was saved,
not that a payment was collected. The demo uses TypeORM schema synchronization
and local database credentials. A production deployment would need migrations,
access controls and separately managed secrets.

## Configuration and development

[Docker Compose](docker-compose.yml) starts PostgreSQL, the API and the
storefront in that order, waiting for each health check. To resolve port
conflicts, set `CARTLY_CLIENT_PORT` (default `5173`), `CARTLY_API_PORT` (`3000`)
or `CARTLY_DB_PORT` (`5433`) in your shell before startup. These change only
the host ports.

For TablePlus, connect to `127.0.0.1:5433` with `cartly` as the database,
username and password. Inside Docker, NestJS connects to `db:5432`.

Use `docker compose ps` to check service health and `docker compose logs -f server`
to inspect API logs. After code changes, rerun `docker compose up -d --build --wait`.
`docker compose down` stops the stack and preserves the `postgres_data` volume.

### Local development with hot reload

Use Node.js 24 and npm for local development. Stop the full stack first if
it is running, then start only PostgreSQL from the repository root:

```bash
docker compose down
docker compose up -d --wait db
```

Open two terminals at the repository root. The commands below use a POSIX shell
and keep existing `.env` files.

**API** — [server/.env.example](server/.env.example) sets `PORT`, `DB_HOST`,
`DB_PORT`, `DB_USERNAME`, `DB_PASSWORD` and `DB_NAME`. If you changed the
published database port, set `DB_PORT` to match.

```bash
cd server
cp -n .env.example .env
npm ci
npm run start:dev
```

**Storefront** — [client/.env.example](client/.env.example) sets `VITE_API_URL`
to `http://localhost:3000`. Update it if you change the local API port.

```bash
cd client
cp -n .env.example .env
npm ci
npm run dev
```

## Tests

From the repository root, with Node.js and npm installed:

```bash
cd server
npm ci
npm test                  # Unit tests
npm run test:e2e          # HTTP health check
npm run test:integration  # Checkout and pagination against PostgreSQL
```

Only the [integration suite](server/test/integration/checkout.integration-spec.ts)
requires Docker. It builds the API in a separate Compose project with dynamic
ports and a fresh PostgreSQL volume. The regular store can stay running.
The tests check price snapshots, rollback, pagination and concurrent orders,
including two buyers competing for the last unit. The suite removes its test
containers and volume afterward, even if an assertion fails.
