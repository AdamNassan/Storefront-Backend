# Storefront Backend

REST API backend for the Udacity Storefront project using Node, Express, TypeScript, PostgreSQL, db-migrate, JWT, and Jasmine.

## Ports

- Backend API: `3000` (or `PORT` from `.env`)
- PostgreSQL: `5433` (host) mapped to container `5432`

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root with these values:

```env
ENV=dev
PORT=3000

POSTGRES_HOST=127.0.0.1
POSTGRES_PORT=5433
POSTGRES_DB=storefront
POSTGRES_TEST_DB=storefront_test
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres

BCRYPT_PASSWORD=my_pepper
SALT_ROUNDS=10
TOKEN_SECRET=my_super_secret_token
```

3. Start PostgreSQL (Docker):

```bash
docker compose up -d
```

4. Create databases:

```sql
CREATE DATABASE storefront;
CREATE DATABASE storefront_test;
```

5. Run migrations:

```bash
npm run migrate
```

6. Start API server:

```bash
npm run watch
```

## Testing

Run all model + endpoint tests:

```bash
npm test
```

## Important Notes

- `.env` is included in `.gitignore`.
- Passwords are hashed with `bcrypt` (pepper + salt rounds).
- JWT tokens are returned from `POST /users` and `POST /users/authenticate`.

## API Routes

See [REQUIREMENTS.md](./REQUIREMENTS.md) for full route map and database schema.

## Optional Enhancements Implemented

- `GET /users/:id` includes `recent_purchases` (up to 5 most recent completed-order items).
- `GET /products/popular` returns top 5 most commonly ordered products with `total_ordered`.
