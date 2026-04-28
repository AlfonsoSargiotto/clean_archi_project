import { describe, it, expect } from 'vitest';
import { Order, OrderItem, type OrderStatus } from '@domain/entities/order.entity.ts';

describe('OrderItem Entity', () => {
  describe('constructor', () => {
    it('should create an order item with all properties', () => {
      const props = {
        id: 'item-123',
        productId: 'product-456',
        productName: 'Test Product',
        quantity: 2,
        unitPrice: 50,
      };

      const item = new OrderItem(props);

      expect(item.id).toBe('item-123');
      expect(item.productId).toBe('product-456');
      expect(item.productName).toBe('Test Product');
      expect(item.quantity).toBe(2);
      expect(item.unitPrice).toBe(50);
    });

    it('should calculate subtotal correctly', () => {
      const props = {
        id: 'item-123',
        productId: 'product-456',
        productName: 'Test Product',
        quantity: 3,
        unitPrice: 25,
      };

      const item = new OrderItem(props);

      expect(item.subtotal).toBe(75); // 3 * 25
    });

    it('should handle quantity of 1', () => {
      const props = {
        id: 'item-123',
        productId: 'product-456',
        productName: 'Test Product',
        quantity: 1,
        unitPrice: 100,
      };

      const item = new OrderItem(props);

      expect(item.subtotal).toBe(100);
    });
  });
});

describe('Order Entity', () => {
  const createOrderProps = () => {
    const items = [
      new OrderItem({
        id: 'item-1',
        productId: 'prod-1',
        productName: 'Product A',
        quantity: 2,
        unitPrice: 50,
      }),
      new OrderItem({
        id: 'item-2',
        productId: 'prod-2',
        productName: 'Product B',
        quantity: 1,
        unitPrice: 100,
      }),
    ];

    return {
      id: 'order-123',
      customerId: 'customer-456',
      items: items,
      status: 'pending' as OrderStatus,
      totalAmount: 200, // (2*50) + (1*100)
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    };
  };

  describe('constructor', () => {
    it('should create an order with all properties', () => {
      const props = createOrderProps();
      const order = new Order(props);

      expect(order.id).toBe('order-123');
      expect(order.customerId).toBe('customer-456');
      expect(order.items).toHaveLength(2);
      expect(order.status).toBe('pending');
      expect(order.totalAmount).toBe(200);
      expect(order.createdAt).toEqual(new Date('2024-01-01T00:00:00.000Z'));
      expect(order.updatedAt).toEqual(new Date('2024-01-01T00:00:00.000Z'));
    });

    it('should accept different status values', () => {
      const props = createOrderProps();
      
      const statuses: OrderStatus[] = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
      
      statuses.forEach((status) => {
        const order = new Order({ ...props, status });
        expect(order.status).toBe(status);
      });
    });
  });

  describe('order with empty items', () => {
    it('should handle order with no items', () => {
      const props = {
        ...createOrderProps(),
        items: [],
        totalAmount: 0,
      };

      const order = new Order(props);

      expect(order.items).toHaveLength(0);
      expect(order.totalAmount).toBe(0);
    });
  });

  describe('order total calculation', () => {
    it('should calculate total from multiple items', () => {
      const items = [
        new OrderItem({ id: '1', productId: 'p1', productName: 'A', quantity: 2, unitPrice: 10 }),
        new OrderItem({ id: '2', productId: 'p2', productName: 'B', quantity: 3, unitPrice: 20 }),
        new OrderItem({ id: '3', productId: 'p3', productName: 'C', quantity: 1, unitPrice: 50 }),
      ];

      const expectedTotal = (2 * 10) + (3 * 20) + (1 * 50); // 20 + 60 + 50 = 130

      const order = new Order({
        id: 'order-1',
        customerId: 'cust-1',
        items: items,
        status: 'pending',
        totalAmount: expectedTotal,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      expect(order.totalAmount).toBe(130);
    });
  });
});