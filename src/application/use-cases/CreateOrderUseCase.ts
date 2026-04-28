import { Order, OrderItem, type OrderItemProps, type OrderProps, type OrderStatus } from '@domain/entities/OrderEntity.ts';
import { type OrderRepository } from '@application/ports/OrderRepository.ts';
import { generateId } from '@shared/IdGenerator.ts';

export type OrderItemInput = {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
};

export type CreateOrderInput = {
  customerId: string;
  items: OrderItemInput[];
};

export type CreateOrderOutput = {
  order: Order;
};

export class CreateOrderUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(input: CreateOrderInput): Promise<CreateOrderOutput> {
    const now = new Date();

    // Crear los OrderItems
    const items: OrderItem[] = input.items.map((itemInput) => {
      const itemProps: OrderItemProps = {
        id: generateId(),
        productId: itemInput.productId,
        productName: itemInput.productName,
        quantity: itemInput.quantity,
        unitPrice: itemInput.unitPrice,
      };
      return new OrderItem(itemProps);
    });

    // Calcular total
    const totalAmount = items.reduce((sum, item) => sum + item.subtotal, 0);

    const orderProps: OrderProps = {
      id: generateId(),
      customerId: input.customerId,
      items: items,
      status: 'pending' as OrderStatus,
      totalAmount: totalAmount,
      createdAt: now,
      updatedAt: now,
    };

    const order = new Order(orderProps);

    await this.orderRepository.save(order);

    return { order };
  }
}