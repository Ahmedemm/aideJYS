import { Route, Routes } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const Home = lazy(() => import('./routes/Home'));
const Diagnostic = lazy(() => import('./routes/Diagnostic'));
const Resultats = lazy(() => import('./routes/Resultats'));
const Ressources = lazy(() => import('./routes/Ressources'));
const Exemples = lazy(() => import('./routes/Exemples'));
const Guide = lazy(() => import('./routes/Guide'));

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900 flex flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-pulse text-slate-600 text-lg">Chargement…</div>
          </div>
        }>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/diagnostic" element={<Diagnostic />} />
            <Route path="/resultats" element={<Resultats />} />
            <Route path="/ressources" element={<Ressources />} />
            <Route path="/exemples" element={<Exemples />} />
            <Route path="/guide" element={<Guide />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
