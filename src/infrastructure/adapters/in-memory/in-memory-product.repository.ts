import { type Product } from '@domain/entities/product.entity';
import { type ProductRepository } from '@application/ports/product.repository';

export class InMemoryProductRepository implements ProductRepository {
  private products: Map<string, Product> = new Map();

  async save(product: Product): Promise<void> {
    this.products.set(product.id, product);
  }

  async findById(id: string): Promise<Product | null> {
    return this.products.get(id) ?? null;
  }

  async findAll(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async delete(id: string): Promise<void> {
    this.products.delete(id);
  }
}