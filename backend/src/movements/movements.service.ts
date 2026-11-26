import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
@Injectable()
export class MovementsService {
  constructor(private db: DatabaseService) {}
  findAll(productId?: number, limit?: number) {
    let list = [...this.db.state.movements].sort((a, b) => b.date.localeCompare(a.date));
    if (productId) list = list.filter(m => m.productId === productId);
    return limit ? list.slice(0, limit) : list;
  }
  create(body: any, user: any) {
    const product = this.db.state.products.find(p => p.id === Number(body.productId));
    if (!product) throw new NotFoundException('Produto não encontrado');
    if (!['Entrada', 'Saída'].includes(body.type)) throw new BadRequestException('Tipo deve ser Entrada ou Saída');
    const qty = Number(body.qty);
    if (!Number.isInteger(qty) || qty < 1) throw new BadRequestException('Quantidade deve ser um inteiro maior que zero');
    if (body.type === 'Saída' && qty > product.stock) throw new ConflictException(`Estoque insuficiente (${product.stock} un. disponíveis)`);
    product.stock += body.type === 'Entrada' ? qty : -qty;
    const movement = {
      id: this.db.nextId('movements'), date: new Date().toISOString(), productId: product.id,
      product: product.name, type: body.type, qty,
      supplier: body.type === 'Entrada' ? (body.supplier || product.supplier) : '—',
      user: user.name,
    };
    this.db.state.movements.unshift(movement); this.db.save();
    return { movement, product };
  }
}
