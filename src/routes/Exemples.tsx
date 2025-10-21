import Section from '../components/Section';
import Card from '../components/Card';
import { personas, cadreReutilisable } from '../data/personas';

export default function Exemples() {
  return (
    <Section title="Exemples concrets">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        <div className="md:col-span-2 space-y-4">
          {personas.map((p) => (
            <Card key={p.id}>
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <ul className="mt-2 list-disc list-inside space-y-1 text-slate-700">
                {p.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <p className="mt-2 text-sm text-slate-600">{p.objectif}</p>
            </Card>
          ))}
        </div>
        <div>
          <Card>
            <h3 className="text-lg font-semibold">Cadre réutilisable</h3>
            <ul className="mt-2 list-disc list-inside space-y-1 text-slate-700">
              {cadreReutilisable.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </Card>
          <div className="mt-4">
            <Card>
              <h3 className="text-lg font-semibold">Guides rapides</h3>
              <div className="mt-2 space-y-3 text-slate-700">
                <div>
                  <h4 className="font-medium">Calendrier 30 jours de contenu</h4>
                  <ul className="list-disc list-inside text-sm">
                    <li>S1: éduquer</li>
                    <li>S2: preuve</li>
                    <li>S3: coulisses</li>
                    <li>S4: offre</li>
                    <li>Astuce: batch 1h = 4 posts/sem.</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium">Scripts AIDA & PAS</h4>
                  <ul className="list-disc list-inside text-sm">
                    <li>AIDA: Attention → Intérêt → Désir → Action (1 phrase/étape)</li>
                    <li>PAS: Problème → Agitation → Solution (toujours un exemple)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium">Check-list Landing Page (8 points)</h4>
                  <ul className="list-disc list-inside text-sm">
                    <li>Hero clair (bénéfice principal)</li>
                    <li>3 bénéfices clés</li>
                    <li>Preuves (avis/témoignages)</li>
                    <li>CTA principal visible</li>
                    <li>Offre d’appel</li>
                    <li>FAQ courte</li>
                    <li>Contact simple</li>
                    <li>Mentions / RGPD</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium">Demande d’avis client (FR)</h4>
                  <ul className="list-disc list-inside text-sm">
                    <li>“Bonjour [Prénom], merci pour votre confiance 🙏”</li>
                    <li>“Un petit avis m’aiderait beaucoup à me faire connaître.”</li>
                    <li>“Voici le lien: [lien avis]. Merci d’avance !”</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium">DM à froid (FR)</h4>
                  <ul className="list-disc list-inside text-sm">
                    <li>“Bonjour [Prénom], j’ai vu [contexte court].”</li>
                    <li>“Je peux aider sur [bénéfice clair].”</li>
                    <li>“Souhaites-tu un mini échange (15 min) cette semaine ?”</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Section>
  );
}
