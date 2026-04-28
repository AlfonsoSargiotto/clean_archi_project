import { Pool } from 'pg';
import { Order, OrderItem, type OrderItemProps, type OrderProps, type OrderStatus } from '@domain/entities/OrderEntity.ts';
import { type OrderRepository } from '@application/ports/OrderRepository.ts';

export class PostgreSQLOrderRepository implements OrderRepository {
  private pool: Pool;

  constructor(connectionString: string) {
    this.pool = new Pool({ connectionString });
  }

  async save(order: Order): Promise<void> {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      
      // Insert order
      const orderResult = await client.query(
        `INSERT INTO orders (id, customer_id, status, total_amount, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          order.id,
          order.customerId,
          order.status,
          order.totalAmount,
          order.createdAt,
          order.updatedAt,
        ]
      );

      // Insert order items
      for (const item of order.items) {
        await client.query(
          `INSERT INTO order_items (id, order_id, product_id, product_name, quantity, unit_price, subtotal)
           VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [
            item.id,
            order.id,
            item.productId,
            item.productName,
            item.quantity,
            item.unitPrice,
            item.subtotal,
          ]
        );
      }

      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  async findById(id: string): Promise<Order | null> {
    const result = await this.pool.query(
      `SELECT id, customer_id, status, total_amount, created_at, updated_at
       FROM orders WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return null;
    }

    const orderRow = result.rows[0];
    const items = await this.findItemsByOrderId(id);

    return this.mapToOrder(orderRow, items);
  }

  async findByCustomerId(customerId: string): Promise<Order[]> {
    const result = await this.pool.query(
      `SELECT id, customer_id, status, total_amount, created_at, updated_at
       FROM orders WHERE customer_id = $1
       ORDER BY created_at DESC`,
      [customerId]
    );

    const orders: Order[] = [];
    for (const row of result.rows) {
      const items = await this.findItemsByOrderId(row.id);
      orders.push(this.mapToOrder(row, items));
    }

    return orders;
  }

  async findAll(): Promise<Order[]> {
    const result = await this.pool.query(
      `SELECT id, customer_id, status, total_amount, created_at, updated_at
       FROM orders
       ORDER BY created_at DESC`
    );

    const orders: Order[] = [];
    for (const row of result.rows) {
      const items = await this.findItemsByOrderId(row.id);
      orders.push(this.mapToOrder(row, items));
    }

    return orders;
  }

  async update(order: Order): Promise<void> {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      
      await client.query(
        `UPDATE orders SET customer_id = $1, status = $2, total_amount = $3, updated_at = $4
         WHERE id = $5`,
        [order.customerId, order.status, order.totalAmount, new Date(), order.id]
      );

      // Delete existing items and re-insert
      await client.query('DELETE FROM order_items WHERE order_id = $1', [order.id]);
      
      for (const item of order.items) {
        await client.query(
          `INSERT INTO order_items (id, order_id, product_id, product_name, quantity, unit_price, subtotal)
           VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [item.id, order.id, item.productId, item.productName, item.quantity, item.unitPrice, item.subtotal]
        );
      }

      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  private async findItemsByOrderId(orderId: string): Promise<OrderItem[]> {
    const result = await this.pool.query(
      `SELECT id, product_id, product_name, quantity, unit_price, subtotal
       FROM order_items WHERE order_id = $1`,
      [orderId]
    );

    return result.rows.map((row) => {
      const props: OrderItemProps = {
        id: row.id,
        productId: row.product_id,
        productName: row.product_name,
        quantity: parseInt(row.quantity),
        unitPrice: parseFloat(row.unit_price),
      };
      return new OrderItem(props);
    });
  }

  private mapToOrder(row: any, items: OrderItem[]): Order {
    const props: OrderProps = {
      id: row.id,
      customerId: row.customer_id,
      items: items,
      status: row.status as OrderStatus,
      totalAmount: parseFloat(row.total_amount),
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    };
    return new Order(props);
  }
}