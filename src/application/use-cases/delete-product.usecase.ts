import { type ProductRepository } from '@application/ports/product.repository';

export type DeleteProductInput = {
  id: string;
};

export type DeleteProductOutput = {
  success: boolean;
};

export class DeleteProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(input: DeleteProductInput): Promise<DeleteProductOutput> {
    await this.productRepository.delete(input.id);
    return { success: true };
  }
}