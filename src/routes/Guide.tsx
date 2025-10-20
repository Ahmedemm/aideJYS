import { useState } from 'react';
import { BookOpen, ChevronRight } from 'lucide-react';

interface Section {
  id: string;
  title: string;
  content: JSX.Element;
}

export default function Guide() {
  const [activeSection, setActiveSection] = useState('intro');

  const sections: Section[] = [
    {
      id: 'intro',
      title: 'Introduction ',
      content: (
        <>
          <p>
            Bienvenue sur votre espace d'accompagnement pour donner vie à vos projets 💫 ! Que vous soyez créateur d'IA, masseuse aquatique, réflexologue, numérologue, assistante freelance ou tout autre entrepreneur en herbe, ce guide est là pour vous accompagner pas à pas.
          </p>
          <p>
            Nous savons que se lancer peut sembler intimidant, surtout si le numérique et le marketing ne sont pas votre tasse de thé. Rassurez-vous : ici, pas de jargon, pas de prise de tête, juste des conseils simples  pour vous aider à être visible, compris et finalement choisi par vos clients.
          </p>
          <p>
            Vous avez un talent unique et une passion à partager – nous allons vous aider à la faire rayonner grâce à quelques outils et astuces faciles à apprivoiser. Prenez une grande inspiration, explorez à votre rythme, et découvrez tout votre potentiel : votre aventure indépendante ne fait que commencer !
          </p>
        </>
      ),
    },
    {
      id: 'bases',
      title: 'Les bases de la communication',
      content: (
        <>
          <p>
            La communication, c'est tout simplement l'art de faire savoir ce que vous faites aux bonnes personnes. Pour un indépendant, communiquer sert à développer votre notoriété et à attirer de nouveaux clients.
          </p>
          <p>
            En clair, il s'agit de vous rendre visible, de faire comprendre votre offre, et de donner envie de faire appel à vous. Sans communication, même le meilleur des services peut rester dans l'ombre.
          </p>
          <h3>Pourquoi est-ce si important ?</h3>
          <p>
            Parce que vous avez beau être excellent dans votre métier, si personne ne sait que vous existez ou ne comprend ce que vous proposez, votre agenda restera vide. Une stratégie de communication efficace vous aide à être connu et reconnu, à créer du lien, et au final à développer votre activité de manière durable.
          </p>
        </>
      ),
    },
    {
      id: 'mythes',
      title: 'Mythes VS Réalité',
      content: (
        <>
          <p>Pour démystifier la communication, commençons par tordre le cou à quelques idées reçues :</p>
          
          <div className="space-y-6 mt-6">
            <div className="border-l-4 border-slate-300 pl-4">
              <h4 className="font-semibold text-slate-900">❌ Mythe 1 : "Il faut être présent partout en ligne"</h4>
              <p className="text-slate-700 mt-2">
                <strong>✅ Réalité :</strong> Choisir les bons canaux et s'y tenir est plus efficace. Inutile d'être sur LinkedIn si votre public cible est des ados ! Mieux vaut investir 1 ou 2 plateformes et le faire bien.
              </p>
            </div>

            <div className="border-l-4 border-slate-300 pl-4">
              <h4 className="font-semibold text-slate-900">❌ Mythe 2 : "Je dois avoir un site impeccable avant de communiquer"</h4>
              <p className="text-slate-700 mt-2">
                <strong>✅ Réalité :</strong> Commencez à parler de vous dès que possible. Les gens aiment suivre l'évolution d'un projet. Osez montrer les coulisses, raconter votre histoire. C'est en créant cette connexion humaine que vous bâtirez une communauté engagée.
              </p>
            </div>

            <div className="border-l-4 border-slate-300 pl-4">
              <h4 className="font-semibold text-slate-900">❌ Mythe 3 : "Communiquer va me coûter cher en pub"</h4>
              <p className="text-slate-700 mt-2">
                <strong>✅ Réalité :</strong> Il existe des solutions malines et économiques. Créer un profil Google gratuit ou contacter la presse locale peut apporter une belle visibilité sans dépenser un sou.
              </p>
            </div>

            <div className="border-l-4 border-slate-300 pl-4">
              <h4 className="font-semibold text-slate-900">❌ Mythe 4 : "Mon offre s'adresse à tout le monde"</h4>
              <p className="text-slate-700 mt-2">
                <strong>✅ Réalité :</strong> Mieux vaut définir un client idéal (persona) et adapter votre message. Un message générique touche… personne. Parler directement aux besoins d'un type de client augmente vos chances de convaincre.
              </p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: 'identite',
      title: 'Créer une identité forte',
      content: (
        <>
          <p>
            Pas besoin d'être graphiste pour définir l'identité visuelle de votre activité. Quelques éléments simples peuvent déjà faire toute la différence.
          </p>
          
          <h3>1. Un logo ou un visuel de base</h3>
          <p>
            Ce peut être simplement votre nom écrit avec une jolie police (logotype), ou un petit symbole facile à reconnaître. L'outil <strong>Canva</strong> permet de créer gratuitement un logo à partir de modèles, en quelques clics.
          </p>

          <h3>2. Une palette de couleurs</h3>
          <p>
            Sélectionnez 2 ou 3 couleurs qui représenteront votre univers. Souhaitez-vous dégager de la douceur ? De l'énergie ? Du sérieux ? Des outils gratuits comme <strong>Coolors</strong> aident à générer des palettes harmonieuses automatiquement.
          </p>

          <h3>3. Des polices de caractère</h3>
          <p>
            Limitez-vous à deux typographies : une pour les titres et une pour le texte courant. Elles doivent être lisibles et refléter le ton de votre activité. Le site <strong>FontPair</strong> propose des duos de polices qui vont bien ensemble.
          </p>

          <h3>4. Cohérence et simplicité</h3>
          <p>
            Une identité forte n'est pas une identité compliquée, c'est une identité uniforme. Mieux vaut trois couleurs et une police répétées partout, qu'une multitude de styles différents. Cette homogénéité renforce votre crédibilité.
          </p>
        </>
      ),
    },
    {
      id: 'persona',
      title: 'Comprendre son persona',
      content: (
        <>
          <p>
            Un <strong>persona</strong>, c'est le portrait-robot de votre client idéal : une personne fictive, avec un prénom, un âge, des habitudes et des besoins, qui représente un groupe de vos prospects.
          </p>

          <h3>Pourquoi créer un persona ?</h3>
          <p>
            Parce que vous communiqueriez différemment selon que vous vous adressez à Marine, 28 ans, jeune maman yogi ou à Robert, 52 ans, cadre stressé avec mal de dos. Définir un persona vous aide à personnaliser votre message et à choisir les bons canaux.
          </p>

          <h3>Mini-guide : créer son premier persona 🎯</h3>
          <ul className="space-y-2 mt-4">
            <li><strong>Identité :</strong> Donnez-lui un nom, un âge, un genre.</li>
            <li><strong>Situation :</strong> Métier, situation familiale, lieu de vie.</li>
            <li><strong>Besoins / Problèmes :</strong> Qu'est-ce qui le préoccupe en lien avec votre activité ?</li>
            <li><strong>Habitudes :</strong> Comment cherche-t-il des informations ? Instagram, Google, bouche-à-oreille ?</li>
            <li><strong>Critères de décision :</strong> Qu'est-ce qui le rassurerait pour choisir votre service ? Prix, diplômes, avis, commodité ?</li>
          </ul>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mt-6">
            <p className="text-sm text-slate-700">
              💡 <strong>Astuce :</strong> Plus votre persona sera détaillé, plus il vous guidera dans votre communication. N'hésitez pas à lui inventer une petite histoire !
            </p>
          </div>
        </>
      ),
    },
    {
      id: 'premiers-clients',
      title: 'Trouver ses premiers clients',
      content: (
        <>
          <p>
            C'est le nerf de la guerre 🔑 : comment décrocher vos premiers contrats quand on démarre de zéro ? La bonne nouvelle, c'est qu'il existe de multiples stratégies qui ont fait leurs preuves.
          </p>

          <h3>Pour les activités de bien-être / soins</h3>
          <ul className="space-y-2 mt-4">
            <li><strong>Offre de lancement :</strong> Proposez une séance découverte gratuite ou à prix réduit. C'est un investissement qui attire du monde et permet de récolter des avis.</li>
            <li><strong>Partenariats locaux :</strong> Nouez contact avec des salles de sport, studios de yoga, salons de coiffure. Proposez-leur des flyers ou une offre spéciale.</li>
            <li><strong>Présence en ligne :</strong> Inscrivez-vous sur Google Business/Maps (gratuit !). Créez une page Facebook/Instagram avec photos et témoignages.</li>
            <li><strong>Excellence du service :</strong> Chouchoutez votre premier client ! Un client heureux reviendra et parlera de vous.</li>
          </ul>

          <h3>Pour les services aux entreprises (B2B)</h3>
          <ul className="space-y-2 mt-4">
            <li><strong>Réseau personnel :</strong> Parlez de votre nouvelle activité à votre entourage. Un message LinkedIn peut amener vos premiers clients.</li>
            <li><strong>Portfolio / site vitrine :</strong> Créez un mini-site présentant vos prestations. Cela fait office de vitrine 24h/24.</li>
            <li><strong>Plateformes freelance :</strong> Inscrivez-vous sur Malt, Upwork, Fiverr. Répondre à des petites missions peut vous aider à démarrer.</li>
            <li><strong>Prospection personnalisée :</strong> Ciblez 5 à 10 structures et contactez-les avec un message sur mesure.</li>
          </ul>

          <h3>Pour les activités tech / créatives</h3>
          <ul className="space-y-2 mt-4">
            <li><strong>Démontrer votre expertise :</strong> Publiez du code open-source, écrivez des articles techniques sur Medium ou LinkedIn.</li>
            <li><strong>Communautés en ligne :</strong> Intégrez Stack Overflow, Reddit, Discord tech. Aidez les autres pour vous faire connaître.</li>
            <li><strong>Événements et hackathons :</strong> Participez à des meetups tech, des hackathons, des conférences.</li>
            <li><strong>POC gratuit :</strong> Proposez un Proof of Concept gratuit à une entreprise cible pour décrocher un premier contrat.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'ab-testing',
      title: 'A/B testing : tester sa communication',
      content: (
        <>
          <p>
            Tester, tester, tester ! En communication, il faut parfois essayer plusieurs approches avant de trouver ce qui résonne le mieux.
          </p>

          <h3>Qu'est-ce que l'A/B testing ?</h3>
          <p>
            On prend un message, on en crée deux versions (A et B), et on les compare pour voir laquelle obtient le meilleur retour. Cela peut s'appliquer à tout : une page web, un email, une annonce pub, ou une publication sur les réseaux sociaux.
          </p>

          <h3>Checklist : mon 1er test A/B ✅</h3>
          <ol className="space-y-2 mt-4 list-decimal list-inside">
            <li><strong>Choisissez ce que vous voulez optimiser :</strong> taux d'ouverture, clics, inscriptions...</li>
            <li><strong>Sélectionnez un élément à tester :</strong> le titre, l'image, l'appel à l'action. Ne testez qu'une chose à la fois !</li>
            <li><strong>Créez la Version A et B :</strong> gardez tout identique sauf l'élément choisi.</li>
            <li><strong>Montrez chaque version :</strong> à un échantillon comparable, deux groupes similaires.</li>
            <li><strong>Mesurez les résultats :</strong> combien de personnes ont cliqué ? Commenté ? Rempli le formulaire ?</li>
            <li><strong>Concluez et déployez :</strong> si une version sort gagnante, adoptez-la !</li>
          </ol>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mt-6">
            <p className="text-sm text-slate-700">
              💡 <strong>Important :</strong> Ne modifiez qu'un seul élément à la fois, sinon vous ne saurez pas ce qui a fait la différence.
            </p>
          </div>
        </>
      ),
    },
    {
      id: 'outils',
      title: 'Bibliothèque de ressources',
      content: (
        <>
          <p>Voici une sélection d'outils simples, souvent gratuits, et adaptés aux débutants :</p>

          <h3>🔖 Identité visuelle & Design</h3>
          <ul className="space-y-2 mt-4">
            <li><strong>Canva</strong> – Outil de conception graphique en ligne pour créer tous vos visuels</li>
            <li><strong>Coolors</strong> – Générateur de palettes de couleurs harmonieuses</li>
            <li><strong>FontPair</strong> – Galerie de paires de polices qui vont bien ensemble</li>
          </ul>

          <h3>🔖 Réseaux sociaux & Contenu</h3>
          <ul className="space-y-2 mt-4">
            <li><strong>Buffer</strong> – Gestion de réseaux sociaux, programmer vos publications</li>
            <li><strong>Unsplash / Pexels</strong> – Banques d'images libres de droits</li>
            <li><strong>Google Trends</strong> – Outil de tendances, savoir quels sujets sont recherchés</li>
          </ul>

          <h3>🔖 Présence locale & Référencement</h3>
          <ul className="space-y-2 mt-4">
            <li><strong>Google My Business</strong> – Fiche d'établissement local, apparaître sur Google Maps</li>
            <li><strong>PagesJaunes</strong> – Annuaires locaux en ligne</li>
            <li><strong>Groupes Facebook locaux</strong> – Visibilité locale et networking</li>
          </ul>

          <h3>🔖 Marketing & Outils malins</h3>
          <ul className="space-y-2 mt-4">
            <li><strong>Mailchimp / Sendinblue</strong> – Email marketing, envoyer des newsletters</li>
            <li><strong>Google Analytics</strong> – Statistiques de site web gratuites</li>
            <li><strong>Meta Business Suite</strong> – Publicité Facebook/Instagram</li>
          </ul>
        </>
      ),
    },
    {
      id: 'plan-7j',
      title: 'Plan d\'action sur 7 jours',
      content: (
        <>
          <p>Vous ne savez pas par où commencer ? Voici un plan d'action progressif :</p>

          <div className="space-y-6 mt-6">
            <div className="border-l-4 border-slate-900 pl-4">
              <h4 className="font-semibold text-slate-900">Jour 1 : Clarification & objectifs</h4>
              <p className="text-slate-700 mt-2">
                Définissez les contours de votre activité. Listez vos services, vos atouts, ce qui vous rend unique. Fixez-vous 1 ou 2 objectifs prioritaires.
              </p>
            </div>

            <div className="border-l-4 border-slate-900 pl-4">
              <h4 className="font-semibold text-slate-900">Jour 2 : Exercice Persona</h4>
              <p className="text-slate-700 mt-2">
                Décrivez votre client-type en détail. Donnez-lui un prénom, notez ses besoins, où il traîne, ce qu'il attend.
              </p>
            </div>

            <div className="border-l-4 border-slate-900 pl-4">
              <h4 className="font-semibold text-slate-900">Jour 3 : Identité visuelle express</h4>
              <p className="text-slate-700 mt-2">
                Sur Canva, esquissez un petit logo. Choisissez vos couleurs principales (2-3 max) et 1 ou 2 polices.
              </p>
            </div>

            <div className="border-l-4 border-slate-900 pl-4">
              <h4 className="font-semibold text-slate-900">Jour 4 : Présence web & sociale</h4>
              <p className="text-slate-700 mt-2">
                Créez un site vitrine ou page de présentation. Créez votre fiche Google Business. Ouvrez un compte pro sur le réseau où se trouve votre persona.
              </p>
            </div>

            <div className="border-l-4 border-slate-900 pl-4">
              <h4 className="font-semibold text-slate-900">Jour 5 : Annonce & lancement</h4>
              <p className="text-slate-700 mt-2">
                Envoyez un email d'annonce à votre réseau. Publiez votre premier post pro. Contactez 5 personnes qui pourraient vous recommander.
              </p>
            </div>

            <div className="border-l-4 border-slate-900 pl-4">
              <h4 className="font-semibold text-slate-900">Jour 6 : Suivi & réassurance</h4>
              <p className="text-slate-700 mt-2">
                Répondez à chacun, remerciez chaleureusement, engagez la conversation. Préparez un petit bonus à offrir aux prospects.
              </p>
            </div>

            <div className="border-l-4 border-slate-900 pl-4">
              <h4 className="font-semibold text-slate-900">Jour 7 : Bilan et planification</h4>
              <p className="text-slate-700 mt-2">
                Faites un mini-bilan, regardez vos statistiques. Planifiez les 2-3 semaines à venir. Célébrez vos victoires ! 🎉
              </p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: 'ux-mobile',
      title: 'Navigation UX mobile/tablette',
      content: (
        <>
          <p>
            Votre mini-site doit offrir une expérience fluide sur mobile et tablette. Aujourd'hui, la plupart de vos visiteurs vous découvriront depuis leur smartphone 📱.
          </p>

          <h3>Principes d'UX design simples</h3>
          <ul className="space-y-2 mt-4">
            <li><strong>Boutons assez grands :</strong> Au moins 44px de côté pour éviter les faux clics</li>
            <li><strong>Police lisible :</strong> Taille autour de 16px pour le corps de texte, jamais en dessous de 14px</li>
            <li><strong>Animations discrètes :</strong> Transitions douces plutôt que des carrousels qui tournent</li>
            <li><strong>Accessibilité :</strong> Focus visible, contrastes suffisants (ratio 4.5:1 minimum)</li>
            <li><strong>Design adaptatif :</strong> Responsive du petit smartphone au grand écran, pensez au dark mode</li>
          </ul>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mt-6">
            <p className="text-sm text-slate-700">
              💡 <strong>Conseil :</strong> Testez toujours vous-même sur votre téléphone et faites tester par un proche !
            </p>
          </div>
        </>
      ),
    },
  ];

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-14 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-900" />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                Guide pratique : Communication & Marketing
              </h1>
              <p className="text-slate-600 mt-1">Pour indépendants et entrepreneurs</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation - Hidden on mobile */}
          <nav className="hidden lg:block lg:col-span-1">
            <div className="sticky top-32 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
              <h2 className="text-sm font-semibold text-slate-900 mb-3 px-2">Sections</h2>
              <ul className="space-y-1">
                {sections.map((section) => (
                  <li key={section.id}>
                    <button
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full text-left px-2 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${
                        activeSection === section.id
                          ? 'bg-slate-900 text-white font-medium'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <ChevronRight className="w-4 h-4 flex-shrink-0" />
                      <span className="line-clamp-2">{section.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* Mobile dropdown */}
          <div className="lg:hidden mb-6">
            <label htmlFor="section-select" className="block text-sm font-medium text-slate-700 mb-2">
              Aller à la section :
            </label>
            <select
              id="section-select"
              value={activeSection}
              onChange={(e) => scrollToSection(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              {sections.map((section) => (
                <option key={section.id} value={section.id}>
                  {section.title}
                </option>
              ))}
            </select>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <article className="bg-white rounded-2xl border border-slate-200 shadow-sm">
              <div className="p-6 sm:p-8 md:p-12 prose prose-slate max-w-none
                prose-p:text-slate-700 prose-p:leading-relaxed prose-p:mb-4
                prose-headings:text-slate-900 prose-headings:font-semibold prose-headings:mt-8 prose-headings:mb-4
                prose-h3:text-xl prose-h3:mt-6 prose-h4:text-lg prose-h4:mt-4
                prose-strong:text-slate-900 prose-strong:font-semibold
                prose-ul:my-4 prose-ul:space-y-2 prose-li:text-slate-700
                prose-ol:my-4 prose-ol:space-y-2">
                {sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="mb-16 last:mb-0 scroll-mt-32"
                  >
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 pb-3 border-b-2 border-slate-200">
                      {section.title}
                    </h2>
                    <div>{section.content}</div>
                  </section>
                ))}
              </div>

              {/* CTA at the end */}
              <div className="border-t border-slate-200 bg-slate-50 p-6 sm:p-8 rounded-b-2xl">
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  Prêt à passer à l'action ? 🚀
                </h3>
                <p className="text-slate-700 mb-6">
                  Maintenant que vous avez parcouru ce guide, il est temps de mettre en pratique ! Commencez par notre diagnostic pour identifier vos priorités.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="/diagnostic"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-slate-900 text-white hover:bg-slate-800 font-semibold transition-colors"
                  >
                    Faire le diagnostic
                  </a>
                  <a
                    href="/ressources"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 font-medium transition-colors"
                  >
                    Explorer les ressources
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
