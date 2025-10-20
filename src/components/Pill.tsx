import type { ReactNode } from 'react';

export default function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-full 
      border border-slate-300/60 bg-gradient-to-r from-white to-slate-50 text-slate-700 
      shadow-sm hover:shadow-md hover:scale-105 hover:border-slate-400
      transition-all duration-300 mr-2 mb-2">
      {children}
    </span>
  );
}
