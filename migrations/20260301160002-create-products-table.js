exports.up = function (db) {
  return db.runSql(`
    CREATE TABLE products (
      id SERIAL PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      price NUMERIC(10, 2) NOT NULL,
      category VARCHAR(100)
    );
  `);
};

exports.down = function (db) {
  return db.runSql('DROP TABLE IF EXISTS products CASCADE;');
};
