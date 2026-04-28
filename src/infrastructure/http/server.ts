import Fastify from 'fastify';

// Product dependencies
import { InMemoryProductRepository } from '@infrastructure/adapters/in-memory/InMemoryProductRepository.ts';
import { CreateProductUseCase } from '@application/use-cases/CreateProductUseCase.ts';
import { GetProductUseCase } from '@application/use-cases/GetProductUseCase.ts';
import { DeleteProductUseCase } from '@application/use-cases/DeleteProductUseCase.ts';
import { ProductsController, registerProductsRoutes } from '@infrastructure/http/controllers/ProductsController.ts';

// Order dependencies
import { InMemoryOrderRepository } from '@infrastructure/adapters/in-memory/InMemoryOrderRepository.ts';
import { CreateOrderUseCase } from '@application/use-cases/CreateOrderUseCase.ts';
import { GetOrderUseCase } from '@application/use-cases/GetOrderUseCase.ts';
import { GetAllOrdersUseCase } from '@application/use-cases/GetAllOrdersUseCase.ts';
import { OrdersController, registerOrdersRoutes } from '@infrastructure/http/controllers/OrdersController.ts';

import { healthCheck } from '@infrastructure/http/Health.ts';

const app = Fastify({ logger: true });

// Dependency injection - Wiring (Products)
const productRepository = new InMemoryProductRepository();
const createProductUseCase = new CreateProductUseCase(productRepository);
const getProductUseCase = new GetProductUseCase(productRepository);
const deleteProductUseCase = new DeleteProductUseCase(productRepository);

const productsController = new ProductsController(
  createProductUseCase,
  getProductUseCase,
  deleteProductUseCase
);

// Dependency injection - Wiring (Orders)
const orderRepository = new InMemoryOrderRepository();
const createOrderUseCase = new CreateOrderUseCase(orderRepository);
const getOrderUseCase = new GetOrderUseCase(orderRepository);
const getAllOrdersUseCase = new GetAllOrdersUseCase(orderRepository);

const ordersController = new OrdersController(
  createOrderUseCase,
  getOrderUseCase,
  getAllOrdersUseCase
);

// Routes
app.get('/health', () => healthCheck());
registerProductsRoutes(app, productsController);
registerOrdersRoutes(app, ordersController);

// Start server
const start = async () => {
  try {
    await app.listen({ port: 3000 });
    console.log('Server running at http://localhost:3000');
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();

export { app };