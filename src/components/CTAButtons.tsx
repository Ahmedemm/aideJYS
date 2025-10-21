import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTAButtons() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
      <Link
        to="/diagnostic"
        className="group relative inline-flex justify-center items-center min-h-[52px] px-8 py-3 rounded-2xl 
          bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white font-semibold
          hover:shadow-2xl hover:shadow-slate-900/40 hover:scale-105
          transition-all duration-300 overflow-hidden"
      >
        <span className="absolute inset-0 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
        <span className="relative flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          Commencer le diagnostic
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
        </span>
      </Link>
      <Link
        to="/ressources"
        className="group inline-flex justify-center items-center min-h-[52px] px-8 py-3 rounded-2xl 
          border-2 border-slate-300 text-slate-700 font-medium bg-white/50 backdrop-blur-sm
          hover:border-slate-900 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 hover:scale-105
          transition-all duration-300"
      >
        <span className="flex items-center gap-2">
          Voir les ressources
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
        </span>
      </Link>
    </div>
  );
}
