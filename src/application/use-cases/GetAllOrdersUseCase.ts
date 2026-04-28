import { type Order } from '@domain/entities/OrderEntity.ts';
import { type OrderRepository } from '@application/ports/OrderRepository.ts';

export type GetAllOrdersOutput = {
  orders: Order[];
};

export class GetAllOrdersUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(): Promise<GetAllOrdersOutput> {
    const orders = await this.orderRepository.findAll();
    return { orders };
  }
}