import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import express from 'express';
import orderRoutes from './handlers/orders';
import productRoutes from './handlers/products';
import usersRoutes from './handlers/users';

dotenv.config();

const app: express.Application = express();
const address = `0.0.0.0:${process.env.PORT || 3000}`;

app.use(bodyParser.json());

app.get('/', (_req: express.Request, res: express.Response) => {
  res.send('Storefront backend is running');
});

usersRoutes(app);
productRoutes(app);
orderRoutes(app);

if (require.main === module) {
  app.listen(process.env.PORT || 3000, function () {
    console.log(`starting app on: ${address}`);
  });
}

export default app;
