import { NavLink } from 'react-router-dom';
import { Sparkles, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const link = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 rounded-xl text-sm font-medium min-h-[44px] inline-flex items-center transition-all duration-300 ${
      isActive 
        ? 'bg-gradient-to-r from-slate-900 to-slate-700 text-white shadow-lg shadow-slate-900/30' 
        : 'text-slate-700 hover:bg-white/80 hover:shadow-md'
    }`;
    
  const mobileLink = ({ isActive }: { isActive: boolean }) =>
    `w-full px-4 py-3 rounded-xl text-base font-medium min-h-[48px] flex items-center justify-center transition-all duration-300 ${
      isActive 
        ? 'bg-gradient-to-r from-slate-900 to-slate-700 text-white shadow-lg' 
        : 'text-slate-700 hover:bg-slate-100'
    }`;
    
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/50 bg-white/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <NavLink to="/" className="flex items-center gap-2 text-lg font-bold bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300">
            <Sparkles className="w-5 h-5 text-slate-900" />
            Boost ta com'
          </NavLink>
          
          {/* Desktop Navigation */}
          <div className="hidden sm:flex items-center gap-2 text-sm bg-gradient-to-r from-white/95 to-slate-50/95 backdrop-blur-md supports-[backdrop-filter]:from-white/80 supports-[backdrop-filter]:to-slate-50/80 shadow-lg shadow-slate-200/50 rounded-2xl px-4 py-2 border border-slate-200/50">
            <NavLink to="/" className={link} end>
              Accueil
            </NavLink>
            <NavLink to="/diagnostic" className={link}>
              Diagnostic
            </NavLink>
            <NavLink to="/ressources" className={link}>
              Ressources
            </NavLink>
            <NavLink to="/exemples" className={link}>
              Exemples
            </NavLink>
            <NavLink to="/guide" className={link}>
              Guide
            </NavLink>
          </div>
          
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-slate-200/50 bg-white/95 backdrop-blur-lg">
          <div className="px-4 py-4 space-y-2">
            <NavLink 
              to="/" 
              className={mobileLink} 
              end
              onClick={() => setMobileMenuOpen(false)}
            >
              Accueil
            </NavLink>
            <NavLink 
              to="/diagnostic" 
              className={mobileLink}
              onClick={() => setMobileMenuOpen(false)}
            >
              Diagnostic
            </NavLink>
            <NavLink 
              to="/ressources" 
              className={mobileLink}
              onClick={() => setMobileMenuOpen(false)}
            >
              Ressources
            </NavLink>
            <NavLink 
              to="/exemples" 
              className={mobileLink}
              onClick={() => setMobileMenuOpen(false)}
            >
              Exemples
            </NavLink>
            <NavLink 
              to="/guide" 
              className={mobileLink}
              onClick={() => setMobileMenuOpen(false)}
            >
              Guide
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}
