import Section from '../components/Section';
import Card from '../components/Card';
import { resourceCategories } from '../data/resources';
import { track } from '../utils/analytics';

export default function Ressources() {
  const many = resourceCategories.length >= 9;
  return (
    <Section title="Ressources">
      <div className="max-w-6xl mx-auto space-y-8">
        {resourceCategories.map((cat) => {
          const Icon = cat.icon as any;
          return (
            <div key={cat.key}>
              <div className="flex items-center gap-2 mb-3">
                {Icon && <Icon className="w-5 h-5 text-slate-700" aria-hidden />}
                <h3 className="text-xl font-semibold">{cat.title}</h3>
              </div>
              <div className={`grid grid-cols-1 ${many ? 'md:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-3'} gap-4`}>
                {cat.items.map((it) => (
                  <a
                    key={it.name}
                    href={it.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => track('open_resource', { name: it.name })}
                    className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 rounded-xl"
                  >
                    <Card>
                      <div className="font-medium mb-1">{it.name}</div>
                      <div className="text-sm text-slate-600">{it.description}</div>
                      <div className="text-xs text-slate-500 mt-2">Astuce: {it.tip}</div>
                    </Card>
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
