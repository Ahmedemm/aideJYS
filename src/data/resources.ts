import { Palette, Video, MapPin, Megaphone, Lightbulb, Globe, Mail, Sparkles, BookOpen, BarChart, GraduationCap } from 'lucide-react';
import type { ComponentType } from 'react';
import type { Category } from '../logic/priorities';

export interface ResourceItem {
  name: string;
  url: string;
  description: string;
  tip: string;
}

export interface ResourceCategory {
  key: string;
  title: string;
  icon: ComponentType<{ className?: string }>;
  items: ResourceItem[];
}

export const resourceCategories: ResourceCategory[] = [
  {
    key: 'identite',
    title: 'Identité visuelle',
    icon: Palette,
    items: [
      {
        name: 'Canva',
        url: 'https://www.canva.com',
        description:
          'Crée des logos, flyers, carrousels, stories en quelques minutes. Modèles prêts à l’emploi.',
        tip: "Pars de modèles, puis adapte couleurs/typo à tes valeurs.",
      },
      {
        name: 'Coolors',
        url: 'https://coolors.co',
        description: 'Générateur de palettes de couleurs harmonieuses.',
        tip: 'Garde 2 couleurs principales + 1 accent pour la cohérence.',
      },
      {
        name: 'Fontpair',
        url: 'https://www.fontpair.co',
        description: 'Idées d’associations de polices professionnelles.',
        tip: 'Une police titre + une police texte suffisent au début.',
      },
      {
        name: 'Unsplash',
        url: 'https://unsplash.com',
        description: 'Banque d’images libres et qualitatives.',
        tip: 'Cherche par mots-clés liés à ta cible.',
      },
      {
        name: 'Pexels',
        url: 'https://www.pexels.com',
        description: 'Photos et vidéos libres de droits.',
        tip: 'Préférer un style cohérent sur tout le feed.',
      },
      {
        name: 'TinyPNG',
        url: 'https://tinypng.com',
        description: 'Compression d’images pour charger plus vite.',
        tip: 'Compresse avant d’uploader sur ton site.',
      },
    ],
  },
  {
    key: 'reseaux',
    title: 'Réseaux sociaux & contenu',
    icon: Video,
    items: [
      {
        name: 'CapCut',
        url: 'https://www.capcut.com',
        description: 'Montage vidéo simple, formats TikTok/Reels/Shorts.',
        tip: 'Utilise des templates pour gagner du temps.',
      },
      {
        name: 'Notion',
        url: 'https://www.notion.so',
        description: 'Planifie un calendrier éditorial et garde tes idées.',
        tip: 'Crée une base “Idées de posts” triée par thèmes.',
      },
      {
        name: 'Linktree',
        url: 'https://linktr.ee',
        description: 'Un lien unique pour regrouper site, réseaux, prise de RDV.',
        tip: 'Place-le dans ta bio pour ne pas perdre de trafic.',
      },
    ],
  },
  {
    key: 'local',
    title: 'Présence locale & web',
    icon: MapPin,
    items: [
      {
        name: 'Google Business Profile',
        url: 'https://www.google.com/business/',
        description: 'Apparais sur Google Maps, récolte des avis, gère tes infos clés.',
        tip: 'Demande 5 avis de clients dès le début : énorme impact local.',
      },
      {
        name: 'Carrd',
        url: 'https://carrd.co',
        description: 'Mini-site vitrine en 1 page, rapide et économique.',
        tip: 'Parfait au démarrage si tu n’as pas encore de site complet.',
      },
      {
        name: 'Tally Forms',
        url: 'https://tally.so',
        description: 'Formulaires gratuits pour collecte d’emails ou demandes.',
        tip: 'Ajoute un formulaire “Être recontacté” simple.',
      },
    ],
  },
  {
    key: 'marketing',
    title: 'Marketing digital & pubs',
    icon: Megaphone,
    items: [
      {
        name: 'Google Ateliers Numériques',
        url: 'https://learndigital.withgoogle.com/ateliersnumeriques',
        description: 'Formations gratuites et certifiantes au marketing digital.',
        tip: 'Suis le module bases du marketing si tu débutes.',
      },
      {
        name: 'HubSpot Academy',
        url: 'https://academy.hubspot.com',
        description: 'Cours gratuits sur contenu, SEO, email, CRM.',
        tip: 'Utile pour structurer un tunnel simple de conversion.',
      },
      {
        name: 'Meta Ads (Facebook/Instagram)',
        url: 'https://www.facebook.com/business/ads',
        description: 'Publicité ciblée locale avec 5–20€ pour tester.',
        tip: 'Commence par 1 audience locale + 1 créa, mesure et ajuste.',
      },
    ],
  },
  // Extensions
  {
    key: 'copywriting',
    title: 'Copywriting & storytelling',
    icon: Lightbulb,
    items: [
      {
        name: 'Formule AIDA',
        url: 'https://fr.wikipedia.org/wiki/AIDA_(marketing)',
        description: '“Attention, Intérêt, Désir, Action.”',
        tip: '1 phrase par étape dans tes posts.',
      },
      {
        name: 'PAS (Problème-Agitation-Solution)',
        url: 'https://copywritingexamples.com/pas-formula/',
        description: 'Part de la douleur client et propose une solution simple.',
        tip: 'Toujours un exemple concret.',
      },
      {
        name: 'Headline Analyzer',
        url: 'https://www.aminstitute.com/headline/',
        description: "Tester l’impact d’un titre.",
        tip: 'Teste 3 variations mini.',
      },
    ],
  },
  {
    key: 'seo-site',
    title: 'SEO & site',
    icon: Globe,
    items: [
      {
        name: 'Google Trends',
        url: 'https://trends.google.com',
        description: 'Repérer les sujets qui montent.',
        tip: 'Filtre par pays/région.',
      },
      {
        name: 'PageSpeed Insights',
        url: 'https://pagespeed.web.dev/',
        description: 'Perf mobile + SEO technique.',
        tip: 'Vise > 90 mobile.',
      },
      {
        name: 'Schema.org LocalBusiness',
        url: 'https://schema.org/LocalBusiness',
        description: 'Données structurées business local.',
        tip: 'Ajoute JSON-LD sur la landing.',
      },
    ],
  },
  {
    key: 'email-crm',
    title: 'Email & CRM',
    icon: Mail,
    items: [
      {
        name: 'Brevo (Sendinblue)',
        url: 'https://www.brevo.com/fr/',
        description: 'Emailing en français.',
        tip: 'Welcome email + 1 offre d’appel.',
      },
      {
        name: 'Mailchimp',
        url: 'https://mailchimp.com',
        description: 'Automations basiques.',
        tip: 'Rappels doux, jamais spam.',
      },
      {
        name: 'Airtable',
        url: 'https://airtable.com',
        description: 'Mini CRM no-code.',
        tip: 'Colonnes: statut, prochaine action, source.',
      },
    ],
  },
  {
    key: 'visuels-libres',
    title: 'Visuels & médias libres',
    icon: Sparkles,
    items: [
      {
        name: 'Unsplash',
        url: 'https://unsplash.com',
        description: 'Photos libres.',
        tip: 'Compresse avec TinyPNG.',
      },
      {
        name: 'Pexels',
        url: 'https://www.pexels.com',
        description: 'Photos/Vidéos libres.',
        tip: 'Style cohérent.',
      },
      {
        name: 'TinyPNG',
        url: 'https://tinypng.com',
        description: 'Compression PNG/JPG.',
        tip: 'Image héros < 150 Ko.',
      },
    ],
  },
  {
    key: 'legal-rgpd',
    title: 'Légal & RGPD (UE)',
    icon: BookOpen,
    items: [
      {
        name: 'CNIL – RGPD',
        url: 'https://www.cnil.fr/fr/rgpd-de-quoi-parle-t-on',
        description: 'Bases RGPD.',
        tip: 'Consentement clair pour emails.',
      },
      {
        name: 'Cookies & traceurs',
        url: 'https://www.cnil.fr/fr/cookies-et-autres-traceurs',
        description: 'Obligations UE.',
        tip: 'Plausible = sans cookies par défaut.',
      },
      {
        name: 'Mentions légales (générateur)',
        url: 'https://www.subdelirium.com/generateur-de-mentions-legales/',
        description: 'Modèle gratuit.',
        tip: 'Ajoute Politique de confidentialité.',
      },
    ],
  },
  {
    key: 'analytics',
    title: 'Analytics & mesure',
    icon: BarChart,
    items: [
      {
        name: 'Plausible',
        url: 'https://plausible.io/',
        description: 'Analytics privacy-friendly.',
        tip: 'Track events: diagnostic, résultats, ressources.',
      },
      {
        name: 'UTM Builder',
        url: 'https://ga-dev-tools.web.app/ga4/campaign-url-builder/',
        description: 'Balise tes liens.',
        tip: 'source=instagram medium=bio campaign=offre',
      },
      {
        name: 'Hotjar (Free)',
        url: 'https://www.hotjar.com/',
        description: 'Heatmaps/feedback.',
        tip: 'Active après consentement.',
      },
    ],
  },
  {
    key: 'guides-templates',
    title: 'Guides & templates',
    icon: GraduationCap,
    items: [
      {
        name: 'Checklist Landing Page',
        url: '#',
        description: 'Hero clair, bénéfices, preuves, CTA, FAQ.',
        tip: '1 CTA au-dessus de la ligne de flottaison.',
      },
      {
        name: 'Calendrier 30 jours de contenu',
        url: '#',
        description: 'S1 éduquer, S2 preuve, S3 coulisses, S4 offre.',
        tip: 'Batch 1h = 4 posts/sem.',
      },
      {
        name: 'Script DM à froid (FR)',
        url: '#',
        description: 'Message court, valeur, question fermée.',
        tip: 'Personnalise la 1ère ligne.',
      },
    ],
  },
];
