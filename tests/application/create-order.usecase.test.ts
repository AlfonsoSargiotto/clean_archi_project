import { describe, it, expect, vi, beforeEach } from 'vitest';
import { CreateOrderUseCase } from '@application/use-cases/CreateOrderUseCase.ts';
import { type OrderRepository } from '@application/ports/OrderRepository.ts';
import { type Order } from '@domain/entities/OrderEntity.ts';

// Mock del repositorio
const createMockOrderRepository = (): OrderRepository => ({
  save: vi.fn().mockResolvedValue(undefined),
  findById: vi.fn().mockResolvedValue(null),
  findByCustomerId: vi.fn().mockResolvedValue([]),
  findAll: vi.fn().mockResolvedValue([]),
  update: vi.fn().mockResolvedValue(undefined),
});

describe('CreateOrderUseCase', () => {
  let orderRepository: OrderRepository;
  let createOrderUseCase: CreateOrderUseCase;

  beforeEach(() => {
    orderRepository = createMockOrderRepository();
    createOrderUseCase = new CreateOrderUseCase(orderRepository);
  });

  it('should create an order with items', async () => {
    const input = {
      customerId: 'customer-123',
      items: [
        {
          productId: 'product-1',
          productName: 'Product A',
          quantity: 2,
          unitPrice: 50,
        },
        {
          productId: 'product-2',
          productName: 'Product B',
          quantity: 1,
          unitPrice: 100,
        },
      ],
    };

    const result = await createOrderUseCase.execute(input);

    expect(result.order).toBeDefined();
    expect(result.order.customerId).toBe('customer-123');
    expect(result.order.items).toHaveLength(2);
    expect(result.order.status).toBe('pending');
  });

  it('should calculate correct total amount', async () => {
    const input = {
      customerId: 'customer-123',
      items: [
        {
          productId: 'product-1',
          productName: 'Product A',
          quantity: 2,
          unitPrice: 50, // 100
        },
        {
          productId: 'product-2',
          productName: 'Product B',
          quantity: 1,
          unitPrice: 100, // 100
        },
      ],
    };

    const result = await createOrderUseCase.execute(input);

    expect(result.order.totalAmount).toBe(200); // 100 + 100
  });

  it('should calculate subtotal for each item', async () => {
    const input = {
      customerId: 'customer-123',
      items: [
        {
          productId: 'product-1',
          productName: 'Product A',
          quantity: 3,
          unitPrice: 25, // 75
        },
      ],
    };

    const result = await createOrderUseCase.execute(input);

    expect(result.order.items[0].subtotal).toBe(75);
  });

  it('should save order via repository', async () => {
    const input = {
      customerId: 'customer-123',
      items: [
        {
          productId: 'product-1',
          productName: 'Product A',
          quantity: 1,
          unitPrice: 50,
        },
      ],
    };

    await createOrderUseCase.execute(input);

    expect(orderRepository.save).toHaveBeenCalledTimes(1);
    expect(orderRepository.save).toHaveBeenCalledWith(expect.any(Object));
  });

  it('should set createdAt and updatedAt dates', async () => {
    const before = new Date();
    
    const input = {
      customerId: 'customer-123',
      items: [
        {
          productId: 'product-1',
          productName: 'Product A',
          quantity: 1,
          unitPrice: 50,
        },
      ],
    };

    const result = await createOrderUseCase.execute(input);
    
    const after = new Date();

    expect(result.order.createdAt.getTime()).toBeGreaterThanOrEqual(before.getTime());
    expect(result.order.createdAt.getTime()).toBeLessThanOrEqual(after.getTime());
    expect(result.order.updatedAt.getTime()).toBeGreaterThanOrEqual(before.getTime());
    expect(result.order.updatedAt.getTime()).toBeLessThanOrEqual(after.getTime());
  });
});