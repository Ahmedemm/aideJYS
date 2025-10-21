import Section from '../components/Section';
import CTAButtons from '../components/CTAButtons';
import Pill from '../components/Pill';
import Card from '../components/Card';
import { motion, useReducedMotion } from 'framer-motion';
import { Target, Palette, TrendingUp, Zap } from 'lucide-react';

export default function Home() {
  const reduce = useReducedMotion();
  return (
    <div className="space-y-16 md:space-y-20">
      {/* Hero Section avec gradient backdrop */}
      <Section>
        <div className="relative">
          {/* Gradient decoratif */}
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-slate-200/40 to-transparent rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-slate-300/30 to-transparent rounded-full blur-3xl"></div>
          </div>
          
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              initial={reduce ? undefined : { scale: 0.9 }}
              animate={reduce ? undefined : { scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-block mb-4 px-4 py-2 rounded-full bg-gradient-to-r from-slate-100 to-slate-200 border border-slate-300/50"
            >
              <span className="text-sm font-medium text-slate-700">Groupe Job Your Self</span>
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent leading-tight">
              Toute mes ressources <br className="hidden sm:block" /> 
            </h1>
            
            <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Ce mini-site regroupe  <span className="font-semibold text-slate-800">toutes les ressources </span> de communication 
              que   <span className="font-semibold text-slate-800"> <br /> j'ai acquis </span> pour vous aider !
            </p>
            
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Pill>Cible claire</Pill>
              <Pill>Identité simple</Pill>
              <Pill>Contenu régulier</Pill>
              <Pill>Mini pubs test</Pill>
            </div>
            
            <CTAButtons />
          </motion.div>
        </div>
      </Section>

      {/* Comment ça marche - Cards modernes */}
      <Section title="Comment ça marche">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 20 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="h-full">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center mb-4 shadow-lg">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">1. Diagnostic rapide</h3>
                <p className="text-slate-600">Réponds à 8 questions Oui/Non pour identifier tes besoins</p>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 20 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="h-full">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-600 flex items-center justify-center mb-4 shadow-lg">
                  <Palette className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">2. Plan d'action</h3>
                <p className="text-slate-600">Reçois tes 3 priorités avec un plan concret et actionnable</p>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 20 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Card className="h-full">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-500 flex items-center justify-center mb-4 shadow-lg">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">3. Ressources adaptées</h3>
                <p className="text-slate-600">Pioche dans les outils et guides pour passer à l'action</p>
              </div>
            </Card>
          </motion.div>
        </div>
      </Section>

      {/* Stats Section */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700 text-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  8 min
                </div>
                <div className="text-slate-300">Diagnostic complet</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  50+
                </div>
                <div className="text-slate-300">Ressources gratuites</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  100%
                </div>
                <div className="text-slate-300">Actionnable immédiatement</div>
              </div>
            </div>
          </Card>
        </div>
      </Section>
    </div>
  );
}
