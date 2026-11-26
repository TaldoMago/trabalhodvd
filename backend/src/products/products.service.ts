import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService, Product } from '../database/database.service';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductsService {
  constructor(private db: DatabaseService) {}
  findAll(q = '', category?: string) {
    const term = q.toLowerCase();
    return this.db.state.products.filter(p =>
      (!category || p.category === category) &&
      `${p.name} ${p.sku} ${p.category} ${p.supplier}`.toLowerCase().includes(term));
  }
  findOne(id: number) {
    const product = this.db.state.products.find(p => p.id === id);
    if (!product) throw new NotFoundException('Produto não encontrado');
    return product;
  }
  create(dto: CreateProductDto) {
    const id = this.db.nextId('products');
    const product: Product = {
      id, name: dto.name.trim(), category: dto.category || 'Vestuário',
      sku: dto.sku?.trim() || `SKU-${id}`, supplier: dto.supplier || 'Fornecedor a definir',
      icon: dto.icon || '👕', stock: dto.stock ?? 0, min: dto.min ?? 0,
      price: dto.price ?? 0, daily: dto.daily ?? 2, lead: dto.lead ?? 4,
    };
    if (this.db.state.products.some(p => p.sku === product.sku)) throw new ConflictException(`SKU ${product.sku} já existe`);
    this.db.state.products.unshift(product); this.db.save(); return product;
  }
  update(id: number, dto: Partial<CreateProductDto>) {
    const product = this.findOne(id);
    const updated = { ...product, ...dto, name: dto.name?.trim() || product.name, sku: dto.sku?.trim() || product.sku };
    if (this.db.state.products.some(p => p.id !== id && p.sku === updated.sku)) throw new ConflictException(`SKU ${updated.sku} já existe`);
    Object.assign(product, updated); this.db.save(); return product;
  }
  remove(id: number) {
    this.findOne(id);
    this.db.state.products = this.db.state.products.filter(p => p.id !== id);
    this.db.save();
  }
}
