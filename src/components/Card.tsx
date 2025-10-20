import type { ReactNode } from 'react';

export default function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`group bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-6 
      hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 hover:border-slate-300/80
      transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
}
