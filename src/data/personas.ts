export interface Persona {
  id: string;
  title: string;
  bullets: string[];
  objectif: string;
}

export const personas: Persona[] = [
  {
    id: 'coiffeuse',
    title: 'Exemple #1 — Coiffeuse à domicile 💇‍♀️',
    bullets: [
      'Google Business Profile + 5 avis clients (impact local immédiat)',
      'Instagram: avant/après + Reels “astuce coiffure” 2×/semaine',
      'Offre d’appel: -15% première coupe via formulaire Tally',
    ],
    objectif: 'Objectif 1er mois: 10 RDV via Google + 5 via Instagram. Coût pub: ~15€.',
  },
  {
    id: 'coach',
    title: 'Exemple #2 — Coach sportif 🏋️‍♂️',
    bullets: [
      'Reels “exos débutants sans matériel” + témoignages clients',
      'Carrd 1-page avec prise de RDV + formulaire santé',
      'Pub locale 10€ sur 5 km: “Bilan gratuit 20 min”',
    ],
    objectif: 'Objectif 1er mois: 12 leads qualifiés dont 6 conversions.',
  },
  {
    id: 'dev',
    title: 'Exemple #3 — Développeur freelance 💻',
    bullets: [
      'LinkedIn 2 posts/sem: mini-études de cas + tips dev',
      'Portfolio simple (Carrd) + 3 témoignages clients',
      'Cold DM ciblé (10/semaine) avec proposition de valeur claire',
    ],
    objectif: 'Objectif 1er mois: 3 appels découverte planifiés.',
  },
];

export const cadreReutilisable: string[] = [
  '1 offre d’appel claire (bénéfice + limite de temps)',
  '1 canal principal + 1 secondaire (là où la cible est vraiment)',
  '2 formats récurrents (ex: avant/après, astuces, coulisses)',
  '1 preuve sociale / semaine (avis, témoignage, étude de cas)',
  '1 mini-test pub / mois (5–20€) avec un seul objectif',
];
