import { UserStore } from '../models/user';
import { clearDatabase } from './helpers/db';

const store = new UserStore();

describe('User Model', () => {
  beforeAll(async () => {
    await clearDatabase();
  });

  it('create method should add a user', async () => {
    const result = await store.create({
      first_name: 'Alice',
      last_name: 'Smith',
      password: 'password123'
    });
    expect(result.first_name).toEqual('Alice');
    expect(result.last_name).toEqual('Smith');
  });

  it('index method should return users', async () => {
    const result = await store.index();
    expect(result.length).toBeGreaterThan(0);
  });

  it('show method should return the requested user', async () => {
    const result = await store.show(1);
    expect(result?.id).toEqual(1);
  });

  it('authenticate method should return user when credentials are valid', async () => {
    const result = await store.authenticate('Alice', 'password123');
    expect(result?.first_name).toEqual('Alice');
  });
});
