import {
  Injectable, ConflictException, BadRequestException,
  ServiceUnavailableException, HttpException,
} from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductResponseDto } from './dto/product-response.dto';
import { ResourceNotFoundException } from '../common/exceptions/resource-not-found.exception';

export interface Product {
  id: number;
  name: string;
  slug: string;
  category: string;
  price: number;
  stock: number;
  description?: string;
  createdAt: Date;
}

@Injectable()
export class ProductsService {
  private products: Product[] = [
    {
      id: 1, name: 'Laptop', slug: 'laptop', category: 'electronics',
      price: 15000000, stock: 10, description: 'Laptop gaming', createdAt: new Date(),
    },
  ];
  private nextId = 2;

  private toDto(p: Product) {
    return plainToInstance(ProductResponseDto, p, { excludeExtraneousValues: true });
  }

  private async validateUser(userId: string) {
    const baseUrl = process.env.USER_SERVICE_URL ?? 'http://localhost:3001';
    try {
      const res = await fetch(`${baseUrl}/users/${userId}`);
      if (!res.ok) {
        throw new BadRequestException(`User ${userId} tidak ditemukan di User Service`);
      }
    } catch (e) {
      if (e instanceof HttpException) throw e;
      throw new ServiceUnavailableException('User Service tidak dapat dihubungi');
    }
  }

  async findAll(category?: string, minPrice?: number): Promise<ProductResponseDto[]> {
    return this.products
      .filter(p => !category || p.category.toLowerCase() === category.toLowerCase())
      .filter(p => minPrice === undefined || p.price >= minPrice)
      .map(p => this.toDto(p));
  }

  async findOne(id: number): Promise<ProductResponseDto> {
    const product = this.products.find(p => p.id === id);
    if (!product) throw new ResourceNotFoundException('Produk', id);
    return this.toDto(product);
  }

  async create(dto: CreateProductDto, userId?: string): Promise<ProductResponseDto> {
    if (userId) await this.validateUser(userId);
    if (this.products.some(p => p.slug === dto.slug)) {
      throw new ConflictException('Slug sudah digunakan');
    }
    const product: Product = { id: this.nextId++, ...dto, createdAt: new Date() };
    this.products.push(product);
    return this.toDto(product);
  }

  async update(id: number, dto: UpdateProductDto): Promise<ProductResponseDto> {
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) throw new ResourceNotFoundException('Produk', id);
    if (dto.slug && this.products.some(p => p.slug === dto.slug && p.id !== id)) {
      throw new ConflictException('Slug sudah digunakan');
    }
    this.products[index] = { ...this.products[index], ...dto };
    return this.toDto(this.products[index]);
  }

  async remove(id: number): Promise<void> {
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) throw new ResourceNotFoundException('Produk', id);
    this.products.splice(index, 1);
  }
}