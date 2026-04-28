import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { type CreateOrderUseCase, type OrderItemInput } from '@application/use-cases/CreateOrderUseCase.ts';
import { type GetOrderUseCase } from '@application/use-cases/GetOrderUseCase.ts';
import { type GetAllOrdersUseCase } from '@application/use-cases/GetAllOrdersUseCase.ts';

export class OrdersController {
  constructor(
    private readonly createOrderUseCase: CreateOrderUseCase,
    private readonly getOrderUseCase: GetOrderUseCase,
    private readonly getAllOrdersUseCase: GetAllOrdersUseCase
  ) {}

  async create(req: FastifyRequest, reply: FastifyReply) {
    const input = req.body as {
      customerId: string;
      items: OrderItemInput[];
    };

    const result = await this.createOrderUseCase.execute(input);

    return reply.status(201).send({
      id: result.order.id,
      customerId: result.order.customerId,
      items: result.order.items.map((item) => ({
        id: item.id,
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        subtotal: item.subtotal,
      })),
      status: result.order.status,
      totalAmount: result.order.totalAmount,
      createdAt: result.order.createdAt.toISOString(),
      updatedAt: result.order.updatedAt.toISOString(),
    });
  }

  async getById(req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
    const result = await this.getOrderUseCase.execute({ id: req.params.id });

    if (!result.order) {
      return reply.status(404).send({ error: 'Order not found' });
    }

    return reply.send({
      id: result.order.id,
      customerId: result.order.customerId,
      items: result.order.items.map((item) => ({
        id: item.id,
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        subtotal: item.subtotal,
      })),
      status: result.order.status,
      totalAmount: result.order.totalAmount,
      createdAt: result.order.createdAt.toISOString(),
      updatedAt: result.order.updatedAt.toISOString(),
    });
  }

  async findAll(_req: FastifyRequest, reply: FastifyReply) {
    const result = await this.getAllOrdersUseCase.execute();

    return reply.send({
      orders: result.orders.map((order) => ({
        id: order.id,
        customerId: order.customerId,
        items: order.items.map((item) => ({
          id: item.id,
          productId: item.productId,
          productName: item.productName,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          subtotal: item.subtotal,
        })),
        status: order.status,
        totalAmount: order.totalAmount,
        createdAt: order.createdAt.toISOString(),
        updatedAt: order.updatedAt.toISOString(),
      })),
    });
  }
}

export function registerOrdersRoutes(
  app: FastifyInstance,
  controller: OrdersController
) {
  app.post('/orders', controller.create.bind(controller));
  app.get('/orders', controller.findAll.bind(controller));
  app.get('/orders/:id', controller.getById.bind(controller));
}