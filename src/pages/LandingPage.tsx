import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import UnifiedHeader from '../components/layout/UnifiedHeader';
import MarketingFooter from '../components/layout/MarketingFooter';
import AnimatedHero from '../components/AnimatedHero';
import BentoGrid, { BentoStat, BentoFeature, BentoQuote, BentoList } from '../components/BentoGrid';
import ScrollReveal, { FadeIn, SlideIn, AnimatedCounter, StaggerChildren, StaggerItem } from '../components/ScrollReveal';
import { Button } from '../components/ui/button';

function LandingPage() {
  const navigate = useNavigate();
  
  return (
    <div className="bg-paper-white min-h-screen overflow-hidden">
      <SEO 
        title="AeroFora - The AI Business Operating System"
        description="Replace your entire SMB tech stack with one intelligent conversation. No APIs needed - just bring your email, domain, and accounting system. Save 93% on software costs."
        keywords="AI business operating system, replace business tools, no API integrations, natural language business management, unified platform, SMB software replacement"
        url="https://aerofora.com"
      />
      
      <UnifiedHeader variant="full" />
      
      {/* New Animated Hero */}
      <AnimatedHero
        badge="No APIs. No Integrations. Just Intelligence."
        title="Replace Your Entire<br/><span class='text-coastal-terracotta'>Business Stack</span>"
        subtitle="One AI conversation replaces 15+ tools. Just bring your email, domain, and accounting system. Everything else is built native. Save 93% on software costs."
        primaryCTA={{
          text: 'Start 14-Day Trial',
          action: () => navigate('/pricing')
        }}
        secondaryCTA={{
          text: 'View Demo',
          action: () => navigate('/how-it-works')
        }}
      />

      {/* Modern Bento Grid Section */}
      <section className="py-32 px-8 lg:px-12 bg-paper-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Hero Card - Full Width */}
            <motion.div 
              className="md:col-span-2 lg:col-span-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-gradient-to-br from-paper-white to-warm-white border border-refined-gray rounded-2xl p-12 shadow-lg hover:shadow-2xl transition-all duration-500">
                <div className="text-[13px] text-warm-gray uppercase tracking-wider mb-6">REPLACE YOUR ENTIRE STACK</div>
                <h3 className="font-playfair font-light text-[48px] text-ink-black leading-tight mb-6">
                  No APIs. No Integrations.<br/>
                  <span className="text-coastal-terracotta">Everything Built Native</span>
                </h3>
                <p className="text-[20px] text-charcoal/70 leading-relaxed mb-8 max-w-3xl">
                  Just connect your email, domain, and accounting. AeroFora handles everything else 
                  through natural conversation. No complex setups. No API keys. No IT team needed.
                </p>
                <div className="flex gap-16">
                  <div>
                    <div className="text-[42px] font-playfair font-light text-coastal-terracotta">93%</div>
                    <div className="text-[15px] text-charcoal/60">Cost Savings</div>
                  </div>
                  <div>
                    <div className="text-[42px] font-playfair font-light text-coastal-terracotta">15+</div>
                    <div className="text-[15px] text-charcoal/60">Tools Replaced</div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Revenue Card */}
            <ScrollReveal>
              <div className="bg-paper-white border border-refined-gray rounded-2xl p-8 h-full hover:shadow-xl hover:border-charcoal/20 transition-all duration-500">
                <h4 className="font-playfair font-light text-[28px] text-ink-black mb-4">
                  Grow Revenue Faster
                </h4>
                <p className="text-[16px] text-charcoal/70 leading-relaxed">
                  Sales, marketing, and strategy working in perfect harmony. 
                  Never miss an opportunity. Close more deals.
                </p>
              </div>
            </ScrollReveal>
            
            {/* Natural Language Card */}
            <ScrollReveal>
              <div className="bg-paper-white border border-refined-gray rounded-2xl p-8 h-full hover:shadow-xl hover:border-charcoal/20 transition-all duration-500">
                <h4 className="font-playfair font-light text-[28px] text-ink-black mb-4">
                  Natural Language
                </h4>
                <p className="text-[15px] text-charcoal/70 italic mb-4">
                  "Show me this month's revenue"<br/>
                  "Schedule a follow-up with Sarah"<br/>
                  "What's our cash position?"
                </p>
                <p className="text-[14px] text-charcoal/80 font-medium">
                  No training. Just talk.
                </p>
              </div>
            </ScrollReveal>
            
            {/* Operations Card */}
            <ScrollReveal>
              <div className="bg-paper-white border border-refined-gray rounded-2xl p-8 h-full hover:shadow-xl hover:border-charcoal/20 transition-all duration-500">
                <h4 className="font-playfair font-light text-[28px] text-ink-black mb-4">
                  Nothing Falls Through
                </h4>
                <p className="text-[16px] text-charcoal/70 leading-relaxed">
                  Every task tracked, every deadline met, every project on schedule. 
                  Complete operational visibility.
                </p>
              </div>
            </ScrollReveal>
            
            {/* Intelligence Card */}
            <ScrollReveal>
              <div className="bg-paper-white border border-refined-gray rounded-2xl p-8 h-full hover:shadow-xl hover:border-charcoal/20 transition-all duration-500">
                <h4 className="font-playfair font-light text-[28px] text-ink-black mb-4">
                  Actually Intelligent
                </h4>
                <p className="text-[16px] text-charcoal/70 leading-relaxed">
                  Not just automation. Real intelligence that understands context, 
                  learns your business, and makes smart decisions.
                </p>
              </div>
            </ScrollReveal>
            
            {/* Trust Card */}
            <ScrollReveal>
              <div className="bg-paper-white border border-refined-gray rounded-2xl p-8 h-full hover:shadow-xl hover:border-charcoal/20 transition-all duration-500">
                <h4 className="font-playfair font-light text-[28px] text-ink-black mb-4">
                  You Stay in Control
                </h4>
                <p className="text-[16px] text-charcoal/70 leading-relaxed">
                  Human-in-the-loop approvals. Progressive trust system. 
                  You decide what matters.
                </p>
              </div>
            </ScrollReveal>
            
            {/* Security Card */}
            <ScrollReveal>
              <div className="bg-paper-white border border-refined-gray rounded-2xl p-8 h-full hover:shadow-xl hover:border-charcoal/20 transition-all duration-500">
                <h4 className="font-playfair font-light text-[28px] text-ink-black mb-4">
                  Enterprise Ready
                </h4>
                <p className="text-[16px] text-charcoal/70 leading-relaxed">
                  SOC 2 infrastructure. End-to-end encryption. 
                  Your data isolated and never used for training.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Trust Signals with Animation */}
      <section className="py-32 bg-gradient-to-b from-warm-white to-paper-white">
        <div className="max-w-6xl mx-auto px-8 lg:px-12">
          <FadeIn className="text-center mb-20">
            <p className="text-[13px] font-medium text-warm-gray uppercase tracking-[0.15em] mb-6">
              TRUSTED BY SOPHISTICATED BUSINESSES
            </p>
            <h2 className="font-playfair font-light text-[clamp(36px,4vw,56px)] leading-[1.1] text-ink-black">
              Simple Setup, Powerful Results
            </h2>
          </FadeIn>
          
          <StaggerChildren className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <StaggerItem>
              <motion.div 
                className="text-center"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-[48px] font-playfair font-light text-ink-black mb-2">15+</div>
                <div className="text-[13px] text-warm-gray uppercase tracking-wider">Tools Replaced</div>
              </motion.div>
            </StaggerItem>
            
            <StaggerItem>
              <motion.div 
                className="text-center"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-[48px] font-playfair font-light text-ink-black mb-2">Zero</div>
                <div className="text-[13px] text-warm-gray uppercase tracking-wider">APIs Required</div>
              </motion.div>
            </StaggerItem>
            
            <StaggerItem>
              <motion.div 
                className="text-center"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-[48px] font-playfair font-light text-ink-black mb-2">Natural</div>
                <div className="text-[13px] text-warm-gray uppercase tracking-wider">Language First</div>
              </motion.div>
            </StaggerItem>
            
            <StaggerItem>
              <motion.div 
                className="text-center"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-[48px] font-playfair font-light text-ink-black mb-2">One</div>
                <div className="text-[13px] text-warm-gray uppercase tracking-wider">Unified Platform</div>
              </motion.div>
            </StaggerItem>
          </StaggerChildren>
        </div>
      </section>

      {/* Final CTA with Parallax */}
      <section className="py-32 bg-paper-white relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-5"
          initial={{ scale: 1.2 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 2 }}
          style={{
            backgroundImage: `radial-gradient(circle at center, rgba(184,137,107,0.1) 0%, transparent 70%)`
          }}
        />
        
        <ScrollReveal className="max-w-4xl mx-auto text-center px-8 relative z-10">
          <h2 className="font-playfair font-light text-[clamp(48px,6vw,80px)] leading-[0.9] text-ink-black mb-8">
            Ready to Transform<br/>Your Business?
          </h2>
          <p className="text-[21px] leading-[1.5] text-charcoal/70 mb-16 font-light max-w-2xl mx-auto">
            Join forward-thinking businesses saving 93% on their software costs.
          </p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                onClick={() => navigate('/pricing')}
                variant="executive"
                className="px-12 py-6 text-[18px] font-medium tracking-wide shadow-xl hover:shadow-2xl rounded-xl"
              >
                Start 14-Day Free Trial
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                onClick={() => navigate('/pricing')}
                variant="ghost"
                className="px-12 py-6 text-[18px] text-charcoal border-2 border-refined-gray hover:bg-warm-white hover:border-charcoal/20 rounded-xl"
              >
                View Pricing
              </Button>
            </motion.div>
          </motion.div>
          
          <motion.p 
            className="text-[14px] text-charcoal/50 mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            14-day trial • 50K tokens included • No credit card required
          </motion.p>
        </ScrollReveal>
      </section>

      <MarketingFooter />
    </div>
  );
}

export default LandingPage;