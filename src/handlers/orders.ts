import express, { Request, Response } from 'express';
import verifyAuthToken from '../middleware/auth';
import { OrderStore } from '../models/order';

const store = new OrderStore();

const orderRoutes = (app: express.Application): void => {
  app.get('/orders/:user_id', verifyAuthToken, async (req: Request, res: Response) => {
    try {
      const order = await store.currentOrderByUser(Number(req.params.user_id));
      if (!order) {
        res.status(404).json({ error: 'No active order found for this user' });
        return;
      }
      res.json(order);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.post('/orders', verifyAuthToken, async (req: Request, res: Response) => {
    try {
      const createdOrder = await store.create({
        user_id: Number(req.body.user_id),
        status: req.body.status
      });
      res.status(201).json(createdOrder);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.post('/orders/:id/products', verifyAuthToken, async (req: Request, res: Response) => {
    try {
      const addedProduct = await store.addProduct({
        order_id: Number(req.params.id),
        product_id: Number(req.body.product_id),
        quantity: Number(req.body.quantity)
      });
      res.status(201).json(addedProduct);
    } catch (error) {
      res.status(400).json(error);
    }
  });
};

export default orderRoutes;
