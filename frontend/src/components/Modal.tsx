import { ReactNode, FormEvent } from 'react';
import { X } from 'lucide-react';
export function Modal({ title, onClose, onSubmit, children, submitLabel = 'Salvar' }: { title: string; onClose: () => void; onSubmit: (e: FormEvent) => void; children: ReactNode; submitLabel?: string }) {
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><form className="modal" onSubmit={onSubmit}>
    <header><h2>{title}</h2><button type="button" className="icon-button" onClick={onClose}><X size={18}/></button></header>
    <div className="modal-content">{children}</div><footer><button type="button" className="button secondary" onClick={onClose}>Cancelar</button><button className="button primary">{submitLabel}</button></footer>
  </form></div>;
}
