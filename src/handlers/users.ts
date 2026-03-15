import dotenv from 'dotenv';
import express, { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import verifyAuthToken from '../middleware/auth';
import { OrderStore } from '../models/order';
import { User, UserStore } from '../models/user';

dotenv.config();

const store = new UserStore();
const orderStore = new OrderStore();

const usersRoutes = (app: express.Application): void => {
  app.get('/users', verifyAuthToken, async (_req: Request, res: Response) => {
    try {
      const users = await store.index();
      res.json(users);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.get('/users/:id', verifyAuthToken, async (req: Request, res: Response) => {
    try {
      const userId = Number(req.params.id);
      const user = await store.show(userId);
      if (!user) {
        res.status(404).json({ error: 'User not found' });
        return;
      }

      const recentPurchases = await orderStore.recentPurchasesByUser(userId);
      res.json({ ...user, recent_purchases: recentPurchases });
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.post('/users', async (req: Request, res: Response) => {
    try {
      const user: User = {
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        password: req.body.password
      };

      const createdUser = await store.create(user);
      const token = jwt.sign({ user: createdUser }, process.env.TOKEN_SECRET as string);
      res.status(201).json({ token, user: createdUser });
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.post('/users/authenticate', async (req: Request, res: Response) => {
    try {
      const user = await store.authenticate(req.body.first_name, req.body.password);
      if (!user) {
        res.status(401).json({ error: 'Invalid credentials' });
        return;
      }

      const token = jwt.sign({ user }, process.env.TOKEN_SECRET as string);
      res.json({ token, user });
    } catch (error) {
      res.status(401).json(error);
    }
  });
};

export default usersRoutes;
