import { ReactNode } from 'react';
export function StatCard({ label, value, helper, icon }: { label: string; value: string | number; helper?: string; icon: ReactNode }) {
  return <article className="stat-card"><div className="stat-top"><span>{label}</span><span className="stat-icon">{icon}</span></div><strong>{value}</strong>{helper && <small>{helper}</small>}</article>;
}
