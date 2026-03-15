import client from '../database';

export type Order = {
  id?: number;
  user_id: number;
  status: 'active' | 'complete';
};

export type OrderProduct = {
  id?: number;
  order_id: number;
  product_id: number;
  quantity: number;
};

export type RecentPurchase = {
  order_id: number;
  product_id: number;
  product_name: string;
  price: number;
  category: string | null;
  quantity: number;
  purchased_at: string;
};

export class OrderStore {
  async create(order: Order): Promise<Order> {
    try {
      const conn = await client.connect();
      const sql = 'INSERT INTO orders (user_id, status) VALUES ($1, $2) RETURNING id, user_id, status';
      const result = await conn.query(sql, [order.user_id, order.status]);
      conn.release();
      return result.rows[0];
    } catch (error) {
      throw new Error(`Cannot create order for user ${order.user_id}: ${error}`);
    }
  }

  async currentOrderByUser(userId: number): Promise<Order | null> {
    try {
      const conn = await client.connect();
      const sql = 'SELECT id, user_id, status FROM orders WHERE user_id = ($1) AND status = ($2) ORDER BY id DESC LIMIT 1';
      const result = await conn.query(sql, [userId, 'active']);
      conn.release();
      return result.rows[0] || null;
    } catch (error) {
      throw new Error(`Cannot get current order for user ${userId}: ${error}`);
    }
  }

  async addProduct(orderProduct: OrderProduct): Promise<OrderProduct> {
    try {
      const conn = await client.connect();

      const orderCheckSql = 'SELECT status FROM orders WHERE id = ($1)';
      const orderCheckResult = await conn.query(orderCheckSql, [orderProduct.order_id]);
      if (orderCheckResult.rows.length === 0) {
        conn.release();
        throw new Error(`Order ${orderProduct.order_id} not found`);
      }

      const orderStatus = orderCheckResult.rows[0].status as string;
      if (orderStatus !== 'active') {
        conn.release();
        throw new Error('Cannot add products to a completed order');
      }

      const sql =
        'INSERT INTO order_products (order_id, product_id, quantity) VALUES ($1, $2, $3) RETURNING id, order_id, product_id, quantity';
      const result = await conn.query(sql, [orderProduct.order_id, orderProduct.product_id, orderProduct.quantity]);
      conn.release();
      return result.rows[0];
    } catch (error) {
      throw new Error(`Cannot add product ${orderProduct.product_id} to order ${orderProduct.order_id}: ${error}`);
    }
  }

  async recentPurchasesByUser(userId: number): Promise<RecentPurchase[]> {
    try {
      const conn = await client.connect();
      const sql = `
        SELECT
          o.id AS order_id,
          p.id AS product_id,
          p.name AS product_name,
          p.price,
          p.category,
          op.quantity,
          o.created_at AS purchased_at
        FROM orders o
        INNER JOIN order_products op ON o.id = op.order_id
        INNER JOIN products p ON p.id = op.product_id
        WHERE o.user_id = ($1) AND o.status = ($2)
        ORDER BY o.created_at DESC, op.id DESC
        LIMIT 5
      `;
      const result = await conn.query(sql, [userId, 'complete']);
      conn.release();
      return result.rows;
    } catch (error) {
      throw new Error(`Cannot get recent purchases for user ${userId}: ${error}`);
    }
  }
}
