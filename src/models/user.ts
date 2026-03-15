import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import client from '../database';

dotenv.config();

const pepper = process.env.BCRYPT_PASSWORD as string;
const saltRounds = Number(process.env.SALT_ROUNDS);

export type User = {
  id?: number;
  first_name: string;
  last_name: string;
  password?: string;
};

export class UserStore {
  async index(): Promise<User[]> {
    try {
      const conn = await client.connect();
      const sql = 'SELECT id, first_name, last_name FROM users ORDER BY id';
      const result = await conn.query(sql);
      conn.release();
      return result.rows;
    } catch (error) {
      throw new Error(`Cannot get users: ${error}`);
    }
  }

  async show(id: number): Promise<User | null> {
    try {
      const conn = await client.connect();
      const sql = 'SELECT id, first_name, last_name FROM users WHERE id = ($1)';
      const result = await conn.query(sql, [id]);
      conn.release();
      return result.rows[0] || null;
    } catch (error) {
      throw new Error(`Cannot get user ${id}: ${error}`);
    }
  }

  async create(user: User): Promise<User> {
    try {
      const conn = await client.connect();
      const sql =
        'INSERT INTO users (first_name, last_name, password_digest) VALUES ($1, $2, $3) RETURNING id, first_name, last_name';
      const hash = bcrypt.hashSync((user.password as string) + pepper, saltRounds);
      const result = await conn.query(sql, [user.first_name, user.last_name, hash]);
      conn.release();
      return result.rows[0];
    } catch (error) {
      throw new Error(`Cannot create user ${user.first_name}: ${error}`);
    }
  }

  async authenticate(first_name: string, password: string): Promise<User | null> {
    try {
      const conn = await client.connect();
      const sql = 'SELECT * FROM users WHERE first_name = ($1)';
      const result = await conn.query(sql, [first_name]);
      conn.release();

      if (result.rows.length > 0) {
        const user = result.rows[0] as {
          id: number;
          first_name: string;
          last_name: string;
          password_digest: string;
        };

        if (bcrypt.compareSync(password + pepper, user.password_digest)) {
          return { id: user.id, first_name: user.first_name, last_name: user.last_name };
        }
      }

      return null;
    } catch (error) {
      throw new Error(`Cannot authenticate user ${first_name}: ${error}`);
    }
  }
}
