import Fastify from 'fastify';
import { InMemoryProductRepository } from '@infrastructure/adapters/in-memory/in-memory-product.repository';
import { CreateProductUseCase } from '@application/use-cases/create-product.usecase';
import { GetProductUseCase } from '@application/use-cases/get-product.usecase';
import { DeleteProductUseCase } from '@application/use-cases/delete-product.usecase';
import { ProductsController, registerProductsRoutes } from '@infrastructure/http/controllers/products.controller';
import { healthCheck } from '@infrastructure/http/health';

const app = Fastify({ logger: true });

// Dependency injection - Wiring
const productRepository = new InMemoryProductRepository();
const createProductUseCase = new CreateProductUseCase(productRepository);
const getProductUseCase = new GetProductUseCase(productRepository);
const deleteProductUseCase = new DeleteProductUseCase(productRepository);

const productsController = new ProductsController(
  createProductUseCase,
  getProductUseCase,
  deleteProductUseCase
);

// Routes
app.get('/health', () => healthCheck());
registerProductsRoutes(app, productsController);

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