import Section from '../components/Section';
import Card from '../components/Card';
import { computePriorities, type Answers as AlgoAnswers } from '../logic/priorities';
import { questions, type QuestionID } from '../data/questions';
import { resourceCategories } from '../data/resources';
import { useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { track } from '../utils/analytics';

const STORAGE_KEY = 'diagnostic-answers-v1';

type StoredAnswers = Record<QuestionID, boolean | null>;

function getAnswers(): AlgoAnswers | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredAnswers;
    // Ensure all keys exist
    const out: any = {};
    for (const q of questions) out[q.id] = Boolean(parsed[q.id]);
    return out as AlgoAnswers;
  } catch {
    return null;
  }
}

export default function Resultats() {
  const navigate = useNavigate();
  const answers = useMemo(() => getAnswers(), []);
  const priorities = useMemo(() => (answers ? computePriorities(answers) : []), [answers]);

  useEffect(() => {
    track('view_priorities');
  }, []);

  useEffect(() => {
    if (!answers) navigate('/diagnostic');
  }, [answers, navigate]);

  function reset() {
    localStorage.removeItem(STORAGE_KEY);
    navigate('/diagnostic');
  }

  return (
    <Section title="Tes 3 priorités maintenant">
      <div className="max-w-4xl mx-auto space-y-6">
        {priorities.map((p) => {
          const cat = p.category ? resourceCategories.find((c) => c.key === p.category) : undefined;
          return (
            <Card key={p.id}>
              <h3 className="text-xl font-semibold">{p.title}</h3>
              {p.why && (
                <p className="text-sm text-slate-600 mt-1">
                  <span className="font-medium">Pourquoi ? </span>
                  {p.why}
                </p>
              )}
              <ol className="mt-3 list-decimal list-inside space-y-1 text-slate-700">
                {p.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>

              {cat && (
                <div className="mt-4">
                  <h4 className="text-sm font-semibold text-slate-600 mb-2">Raccourcis utiles</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {cat.items.slice(0, 3).map((it) => (
                      <a
                        key={it.name}
                        href={it.url}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => track('open_resource', { name: it.name })}
                        className="block rounded-lg border border-slate-200 hover:border-slate-300 p-3"
                      >
                        <div className="font-medium">{it.name}</div>
                        <div className="text-sm text-slate-600">{it.description}</div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          );
        })}

        <Card>
          <h3 className="text-xl font-semibold mb-3">Plan d’action en 7 jours</h3>
          <ol className="list-decimal list-inside space-y-1 text-slate-700">
            <li>Jour 1: crée/optimise Google Business Profile + 1 Carrd</li>
            <li>Jour 2: palette + polices + 3 templates Canva</li>
            <li>Jour 3: liste 10 idées de posts liés aux questions clients</li>
            <li>Jour 4: tourne 3 Reels/Shorts simples (CapCut)</li>
            <li>Jour 5: publie 2 contenus + demande 3 avis</li>
            <li>Jour 6: mets un formulaire Tally et un Linktree en bio</li>
            <li>Jour 7: lance une mini pub locale 10€ et mesure</li>
          </ol>
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <button
              className="min-h-[44px] px-4 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100"
              onClick={reset}
            >
              Refaire le diagnostic
            </button>
            <Link
              to="/ressources"
              className="min-h-[44px] px-4 inline-flex items-center justify-center rounded-lg bg-slate-900 text-white hover:bg-slate-800 font-semibold"
            >
              Voir les ressources
            </Link>
          </div>
        </Card>
      </div>
    </Section>
  );
}
