import { Injectable, NotImplementedException } from '@nestjs/common';
import { BulkImportProductDto } from './dto/bulk-import-product.dto';
import { GetProductsDto } from './dto/get-products.dto';
import { Product } from './interfaces/product.interface';

@Injectable()
export class ProductsService {
  private readonly products: Product[] = [];

  async bulkImport(
    products: BulkImportProductDto[],
  ): Promise<{ received: number }> {
    products.forEach(async (product) => {
      await this.delay(500);

      const existingProductIndex = this.products.findIndex(
        (currentProduct) => currentProduct.id === product.id,
      );

      if (existingProductIndex >= 0) {
        this.products[existingProductIndex] = {
          ...this.products[existingProductIndex],
          ...product,
        };
        return;
      }

      this.products.push(product);
    });

    return { received: products.length };
  }

  getProducts(_query: GetProductsDto): Product[] {
    throw new NotImplementedException(
      'Candidate task: implement product listing with optional category filter and pagination using limit and offset from GetProductsDto.',
    );
  }

  private async delay(ms: number): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, ms));
  }
}
