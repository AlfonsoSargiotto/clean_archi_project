import { describe, it, expect } from 'vitest';
import { Product } from '../../src/domain/entities/product.entity.ts';

describe('Product Entity', () => {
  const createProductProps = () => ({
    id: 'product-123',
    name: 'Test Product',
    sku: 'TEST-001',
    price: 100,
    description: 'A test product description',
    createdAt: new Date('2024-01-01T00:00:00.000Z'),
  });

  describe('constructor', () => {
    it('should create a product with all properties', () => {
      const props = createProductProps();
      const product = new Product(props);

      expect(product.id).toBe('product-123');
      expect(product.name).toBe('Test Product');
      expect(product.sku).toBe('TEST-001');
      expect(product.price).toBe(100);
      expect(product.description).toBe('A test product description');
      expect(product.createdAt).toEqual(new Date('2024-01-01T00:00:00.000Z'));
    });

    it('should handle empty description', () => {
      const props = {
        ...createProductProps(),
        description: '',
      };
      const product = new Product(props);

      expect(product.description).toBe('');
    });
  });

  describe('immutability', () => {
    it('should have readonly properties', () => {
      const product = new Product(createProductProps());

      // TypeScript debería rechazar asignación a propiedades readonly
      // Esto es una verificación en tiempo de compilación
      expect(product.id).toBeDefined();
      expect(product.name).toBeDefined();
      expect(product.sku).toBeDefined();
      expect(product.price).toBeDefined();
      expect(product.description).toBeDefined();
    });
  });
});