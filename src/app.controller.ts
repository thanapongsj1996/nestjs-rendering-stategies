import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { AppService } from './app.service';
import { Product } from './models/product';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('products')
  getProducts(): Promise<Product[]> {
    return this.appService.getProducts();
  }

  @Get('products/:id')
  async getProductById(@Param('id') id: string): Promise<Product> {
    return this.appService.getProductById(id);
  }
}
