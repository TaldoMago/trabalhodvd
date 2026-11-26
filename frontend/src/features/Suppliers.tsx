import { FormEvent, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Truck } from 'lucide-react';
import { api } from '../services/api';
import { Supplier } from '../types';
import { Layout } from '../components/Layout';
import { Modal } from '../components/Modal';
export function Suppliers(){const [items,setItems]=useState<Supplier[]>([]);const [modal,setModal]=useState(false);const [edit,setEdit]=useState<Supplier|null>(null);const [form,setForm]=useState({name:'',email:''});const [error,setError]=useState('');
 async function load(){setItems(await api<Supplier[]>('/suppliers'));}useEffect(()=>{load().catch(e=>setError(e.message));},[]);
 function open(s?:Supplier){setEdit(s||null);setForm(s?{name:s.name,email:s.email}:{name:'',email:''});setModal(true);}
 async function save(e:FormEvent){e.preventDefault();try{await api(`/suppliers${edit?`/${edit.id}`:''}`,{method:edit?'PUT':'POST',body:JSON.stringify(form)});setModal(false);load();}catch(e){setError(e instanceof Error?e.message:'Erro');}}
 async function remove(s:Supplier){if(!confirm(`Excluir fornecedor ${s.name}?`))return;try{await api(`/suppliers/${s.id}`,{method:'DELETE'});load();}catch(e){setError(e instanceof Error?e.message:'Erro');}}
 return <Layout title="Fornecedores" subtitle="Mantenha os contatos e vínculos de fornecimento organizados.">{error&&<div className="error-box">{error}</div>}<section className="panel"><div className="toolbar"><div><h2>Todos os fornecedores</h2><p className="muted">{items.length} cadastrados</p></div><button className="button primary" onClick={()=>open()}><Plus size={17}/> Novo fornecedor</button></div><div className="supplier-grid">{items.map(s=><article className="supplier-card" key={s.id}><div className="supplier-icon"><Truck/></div><div className="supplier-body"><b>{s.name}</b><small>{s.email||'Sem e-mail cadastrado'}</small><span>{s.products??0} produtos vinculados</span></div><div className="actions"><button className="icon-button" onClick={()=>open(s)}><Pencil size={16}/></button><button className="icon-button danger" onClick={()=>remove(s)}><Trash2 size={16}/></button></div></article>)}</div></section>{modal&&<Modal title={edit?'Editar fornecedor':'Novo fornecedor'} onClose={()=>setModal(false)} onSubmit={save}><label>Nome<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></label><label>E-mail<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label></Modal>}</Layout>;
}
