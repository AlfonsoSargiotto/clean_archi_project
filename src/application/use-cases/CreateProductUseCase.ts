import { Product, type ProductProps } from '@domain/entities/ProductEntity.ts';
import { type ProductRepository } from '@application/ports/ProductRepository.ts';
import { generateId } from '@shared/IdGenerator.ts';

export type CreateProductInput = {
  name: string;
  sku: string;
  price: number;
  description: string;
};

export type CreateProductOutput = {
  product: Product;
};

export class CreateProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(input: CreateProductInput): Promise<CreateProductOutput> {
    const productProps: ProductProps = {
      id: generateId(),
      name: input.name,
      sku: input.sku,
      price: input.price,
      description: input.description,
      createdAt: new Date(),
    };

    const product = new Product(productProps);

    await this.productRepository.save(product);

    return { product };
  }
}