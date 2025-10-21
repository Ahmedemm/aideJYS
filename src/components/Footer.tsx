import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/50 bg-gradient-to-b from-white to-slate-50/50 py-8 text-center text-slate-600 text-sm backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4">
        <p className="flex items-center justify-center gap-2 mb-2">
          Fait avec <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse" /> pour les indépendants
        </p>
        <p className="text-slate-500 text-xs">
          Bonne chance les amis !
        </p>
      </div>
    </footer>
  );
}
