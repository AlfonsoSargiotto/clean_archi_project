import { type Product } from '@domain/entities/product.entity';
import { type ProductRepository } from '@application/ports/product.repository';

export type GetProductInput = {
  id: string;
};

export type GetProductOutput = {
  product: Product | null;
};

export class GetProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(input: GetProductInput): Promise<GetProductOutput> {
    const product = await this.productRepository.findById(input.id);
    return { product };
  }
}