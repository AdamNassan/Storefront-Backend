exports.up = function (db) {
  return db.runSql(`
    CREATE TABLE users (
      id SERIAL PRIMARY KEY,
      first_name VARCHAR(100) NOT NULL,
      last_name VARCHAR(100) NOT NULL,
      password_digest VARCHAR(255) NOT NULL
    );
  `);
};

exports.down = function (db) {
  return db.runSql('DROP TABLE IF EXISTS users CASCADE;');
};
