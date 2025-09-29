import { Link, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';

interface UnifiedHeaderProps {
  variant?: 'full' | 'minimal';
}

export default function UnifiedHeader({ variant = 'full' }: UnifiedHeaderProps) {
  const location = useLocation();
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="py-5 px-6 z-20 bg-paper-white/98 backdrop-blur-md border-b border-refined-gray">
      <div className="max-w-7xl mx-auto">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/" className="transition-opacity hover:opacity-80">
              <img 
                src="/assets/aerofora-logo-colored.png" 
                alt="AeroFora - AI Business Operating System" 
                className="w-14 h-14"
              />
            </Link>
          </div>
          
          {variant === 'full' && (
            <div className="hidden md:flex items-center space-x-12">
              <Link 
                to="/" 
                className={`font-body font-medium text-[15px] tracking-[0.05em] transition-colors duration-300 ${
                  isActive('/') ? 'text-coastal-terracotta' : 'text-charcoal hover:text-coastal-terracotta'
                }`}
              >
                Home
              </Link>
              <Link 
                to="/how-it-works" 
                className={`font-body font-medium text-[15px] tracking-[0.05em] transition-colors duration-300 ${
                  isActive('/how-it-works') ? 'text-coastal-terracotta' : 'text-charcoal hover:text-coastal-terracotta'
                }`}
              >
                How It Works
              </Link>
              <Link 
                to="/pricing" 
                className={`font-body font-medium text-[15px] tracking-[0.05em] transition-colors duration-300 ${
                  isActive('/pricing') ? 'text-coastal-terracotta' : 'text-charcoal hover:text-coastal-terracotta'
                }`}
              >
                Pricing
              </Link>
              <Link 
                to="/about" 
                className={`font-body font-medium text-[15px] tracking-[0.05em] transition-colors duration-300 ${
                  isActive('/about') ? 'text-coastal-terracotta' : 'text-charcoal hover:text-coastal-terracotta'
                }`}
              >
                About
              </Link>
              <div className="flex items-center space-x-4 ml-4">
                <Link to="/pricing">
                  <Button 
                    variant="executive" 
                    className="text-sm py-2 px-6"
                  >
                    Start Free Trial
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {/* Mobile menu button (optional - can be added later) */}
          {variant === 'full' && (
            <div className="md:hidden">
              <Button variant="ghost" className="p-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </Button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}