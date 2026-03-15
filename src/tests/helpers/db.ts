import client from '../../database';

export const clearDatabase = async (): Promise<void> => {
  const conn = await client.connect();
  await conn.query('TRUNCATE TABLE order_products RESTART IDENTITY CASCADE');
  await conn.query('TRUNCATE TABLE orders RESTART IDENTITY CASCADE');
  await conn.query('TRUNCATE TABLE products RESTART IDENTITY CASCADE');
  await conn.query('TRUNCATE TABLE users RESTART IDENTITY CASCADE');
  conn.release();
};
