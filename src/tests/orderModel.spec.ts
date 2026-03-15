import { OrderStore } from '../models/order';
import { ProductStore } from '../models/product';
import { UserStore } from '../models/user';
import { clearDatabase } from './helpers/db';

const userStore = new UserStore();
const productStore = new ProductStore();
const orderStore = new OrderStore();

describe('Order Model', () => {
  beforeAll(async () => {
    await clearDatabase();
    await userStore.create({
      first_name: 'Order',
      last_name: 'User',
      password: 'password123'
    });
    await productStore.create({ name: 'Phone', price: 499.99, category: 'Electronics' });
  });

  it('create method should add an order', async () => {
    const result = await orderStore.create({ user_id: 1, status: 'active' });
    expect(result.user_id).toEqual(1);
    expect(result.status).toEqual('active');
  });

  it('currentOrderByUser should return active order', async () => {
    const result = await orderStore.currentOrderByUser(1);
    expect(result?.status).toEqual('active');
  });

  it('addProduct should add a product to the order', async () => {
    const result = await orderStore.addProduct({ order_id: 1, product_id: 1, quantity: 2 });
    expect(result.order_id).toEqual(1);
    expect(result.product_id).toEqual(1);
    expect(result.quantity).toEqual(2);
  });
});
