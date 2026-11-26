export type Product = { id: number; name: string; category: string; sku: string; stock: number; min: number; price: number; supplier: string; icon: string; daily: number; lead: number };
export type Supplier = { id: number; name: string; email: string; products?: number };
export type Movement = { id: number; date: string; productId: number; product: string; type: 'Entrada' | 'Saída'; qty: number; supplier: string; user: string };
export type Summary = { totalProducts: number; totalUnits: number; totalValue: number; lowStock: number; byCategory: { category: string; products: number; units: number; value: number }[] };
