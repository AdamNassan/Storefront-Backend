import express, { Request, Response } from 'express';
import verifyAuthToken from '../middleware/auth';
import { Product, ProductStore } from '../models/product';

const store = new ProductStore();

const productRoutes = (app: express.Application): void => {
  app.get('/products/popular', async (_req: Request, res: Response) => {
    try {
      const products = await store.popular(5);
      res.json(products);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.get('/products', async (_req: Request, res: Response) => {
    try {
      const products = await store.index();
      res.json(products);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.get('/products/:id', async (req: Request, res: Response) => {
    try {
      const product = await store.show(Number(req.params.id));
      if (!product) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }
      res.json(product);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.post('/products', verifyAuthToken, async (req: Request, res: Response) => {
    try {
      const product: Product = {
        name: req.body.name,
        price: Number(req.body.price),
        category: req.body.category
      };

      const createdProduct = await store.create(product);
      res.status(201).json(createdProduct);
    } catch (error) {
      res.status(400).json(error);
    }
  });
};

export default productRoutes;
