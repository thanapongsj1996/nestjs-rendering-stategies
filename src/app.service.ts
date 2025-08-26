import { Injectable } from '@nestjs/common';
import { Product } from './models/product';
import { productsMock } from './mocks/products.mock';

const DELAY_SECONDS = 5;

@Injectable()
export class AppService {
  async getProducts(): Promise<Product[]> {
    // Simulate async delay
    await new Promise((resolve) => setTimeout(resolve, DELAY_SECONDS * 1000));
    return productsMock;
  }

  async getProductById(id: string): Promise<Product> {
    // Simulate async delay
    await new Promise((resolve) => setTimeout(resolve, DELAY_SECONDS * 1000));
    const product = productsMock.find((p) => p.id === Number(id));
    if (!product) {
      throw new Error(`Product with id ${id} not found`);
    }
    return product;
  }
}
