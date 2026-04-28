import { type Order } from '@domain/entities/OrderEntity.ts';
import { type OrderRepository } from '@application/ports/OrderRepository.ts';

export type GetOrderInput = {
  id: string;
};

export type GetOrderOutput = {
  order: Order | null;
};

export class GetOrderUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(input: GetOrderInput): Promise<GetOrderOutput> {
    const order = await this.orderRepository.findById(input.id);
    return { order };
  }
}