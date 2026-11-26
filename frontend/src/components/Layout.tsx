import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
export function Layout({ children, title, subtitle }: { children: ReactNode; title: string; subtitle?: string }) {
  return <div className="app-shell"><Sidebar/><main className="main"><header className="page-header"><div><p className="eyebrow">STOCKPRO / CONTROLE DE ESTOQUE</p><h1>{title}</h1>{subtitle && <p className="subtitle">{subtitle}</p>}</div><div className="header-status"><span className="status-dot"/> Sistema operacional</div></header>{children}</main></div>;
}
