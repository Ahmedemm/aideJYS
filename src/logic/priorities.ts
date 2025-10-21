import type { QuestionID } from '../data/questions';

export type Category = 'identite' | 'marketing' | 'reseaux' | 'local';

export interface Priority {
  id: string;
  title: string;
  why: string;
  steps: string[];
  category?: Category;
}

export type Answers = Record<QuestionID, boolean>;

export function computePriorities(a: Answers): Priority[] {
  const out: Priority[] = [];

  if (!a.identite)
    out.push({
      id: 'clarifie-identite',
      title: 'Clarifie ton identité visuelle',
      why: 'La cohérence visuelle crée la mémorisation.',
      steps: [
        'Choisis 2 couleurs + 1 accent avec Coolors',
        '2 polices complémentaires via Fontpair',
        '1 logo simple + 3 templates Canva',
      ],
      category: 'identite',
    });

  if (!a.cible)
    out.push({
      id: 'definis-cible',
      title: 'Définis précisément ta cible',
      why: '',
      steps: ['Persona', '3 problèmes / 3 bénéfices', '1–2 réseaux clés'],
      category: 'marketing',
    });

  if (!a.reseaux)
    out.push({
      id: 'choisis-reseaux',
      title: 'Choisis 1–2 réseaux et publie régulièrement',
      why: '',
      steps: [
        '1h/sem batch Canva/CapCut',
        'Template récurrent',
        'Linktree en bio',
      ],
      category: 'reseaux',
    });

  if (!a.gmb)
    out.push({
      id: 'presence-locale',
      title: 'Crée ta présence locale ou ta landing page',
      why: '',
      steps: ['Activer Google Business Profile', 'Obtenir 5 avis', 'Carrd 1-page + formulaire'],
      category: 'local',
    });

  if (!a.contenu)
    out.push({
      id: 'plan-contenu',
      title: 'Planifie un mini calendrier éditorial',
      why: '',
      steps: ['10 idées', '2 RDV contenus / semaine', 'Batch 3–5 contenus'],
      category: 'reseaux',
    });

  if (!a.preuves)
    out.push({
      id: 'collecte-preuves',
      title: 'Collecte des preuves sociales',
      why: '',
      steps: ['Demander avis', 'Carrousel avant/après', '3 témoignages en page'],
      category: 'local',
    });

  if (!a.ads)
    out.push({
      id: 'teste-ads',
      title: 'Teste une mini pub locale (5–20€)',
      why: '',
      steps: ['1 offre claire', 'Ciblage 5–10 km', '1 visuel + 1 bénéfice + CTA'],
      category: 'marketing',
    });

  if (!a.collecte)
    out.push({
      id: 'collecte-contacts',
      title: 'Commence à collecter des contacts',
      why: '',
      steps: [
        'Tally “Être recontacté”',
        'Lien partout',
        'Petit bonus PDF',
      ],
      category: 'local',
    });

  if (out.length === 0) {
    return [
      {
        id: 'accelerer',
        title: 'Tu es prêt(e) pour accélérer 🚀',
        why: '',
        steps: ['Systématiser', 'A/B messages/offres', 'Mesurer (CTR, coût/contact)'],
      },
    ];
  }

  return out.slice(0, 3);
}
