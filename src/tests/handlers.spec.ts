import supertest from 'supertest';
import app from '../server';
import { clearDatabase } from './helpers/db';

const request = supertest(app);

describe('API Endpoints', () => {
  let token = '';

  beforeAll(async () => {
    await clearDatabase();
  });

  it('POST /users should create a user and return a token', async () => {
    const res = await request.post('/users').send({
      first_name: 'John',
      last_name: 'Doe',
      password: 'password123'
    });

    expect(res.status).toEqual(201);
    expect(res.body.token).toBeDefined();
    token = res.body.token;
  });

  it('POST /users/authenticate should return token for existing user', async () => {
    const res = await request.post('/users/authenticate').send({
      first_name: 'John',
      password: 'password123'
    });

    expect(res.status).toEqual(200);
    expect(res.body.token).toBeDefined();
  });

  it('GET /users should return users for authorized request', async () => {
    const res = await request.get('/users').set('Authorization', `Bearer ${token}`);
    expect(res.status).toEqual(200);
  });

  it('GET /users/:id should return a user for authorized request', async () => {
    const res = await request.get('/users/1').set('Authorization', `Bearer ${token}`);
    expect(res.status).toEqual(200);
    expect(res.body.id).toEqual(1);
    expect(Array.isArray(res.body.recent_purchases)).toBeTrue();
  });

  it('POST /products should create a product for authorized request', async () => {
    const res = await request
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Book', price: 19.99, category: 'Education' });

    expect(res.status).toEqual(201);
  });

  it('GET /products should return products', async () => {
    const res = await request.get('/products');
    expect(res.status).toEqual(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('GET /products/:id should return a single product', async () => {
    const res = await request.get('/products/1');
    expect(res.status).toEqual(200);
    expect(res.body.id).toEqual(1);
  });

  it('GET /products/popular should return up to 5 products with total_ordered', async () => {
    const res = await request.get('/products/popular');
    expect(res.status).toEqual(200);
    expect(Array.isArray(res.body)).toBeTrue();
    expect(res.body.length).toBeLessThanOrEqual(5);
    expect(res.body[0].total_ordered).toBeDefined();
  });

  it('POST /orders should create an order for authorized request', async () => {
    const res = await request
      .post('/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({ user_id: 1, status: 'active' });

    expect(res.status).toEqual(201);
  });

  it('POST /orders/:id/products should add a product to order for authorized request', async () => {
    const res = await request
      .post('/orders/1/products')
      .set('Authorization', `Bearer ${token}`)
      .send({ product_id: 1, quantity: 3 });

    expect(res.status).toEqual(201);
  });

  it('GET /orders/:user_id should return active order for authorized request', async () => {
    const res = await request.get('/orders/1').set('Authorization', `Bearer ${token}`);
    expect(res.status).toEqual(200);
    expect(res.body.user_id).toEqual(1);
  });
});
