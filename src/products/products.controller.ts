import {
  Body,
  Controller,
  Get,
  ParseArrayPipe,
  Post,
  Query,
} from '@nestjs/common';
import { BulkImportProductDto } from './dto/bulk-import-product.dto';
import { GetProductsDto } from './dto/get-products.dto';
import { Product } from './interfaces/product.interface';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post('bulk-import')
  async bulkImport(
    @Body(new ParseArrayPipe({ items: BulkImportProductDto }))
    products: BulkImportProductDto[],
  ): Promise<{ received: number }> {
    return await this.productsService.bulkImport(products);
  }

  @Get()
  getProducts(@Query() query: GetProductsDto): Product[] {
    return this.productsService.getProducts(query);
  }
}
