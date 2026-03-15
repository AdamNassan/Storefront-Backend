exports.up = function (db) {
  return db.runSql(`
    CREATE TABLE orders (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      status VARCHAR(20) NOT NULL CHECK (status IN ('active', 'complete')),
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
};

exports.down = function (db) {
  return db.runSql('DROP TABLE IF EXISTS orders CASCADE;');
};
