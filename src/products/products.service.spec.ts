import { Test, TestingModule } from '@nestjs/testing';
import { GetProductsDto } from './dto/get-products.dto';
import { Product } from './interfaces/product.interface';
import { ProductsService } from './products.service';

describe('ProductsService', () => {
  let productsService: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductsService],
    }).compile();

    productsService = module.get<ProductsService>(ProductsService);
  });

  describe('bulkImport', () => {
    it('returns the amount of received records', async () => {
      const result = await productsService.bulkImport([
        {
          id: 'p-1',
          name: 'Mechanical Keyboard',
          category: 'Accessories',
          price: 189.9,
          stockQuantity: 12,
          createdAt: new Date('2026-01-01T00:00:00.000Z'),
        },
        {
          id: 'p-2',
          name: 'USB-C Hub',
          category: 'Accessories',
          price: 59.9,
          stockQuantity: 30,
          createdAt: new Date('2026-01-02T00:00:00.000Z'),
        },
      ]);

      expect(result).toEqual({ received: 2 });
    });
  });

  describe('getProducts', () => {
    it('returns filtered and paginated products', () => {
      const storedProducts = (
        productsService as unknown as { products: Product[] }
      ).products;
      storedProducts.push(
        {
          id: 'p-1',
          name: 'Mechanical Keyboard',
          category: 'Accessories',
          price: 189.9,
          stockQuantity: 12,
          createdAt: new Date('2026-01-01T00:00:00.000Z'),
        },
        {
          id: 'p-2',
          name: 'Notebook',
          category: 'Stationery',
          price: 24.9,
          stockQuantity: 150,
          createdAt: new Date('2026-01-03T00:00:00.000Z'),
        },
      );

      const query: GetProductsDto = {
        category: 'Accessories',
        limit: 10,
        offset: 0,
      };

      const result = productsService.getProducts(query);

      expect(result).toEqual([
        {
          id: 'p-1',
          name: 'Mechanical Keyboard',
          category: 'Accessories',
          price: 189.9,
          stockQuantity: 12,
          createdAt: new Date('2026-01-01T00:00:00.000Z'),
        },
      ]);
    });
  });
});
