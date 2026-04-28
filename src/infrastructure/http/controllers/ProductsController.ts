import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { type CreateProductUseCase } from '@application/use-cases/CreateProductUseCase.ts';
import { type GetProductUseCase } from '@application/use-cases/GetProductUseCase.ts';
import { type DeleteProductUseCase } from '@application/use-cases/DeleteProductUseCase.ts';

export class ProductsController {
  constructor(
    private readonly createProductUseCase: CreateProductUseCase,
    private readonly getProductUseCase: GetProductUseCase,
    private readonly deleteProductUseCase: DeleteProductUseCase
  ) {}

  async create(req: FastifyRequest, reply: FastifyReply) {
    const input = req.body as {
      name: string;
      sku: string;
      price: number;
      description: string;
    };

    const result = await this.createProductUseCase.execute(input);

    return reply.status(201).send({
      id: result.product.id,
      name: result.product.name,
      sku: result.product.sku,
      price: result.product.price,
      description: result.product.description,
      createdAt: result.product.createdAt.toISOString(),
    });
  }

  async getById(req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
    const result = await this.getProductUseCase.execute({ id: req.params.id });

    if (!result.product) {
      return reply.status(404).send({ error: 'Product not found' });
    }

    return reply.send({
      id: result.product.id,
      name: result.product.name,
      sku: result.product.sku,
      price: result.product.price,
      description: result.product.description,
      createdAt: result.product.createdAt.toISOString(),
    });
  }

  async delete(req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
    await this.deleteProductUseCase.execute({ id: req.params.id });
    return reply.status(204).send();
  }
}

export function registerProductsRoutes(
  app: FastifyInstance,
  controller: ProductsController
) {
  app.post('/products', controller.create.bind(controller));
  app.get('/products/:id', controller.getById.bind(controller));
  app.delete('/products/:id', controller.delete.bind(controller));
}