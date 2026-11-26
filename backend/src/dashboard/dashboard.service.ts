import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
@Injectable()
export class DashboardService {
  constructor(private db: DatabaseService) {}
  alerts() { return this.db.state.products.filter(p => p.stock <= p.min); }
  forecast() {
    return this.db.state.products.filter(p => p.daily > 0).map(p => ({
      id: p.id, name: p.name, sku: p.sku, stock: p.stock, daily: p.daily, lead: p.lead,
      days: Math.floor(p.stock / p.daily), recommend: Math.max(0, Math.ceil(p.daily * (p.lead + 3) - p.stock)),
    })).sort((a, b) => a.days - b.days);
  }
  summary() {
    const products = this.db.state.products;
    const byCategory = Object.values(products.reduce((acc: any, p) => {
      const c = acc[p.category] ||= { category: p.category, products: 0, units: 0, value: 0 };
      c.products++; c.units += p.stock; c.value = Number((c.value + p.stock * p.price).toFixed(2)); return acc;
    }, {}));
    return {
      totalProducts: products.length,
      totalUnits: products.reduce((sum, p) => sum + p.stock, 0),
      totalValue: Number(products.reduce((sum, p) => sum + p.stock * p.price, 0).toFixed(2)),
      lowStock: products.filter(p => p.stock <= p.min).length, byCategory,
    };
  }
}
