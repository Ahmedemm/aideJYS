import { useMemo, useState, useEffect } from 'react';
import Section from '../components/Section';
import Card from '../components/Card';
import { questions, type QuestionID } from '../data/questions';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { track } from '../utils/analytics';
import { useNavigate } from 'react-router-dom';

const STORAGE_KEY = 'diagnostic-answers-v1';

type Answers = Record<QuestionID, boolean | null>;

const initialAnswers: Answers = {
  identite: null,
  cible: null,
  reseaux: null,
  gmb: null,
  contenu: null,
  preuves: null,
  ads: null,
  collecte: null,
};

export default function Diagnostic() {
  const navigate = useNavigate();
  const [answers, setAnswers] = useLocalStorage<Answers>(STORAGE_KEY, initialAnswers);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    track('diagnostic_start');
  }, []);

  const q = questions[index];
  const total = questions.length;
  const currentAnswer = answers[q.id];
  const allAnswered = useMemo(() => Object.values(answers).every((v) => v !== null), [answers]);

  function setAnswer(val: boolean) {
    setAnswers({ ...answers, [q.id]: val });
  }

  function next() {
    setIndex((i) => Math.min(i + 1, total - 1));
  }

  function prev() {
    setIndex((i) => Math.max(i - 1, 0));
  }

  function finish() {
    if (!allAnswered) return;
    track('diagnostic_complete');
    navigate('/resultats');
  }

  return (
    <Section title="Diagnostic">
      <div className="max-w-xl mx-auto">
        <p className="text-slate-600 mb-4">
          Si tu hésites, réponds « Non ». On préfère sur-prioriser que rater un maillon.
        </p>
        <Card>
          <div className="flex items-center justify-between text-sm text-slate-500 mb-3">
            <span>Question {index + 1}/{total}</span>
          </div>
          <h3 className="text-lg font-semibold mb-4">{q.label}</h3>
          <div className="flex gap-3 mb-6">
            <button
              type="button"
              className={`min-h-[44px] px-4 py-2 rounded-lg border font-medium focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-white ${
                currentAnswer === true
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
              aria-pressed={currentAnswer === true}
              onClick={() => setAnswer(true)}
            >
              Oui
            </button>
            <button
              type="button"
              className={`min-h-[44px] px-4 py-2 rounded-lg border font-medium focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-white ${
                currentAnswer === false
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
              aria-pressed={currentAnswer === false}
              onClick={() => setAnswer(false)}
            >
              Non
            </button>
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100"
              onClick={prev}
              disabled={index === 0}
            >
              Précédent
            </button>
            {index < total - 1 ? (
              <button
                type="button"
                className="min-h-[44px] px-4 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800 font-semibold"
                onClick={next}
              >
                Suivant
              </button>
            ) : (
              <button
                type="button"
                className={`px-4 py-2 rounded-lg font-semibold ${
                  allAnswered ? 'bg-slate-900 text-white hover:bg-slate-800 min-h-[44px]' : 'bg-slate-100 text-slate-400 cursor-not-allowed min-h-[44px]'
                }`}
                disabled={!allAnswered}
                onClick={finish}
              >
                Voir mes priorités
              </button>
            )}
          </div>
        </Card>
      </div>
    </Section>
  );
}
