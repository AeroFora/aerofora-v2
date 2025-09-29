import { Link } from 'react-router-dom';

export default function MarketingFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-luxurious px-generous border-t border-refined-gray bg-warm-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-generous">
          {/* Company Branding */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-4 mb-4">
              <img src="/assets/aerofora-symbol.png" alt="AeroFora Symbol" className="w-10 h-10" />
              <span className="font-playfair font-normal text-xl text-ink-black">AeroFora</span>
            </div>
            <p className="text-charcoal text-[15px] leading-relaxed max-w-md">
              The Business Operating System that unifies your entire operation. 
              One intelligent platform built for businesses that value both efficiency and elegance.
            </p>
            <p className="text-warm-gray text-[14px] uppercase tracking-[0.1em] mt-4">
              Elegant Interface • Intelligent Foundation
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-medium text-ink-black text-[15px] uppercase tracking-[0.1em] mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/how-it-works" 
                  className="text-charcoal hover:text-coastal-terracotta text-[14px] transition-colors"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link 
                  to="/pricing" 
                  className="text-charcoal hover:text-coastal-terracotta text-[14px] transition-colors"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link 
                  to="/signup-with-plan" 
                  className="text-charcoal hover:text-coastal-terracotta text-[14px] transition-colors"
                >
                  Start Free Trial
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h3 className="font-medium text-ink-black text-[15px] uppercase tracking-[0.1em] mb-4">Legal & Support</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/terms" 
                  className="text-charcoal hover:text-coastal-terracotta text-[14px] transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link 
                  to="/privacy" 
                  className="text-charcoal hover:text-coastal-terracotta text-[14px] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a 
                  href="mailto:support@aerofora.com" 
                  className="text-charcoal hover:text-coastal-terracotta text-[14px] transition-colors"
                >
                  Contact Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Border */}
        <div className="border-t border-refined-gray mt-luxurious pt-generous">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-warm-gray text-[14px]">
              © {currentYear} AeroFora. All rights reserved.
            </p>
            <p className="text-warm-gray text-[12px] mt-2 md:mt-0">
              Texas LLC
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}