import { ConflictException, Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
@Injectable()
export class SuppliersService {
  constructor(private db: DatabaseService) {}
  findAll() { return this.db.state.suppliers.map(s => ({ ...s, products: this.db.state.products.filter(p => p.supplier === s.name).length })); }
  findOne(id: number) { const s = this.db.state.suppliers.find(x => x.id === id); if (!s) throw new NotFoundException('Fornecedor não encontrado'); return s; }
  create(body: any) {
    if (!String(body.name || '').trim()) throw new BadRequestException('Campo "name" é obrigatório');
    if (this.db.state.suppliers.some(s => s.name.toLowerCase() === body.name.trim().toLowerCase())) throw new ConflictException('Fornecedor já cadastrado');
    const s = { id: this.db.nextId('suppliers'), name: body.name.trim(), email: String(body.email || '') };
    this.db.state.suppliers.push(s); this.db.save(); return s;
  }
  update(id: number, body: any) {
    const s = this.findOne(id); const oldName = s.name;
    if (body.name !== undefined) { if (!String(body.name).trim()) throw new BadRequestException('Nome não pode ser vazio'); s.name = body.name.trim(); }
    if (body.email !== undefined) s.email = String(body.email);
    if (s.name !== oldName) this.db.state.products.forEach(p => { if (p.supplier === oldName) p.supplier = s.name; });
    this.db.save(); return s;
  }
  remove(id: number) {
    const s = this.findOne(id);
    if (this.db.state.products.some(p => p.supplier === s.name)) throw new ConflictException('Fornecedor possui produtos associados');
    this.db.state.suppliers = this.db.state.suppliers.filter(x => x.id !== id); this.db.save();
  }
}
