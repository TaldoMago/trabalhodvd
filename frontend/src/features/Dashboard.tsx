import { useEffect, useState } from 'react';
import { AlertTriangle, Boxes, DollarSign, PackageCheck, ArrowUpRight } from 'lucide-react';
import { api } from '../services/api';
import { Layout } from '../components/Layout';
import { StatCard } from '../components/StatCard';
import { Product, Movement, Summary } from '../types';
export function Dashboard() {
  const [summary,setSummary]=useState<Summary|null>(null); const [alerts,setAlerts]=useState<Product[]>([]); const [movements,setMovements]=useState<Movement[]>([]); const [error,setError]=useState('');
  useEffect(()=>{ Promise.all([api<Summary>('/reports/summary'),api<Product[]>('/alerts'),api<Movement[]>('/movements?limit=5')]).then(([s,a,m])=>{setSummary(s);setAlerts(a);setMovements(m)}).catch(e=>setError(e.message)); },[]);
  const money=(v:number)=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  return <Layout title="Visão geral" subtitle="Acompanhe os indicadores e a saúde do seu estoque.">
    {error&&<div className="error-box">{error}</div>}
    <section className="stats-grid">
      <StatCard label="Produtos cadastrados" value={summary?.totalProducts ?? '—'} helper="Itens no catálogo" icon={<Boxes/>}/>
      <StatCard label="Unidades em estoque" value={summary?.totalUnits?.toLocaleString('pt-BR') ?? '—'} helper="Saldo atual" icon={<PackageCheck/>}/>
      <StatCard label="Valor em estoque" value={summary?money(summary.totalValue):'—'} helper="Custo total estimado" icon={<DollarSign/>}/>
      <StatCard label="Estoque baixo" value={summary?.lowStock ?? '—'} helper="Produtos no limite mínimo" icon={<AlertTriangle/>}/>
    </section>
    <section className="content-grid"><article className="panel"><div className="panel-heading"><div><h2>Alertas de estoque</h2><p>Produtos que precisam de atenção</p></div><span className="count-pill">{alerts.length} alertas</span></div>
      {alerts.length===0?<div className="empty">Nenhum alerta no momento.</div>:<div className="table-wrap"><table><thead><tr><th>Produto</th><th>SKU</th><th>Estoque</th><th>Mínimo</th></tr></thead><tbody>{alerts.map(p=><tr key={p.id}><td><span className="product-name"><span className="product-emoji">{p.icon}</span>{p.name}</span></td><td>{p.sku}</td><td><b className="danger-text">{p.stock}</b></td><td>{p.min}</td></tr>)}</tbody></table></div>}
    </article><article className="panel"><div className="panel-heading"><div><h2>Movimentações recentes</h2><p>Últimas operações registradas</p></div><ArrowUpRight size={18}/></div>
      {movements.length===0?<div className="empty">Nenhuma movimentação.</div>:<div className="activity-list">{movements.map(m=><div className="activity-item" key={m.id}><span className={m.type==='Entrada'?'movement-icon in':'movement-icon out'}>{m.type==='Entrada'?'+':'−'}</span><div className="activity-info"><b>{m.product}</b><small>{new Date(m.date).toLocaleString('pt-BR')} · {m.user}</small></div><strong className={m.type==='Entrada'?'success-text':'danger-text'}>{m.type==='Entrada'?'+':'−'}{m.qty}</strong></div>)}</div>}
    </article></section>
    <section className="panel"><div className="panel-heading"><div><h2>Estoque por categoria</h2><p>Distribuição dos produtos cadastrados</p></div></div><div className="category-grid">{summary?.byCategory.map(c=><div className="category-card" key={c.category}><span>{c.category}</span><strong>{c.products} produtos</strong><small>{c.units} unidades · {money(c.value)}</small></div>)}</div></section>
  </Layout>;
}
