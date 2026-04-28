import { type Order } from '@domain/entities/OrderEntity.ts';
import { type OrderRepository } from '@application/ports/OrderRepository.ts';

export class InMemoryOrderRepository implements OrderRepository {
  private orders = new Map<string, Order>();

  async save(order: Order): Promise<void> {
    this.orders.set(order.id, order);
  }

  async findById(id: string): Promise<Order | null> {
    return this.orders.get(id) ?? null;
  }

  async findByCustomerId(customerId: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(
      (order) => order.customerId === customerId
    );
  }

  async findAll(): Promise<Order[]> {
    return Array.from(this.orders.values());
  }

  async update(order: Order): Promise<void> {
    if (this.orders.has(order.id)) {
      this.orders.set(order.id, order);
    }
  }
}