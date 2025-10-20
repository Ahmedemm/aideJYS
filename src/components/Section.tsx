import type { ComponentType, ReactNode } from 'react';

export default function Section({
  id,
  title,
  icon: Icon,
  children,
}: {
  id?: string;
  title?: string;
  icon?: ComponentType<{ className?: string }>;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="relative overflow-hidden rounded-3xl bg-white p-6 sm:p-8 shadow-sm border border-slate-200"
    >
      <div className="relative">
        {title && (
          <div className="flex items-center gap-3 mb-4">
            {Icon && <Icon className="w-6 h-6 text-slate-700" />}
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">{title}</h2>
          </div>
        )}
        <div className="leading-relaxed text-slate-700">{children}</div>
      </div>
    </section>
  );
}
