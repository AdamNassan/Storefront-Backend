# Storefront Backend Requirements

## API Endpoints

### Users

- `POST /users` - Create user and return JWT
- `POST /users/authenticate` - Authenticate user and return JWT
- `GET /users` - List users (token required)
- `GET /users/:id` - Show user with 5 most recent purchases (token required)

### Products

- `GET /products` - List products
- `GET /products/:id` - Show product
- `GET /products/popular` - List top 5 most popular products by ordered quantity
- `POST /products` - Create product (token required)

### Orders

- `POST /orders` - Create order (token required)
- `GET /orders/:user_id` - Get current active order by user (token required)
- `POST /orders/:id/products` - Add product to order (token required)

## Database Schema

### users

- `id` SERIAL PRIMARY KEY
- `first_name` VARCHAR(100) NOT NULL
- `last_name` VARCHAR(100) NOT NULL
- `password_digest` VARCHAR(255) NOT NULL

### products

- `id` SERIAL PRIMARY KEY
- `name` VARCHAR(150) NOT NULL
- `price` NUMERIC(10,2) NOT NULL
- `category` VARCHAR(100)

### orders

- `id` SERIAL PRIMARY KEY
- `user_id` INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE
- `status` VARCHAR(20) NOT NULL CHECK status IN (`active`, `complete`)
- `created_at` TIMESTAMP DEFAULT NOW()

### order_products

- `id` SERIAL PRIMARY KEY
- `order_id` INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE
- `product_id` INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE
- `quantity` INTEGER NOT NULL CHECK quantity > 0
- `UNIQUE(order_id, product_id)`
