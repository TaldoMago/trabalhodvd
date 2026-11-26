import { NavLink } from 'react-router-dom';
import { Activity, Boxes, LayoutDashboard, Truck, ArrowLeftRight, PackageSearch } from 'lucide-react';
export function Sidebar() {
 const links = [{to:'/',label:'Visão geral',icon:LayoutDashboard},{to:'/products',label:'Produtos',icon:Boxes},{to:'/suppliers',label:'Fornecedores',icon:Truck},{to:'/movements',label:'Movimentações',icon:ArrowLeftRight},{to:'/forecast',label:'Previsão de estoque',icon:Activity}];
 return <aside className="sidebar"><div className="brand"><span className="brand-mark"><PackageSearch size={21}/></span><span>Stock<span>Pro</span></span></div><div className="nav-caption">MENU PRINCIPAL</div><nav>{links.map(({to,label,icon:Icon})=><NavLink key={to} to={to} end={to==='/'}><Icon size={18}/>{label}</NavLink>)}</nav><div className="sidebar-bottom"><div className="user-mini"><div className="avatar">S</div><div><b>StockPro</b><small>Controle de estoque</small></div></div></div></aside>;
}
