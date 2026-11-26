import { FormEvent, useEffect, useState } from 'react';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';
import { api } from '../services/api';
import { Product } from '../types';
import { Layout } from '../components/Layout';
import { Modal } from '../components/Modal';
const empty = { name:'',category:'Vestuário',sku:'',stock:0,min:0,price:0,supplier:'Fornecedor a definir',icon:'👕',daily:2,lead:4 };
export function Products() {
  const [items,setItems]=useState<Product[]>([]); const [query,setQuery]=useState(''); const [modal,setModal]=useState(false); const [editing,setEditing]=useState<Product|null>(null); const [form,setForm]=useState<any>(empty); const [error,setError]=useState('');
  async function load(){setItems(await api<Product[]>(`/products?q=${encodeURIComponent(query)}`));}
  useEffect(()=>{load().catch(e=>setError(e.message));},[query]);
  function open(item?:Product){setEditing(item||null);setForm(item?{...item}:empty);setModal(true);setError('');}
  async function save(e:FormEvent){e.preventDefault();try{await api(`/products${editing?`/${editing.id}`:''}`,{method:editing?'PATCH':'POST',body:JSON.stringify({...form,stock:Number(form.stock),min:Number(form.min),price:Number(form.price),daily:Number(form.daily),lead:Number(form.lead)})});setModal(false);await load();}catch(e){setError(e instanceof Error?e.message:'Erro ao salvar');}}
  async function remove(p:Product){if(!confirm(`Excluir ${p.name}?`))return;try{await api(`/products/${p.id}`,{method:'DELETE'});await load();}catch(e){setError(e instanceof Error?e.message:'Erro ao excluir');}}
  const field=(label:string,key:string,type='text')=><label>{label}<input type={type} value={form[key]??''} onChange={e=>setForm({...form,[key]:e.target.value})} required={key==='name'}/></label>;
  return <Layout title="Produtos" subtitle="Gerencie o catálogo e acompanhe os níveis de estoque.">
    {error&&<div className="error-box">{error}</div>}<section className="panel"><div className="toolbar"><div className="search-box"><Search size={17}/><input placeholder="Buscar por nome, SKU ou categoria..." value={query} onChange={e=>setQuery(e.target.value)}/></div><button className="button primary" onClick={()=>open()}><Plus size={17}/> Novo produto</button></div>
    <div className="table-wrap"><table><thead><tr><th>Produto</th><th>SKU</th><th>Categoria</th><th>Fornecedor</th><th>Estoque</th><th>Preço</th><th>Ações</th></tr></thead><tbody>{items.map(p=><tr key={p.id}><td><span className="product-name"><span className="product-emoji">{p.icon}</span>{p.name}</span></td><td>{p.sku}</td><td>{p.category}</td><td>{p.supplier}</td><td><span className={p.stock<=p.min?'stock-badge low':'stock-badge'}>{p.stock} un.</span></td><td>{p.price.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</td><td><div className="actions"><button className="icon-button" title="Editar" onClick={()=>open(p)}><Pencil size={16}/></button><button className="icon-button danger" title="Excluir" onClick={()=>remove(p)}><Trash2 size={16}/></button></div></td></tr>)}</tbody></table>{items.length===0&&<div className="empty">Nenhum produto encontrado.</div>}</div></section>
    {modal&&<Modal title={editing?'Editar produto':'Novo produto'} onClose={()=>setModal(false)} onSubmit={save}><div className="form-grid">{field('Nome','name')}{field('SKU','sku')}{field('Categoria','category')}{field('Fornecedor','supplier')}{field('Ícone','icon')}{field('Estoque atual','stock','number')}{field('Estoque mínimo','min','number')}{field('Preço (R$)','price','number')}{field('Venda diária média','daily','number')}{field('Prazo de reposição (dias)','lead','number')}</div></Modal>}
  </Layout>;
}
