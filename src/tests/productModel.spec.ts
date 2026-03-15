import { ProductStore } from '../models/product';
import { clearDatabase } from './helpers/db';

const store = new ProductStore();

describe('Product Model', () => {
  beforeAll(async () => {
    await clearDatabase();
  });

  it('create method should add a product', async () => {
    const result = await store.create({
      name: 'Laptop',
      price: 999.99,
      category: 'Electronics'
    });
    expect(result.name).toEqual('Laptop');
  });

  it('index method should return products', async () => {
    const result = await store.index();
    expect(result.length).toBeGreaterThan(0);
  });

  it('show method should return the requested product', async () => {
    const result = await store.show(1);
    expect(result?.id).toEqual(1);
  });
});
