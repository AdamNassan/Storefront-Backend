exports.up = function (db) {
  return db.runSql(`
    CREATE TABLE order_products (
      id SERIAL PRIMARY KEY,
      order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      quantity INTEGER NOT NULL CHECK (quantity > 0),
      UNIQUE(order_id, product_id)
    );
  `);
};

exports.down = function (db) {
  return db.runSql('DROP TABLE IF EXISTS order_products CASCADE;');
};
