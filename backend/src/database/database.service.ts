import { Injectable, OnModuleInit } from '@nestjs/common';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as bcrypt from 'bcryptjs';

export interface StockUser { id: number; name: string; email: string; role: 'Administrador' | 'Operador'; passwordHash: string; }
export interface Product {
  id: number; name: string; category: string; sku: string; stock: number; min: number;
  price: number; supplier: string; icon: string; daily: number; lead: number;
}
export interface Supplier { id: number; name: string; email: string; }
export interface Movement {
  id: number; date: string; productId: number; product: string; type: 'Entrada' | 'Saída';
  qty: number; supplier: string; user: string;
}
export interface DatabaseState {
  nextId: { products: number; suppliers: number; movements: number };
  users: StockUser[]; suppliers: Supplier[]; products: Product[]; movements: Movement[];
}

@Injectable()
export class DatabaseService implements OnModuleInit {
  private readonly file = path.join(process.cwd(), 'data', 'data.json');
  state: DatabaseState;

  async onModuleInit() {
    fs.mkdirSync(path.dirname(this.file), { recursive: true });
    if (!fs.existsSync(this.file)) this.state = await this.seed();
    else {
      this.state = JSON.parse(fs.readFileSync(this.file, 'utf8'));
      if (!this.state.users?.length || !this.state.users[0].passwordHash) this.state = await this.seed();
    }
    this.save();
  }

  private async seed(): Promise<DatabaseState> {
    const users = await Promise.all([
      this.makeUser(1, 'Eduardo Isaias', 'admin@stockpro.com', 'Administrador', 'admin123'),
      this.makeUser(2, 'Lucas Silva', 'lucas@stockpro.com', 'Operador', 'lucas123'),
    ]);
    return {
      nextId: { products: 14, suppliers: 6, movements: 6 },
      users,
      suppliers: [
        { id: 1, name: 'Moda Center', email: 'contato@modacenter.com.br' },
        { id: 2, name: 'Nike Brasil', email: 'comercial@nike.exemplo.com.br' },
        { id: 3, name: 'Adidas Brasil', email: 'comercial@adidas.exemplo.com.br' },
        { id: 4, name: 'Puma Brasil', email: 'comercial@puma.exemplo.com.br' },
        { id: 5, name: 'Lacoste Brasil', email: 'comercial@lacoste.exemplo.com.br' },
      ],
      products: [
        { id: 1, name: 'Camiseta Básica', category: 'Vestuário', sku: 'VES-001', stock: 62, min: 20, price: 39.9, supplier: 'Moda Center', icon: '👕', daily: 12, lead: 5 },
        { id: 2, name: 'Camiseta Dry-Fit Nike', category: 'Esportivo', sku: 'ESP-001', stock: 28, min: 12, price: 149.9, supplier: 'Nike Brasil', icon: '👕', daily: 4, lead: 5 },
        { id: 3, name: 'Tênis Adidas Runfalcon', category: 'Esportivo', sku: 'ESP-002', stock: 4, min: 10, price: 299.9, supplier: 'Adidas Brasil', icon: '👟', daily: 3, lead: 6 },
        { id: 4, name: 'Moletom Puma Essentials', category: 'Esportivo', sku: 'ESP-003', stock: 15, min: 8, price: 249.9, supplier: 'Puma Brasil', icon: '🧥', daily: 2, lead: 5 },
        { id: 5, name: 'Polo Lacoste Classic', category: 'Esportivo', sku: 'ESP-004', stock: 9, min: 10, price: 549.9, supplier: 'Lacoste Brasil', icon: '👔', daily: 1, lead: 7 },
        { id: 6, name: 'Bermuda Nike Sportswear', category: 'Esportivo', sku: 'ESP-005', stock: 40, min: 15, price: 129.9, supplier: 'Nike Brasil', icon: '🩳', daily: 3, lead: 5 },
        { id: 7, name: 'Jaqueta Adidas Corta-Vento', category: 'Esportivo', sku: 'ESP-006', stock: 7, min: 8, price: 399.9, supplier: 'Adidas Brasil', icon: '🧥', daily: 1, lead: 6 },
        { id: 8, name: 'Legging Nike Pro Feminina', category: 'Feminino', sku: 'FEM-001', stock: 18, min: 10, price: 179.9, supplier: 'Nike Brasil', icon: '🏃‍♀️', daily: 3, lead: 5 },
        { id: 9, name: 'Top Esportivo Puma Feminino', category: 'Feminino', sku: 'FEM-002', stock: 6, min: 12, price: 119.9, supplier: 'Puma Brasil', icon: '🎽', daily: 3, lead: 4 },
        { id: 10, name: 'Vestido Casual Feminino', category: 'Feminino', sku: 'FEM-003', stock: 25, min: 10, price: 159.9, supplier: 'Moda Center', icon: '👗', daily: 2, lead: 5 },
        { id: 11, name: 'Blusa Cropped Feminina', category: 'Feminino', sku: 'FEM-004', stock: 30, min: 12, price: 69.9, supplier: 'Moda Center', icon: '👚', daily: 4, lead: 4 },
        { id: 12, name: 'Calça Jogger Adidas Feminina', category: 'Feminino', sku: 'FEM-005', stock: 5, min: 10, price: 229.9, supplier: 'Adidas Brasil', icon: '👖', daily: 2, lead: 6 },
        { id: 13, name: 'Polo Lacoste Feminina', category: 'Feminino', sku: 'FEM-006', stock: 11, min: 6, price: 499.9, supplier: 'Lacoste Brasil', icon: '👚', daily: 1, lead: 7 },
      ],
      movements: [
        { id: 1, date: '2026-10-26T09:12:00-03:00', productId: 3, product: 'Tênis Adidas Runfalcon', type: 'Entrada', qty: 20, supplier: 'Adidas Brasil', user: 'Eduardo' },
        { id: 2, date: '2026-10-26T08:45:00-03:00', productId: 2, product: 'Camiseta Dry-Fit Nike', type: 'Saída', qty: 5, supplier: '—', user: 'Eduardo' },
        { id: 3, date: '2026-10-25T16:32:00-03:00', productId: 8, product: 'Legging Nike Pro Feminina', type: 'Entrada', qty: 30, supplier: 'Nike Brasil', user: 'Lucas Silva' },
        { id: 4, date: '2026-10-25T14:21:00-03:00', productId: 9, product: 'Top Esportivo Puma Feminino', type: 'Saída', qty: 10, supplier: '—', user: 'Mariana Costa' },
        { id: 5, date: '2026-10-25T11:05:00-03:00', productId: 5, product: 'Polo Lacoste Classic', type: 'Entrada', qty: 15, supplier: 'Lacoste Brasil', user: 'Eduardo' },
      ],
    };
  }

  private async makeUser(id: number, name: string, email: string, role: StockUser['role'], password: string): Promise<StockUser> {
    return { id, name, email, role, passwordHash: await bcrypt.hash(password, 10) };
  }

  save() {
    const temp = `${this.file}.tmp`;
    fs.writeFileSync(temp, JSON.stringify(this.state, null, 2));
    fs.renameSync(temp, this.file);
  }

  nextId(kind: keyof DatabaseState['nextId']) { return this.state.nextId[kind]++; }

  async reset() {
    const users = this.state.users;
    this.state = await this.seed();
    this.state.users = users;
    this.save();
    return { status: 'dados restaurados' };
  }
}
