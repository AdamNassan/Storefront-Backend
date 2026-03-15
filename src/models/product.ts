import client from '../database';

export type Product = {
  id?: number;
  name: string;
  price: number;
  category?: string;
};

export type PopularProduct = {
  id: number;
  name: string;
  price: number;
  category: string | null;
  total_ordered: number;
};

export class ProductStore {
  async index(): Promise<Product[]> {
    try {
      const conn = await client.connect();
      const sql = 'SELECT id, name, price, category FROM products ORDER BY id';
      const result = await conn.query(sql);
      conn.release();
      return result.rows;
    } catch (error) {
      throw new Error(`Cannot get products: ${error}`);
    }
  }

  async show(id: number): Promise<Product | null> {
    try {
      const conn = await client.connect();
      const sql = 'SELECT id, name, price, category FROM products WHERE id = ($1)';
      const result = await conn.query(sql, [id]);
      conn.release();
      return result.rows[0] || null;
    } catch (error) {
      throw new Error(`Cannot get product ${id}: ${error}`);
    }
  }

  async create(product: Product): Promise<Product> {
    try {
      const conn = await client.connect();
      const sql =
        'INSERT INTO products (name, price, category) VALUES ($1, $2, $3) RETURNING id, name, price, category';
      const result = await conn.query(sql, [product.name, product.price, product.category || null]);
      conn.release();
      return result.rows[0];
    } catch (error) {
      throw new Error(`Cannot create product ${product.name}: ${error}`);
    }
  }

  async popular(limit = 5): Promise<PopularProduct[]> {
    try {
      const conn = await client.connect();
      const sql = `
        SELECT
          p.id,
          p.name,
          p.price,
          p.category,
          COALESCE(SUM(op.quantity), 0)::INTEGER AS total_ordered
        FROM products p
        LEFT JOIN order_products op ON p.id = op.product_id
        GROUP BY p.id, p.name, p.price, p.category
        ORDER BY total_ordered DESC, p.id ASC
        LIMIT ($1)
      `;
      const result = await conn.query(sql, [limit]);
      conn.release();
      return result.rows;
    } catch (error) {
      throw new Error(`Cannot get popular products: ${error}`);
    }
  }
}
