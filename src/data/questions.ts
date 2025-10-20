export type QuestionID =
  | 'identite'
  | 'cible'
  | 'reseaux'
  | 'gmb'
  | 'contenu'
  | 'preuves'
  | 'ads'
  | 'collecte';

export interface Question {
  id: QuestionID;
  label: string;
}

export const questions: Question[] = [
  { id: 'identite', label: 'As-tu une identité visuelle simple et cohérente (logo, 2–3 couleurs, 2 polices) ?' },
  { id: 'cible', label: 'As-tu défini ton public cible (qui, où, besoins, budget) ?' },
  { id: 'reseaux', label: 'Es-tu actif(ve) sur 1–2 réseaux pertinents pour ton public ?' },
  { id: 'gmb', label: 'As-tu une présence locale (Google Business Profile) ou une page web ?' },
  { id: 'contenu', label: 'As-tu un plan de contenu (idées + rythme de publication) ?' },
  { id: 'preuves', label: 'As-tu des preuves sociales (avis, témoignages, avant/après) ?' },
  { id: 'ads', label: 'As-tu déjà testé une petite publicité ciblée (5–20€) ?' },
  { id: 'collecte', label: 'Collectes-tu des emails / contacts (formulaire, CRM simple) ?' },
];
