import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import SEO from '../components/SEO';
import MarketingFooter from '../components/layout/MarketingFooter';
import UnifiedHeader from '../components/layout/UnifiedHeader';

function HowItWorksPage() {
  const navigate = useNavigate();
  return (
    <div className="bg-paper-white min-h-screen">
      <SEO 
        title="How It Works - No APIs Needed | AeroFora"
        description="Learn how AeroFora transforms business operations into effortless conversations. No APIs, no integrations, no IT team - just bring your email, domain, and accounting. Save 93%."
        keywords="no API business platform, native AI operations, elegant business interface, natural language management, zero integration setup"
        url="https://aerofora.com/how-it-works"
      />
      
      <UnifiedHeader variant="full" />

      {/* Hero Section - Refined */}
      <section className="relative bg-gradient-to-br from-paper-white to-warm-white py-32 px-8 lg:px-12">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(26,26,26,0.05) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-[13px] font-medium text-warm-gray uppercase tracking-[0.15em] mb-8">
            NO APIS • NO INTEGRATIONS • JUST INTELLIGENCE
          </p>
          
          <h1 className="font-playfair font-light text-[clamp(48px,5vw,72px)] leading-[0.95] text-ink-black mb-8">
            Effortless Setup
            <span className="block text-coastal-terracotta">Elegant Operation</span>
          </h1>
          
          <p className="text-[19px] leading-[1.6] text-charcoal max-w-[700px] mx-auto font-light">
            Just connect your email, domain, and accounting system. AeroFora handles everything else natively. No API keys, no IT team, no complex integrations. Setup in 30 minutes, save 93% on software costs.
          </p>
        </div>
      </section>

      {/* The Process */}
      <section className="py-32 px-8 lg:px-12 bg-warm-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-20 h-20 bg-paper-white border border-refined-gray rounded-full flex items-center justify-center mx-auto mb-8">
                <span className="text-[32px] font-playfair font-light text-coastal-terracotta">1</span>
              </div>
              <h3 className="font-playfair font-light text-[28px] text-ink-black mb-4">
                Connect & Converse
              </h3>
              <p className="text-[17px] leading-[1.6] text-charcoal font-light">
                Connect your email, domain, and accounting in minutes. Then just talk: "Show me this month's revenue." "Schedule a follow-up." Everything built native, no APIs needed.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-20 h-20 bg-paper-white border border-refined-gray rounded-full flex items-center justify-center mx-auto mb-8">
                <span className="text-[32px] font-playfair font-light text-coastal-terracotta">2</span>
              </div>
              <h3 className="font-playfair font-light text-[28px] text-ink-black mb-4">
                Native Intelligence
              </h3>
              <p className="text-[17px] leading-[1.6] text-charcoal font-light">
                Our elegant interface understands context instantly. Finance, sales, operations - all handled natively without external dependencies or API calls.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-20 h-20 bg-paper-white border border-refined-gray rounded-full flex items-center justify-center mx-auto mb-8">
                <span className="text-[32px] font-playfair font-light text-coastal-terracotta">3</span>
              </div>
              <h3 className="font-playfair font-light text-[28px] text-ink-black mb-4">
                Elegant Execution
              </h3>
              <p className="text-[17px] leading-[1.6] text-charcoal font-light">
                Your intentions transform into outcomes through our intelligent foundation. Reports, communications, insights - all orchestrated natively. Save 93% while you focus on growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Human-in-the-Loop Control Section */}
      <section className="py-32 px-8 lg:px-12 bg-paper-white">
        <div className="max-w-[1000px] mx-auto">
          <div className="bg-warm-white border border-refined-gray rounded-lg p-12">
            <div className="text-center mb-12">
              <p className="text-[13px] font-medium text-warm-gray uppercase tracking-[0.15em] mb-6">
                BUILT-IN SAFETY
              </p>
              <h2 className="font-playfair font-light text-[clamp(36px,4vw,48px)] leading-[1.1] text-ink-black mb-6">
                You're Always in Control
              </h2>
              <p className="text-[18px] leading-[1.6] text-charcoal max-w-2xl mx-auto mb-12 font-light">
                <strong>Human-in-the-Loop (HITL) approvals are enabled by default.</strong> AeroFora never takes critical actions without your explicit approval. 
                Every significant decision, transaction, or customer communication requires your confirmation first.
              </p>
              <div className="grid md:grid-cols-3 gap-6 text-left max-w-3xl mx-auto">
                <div className="flex gap-3">
                  <span className="text-success-sage text-[18px] flex-shrink-0">•</span>
                  <div>
                    <p className="text-[15px] text-ink-black font-medium mb-1">Review Before Send</p>
                    <p className="text-[14px] text-charcoal">All emails and messages shown for approval</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-success-sage text-[18px] flex-shrink-0">•</span>
                  <div>
                    <p className="text-[15px] text-ink-black font-medium mb-1">Approve Transactions</p>
                    <p className="text-[14px] text-charcoal">Financial actions require explicit consent</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-success-sage text-[18px] flex-shrink-0">•</span>
                  <div>
                    <p className="text-[15px] text-ink-black font-medium mb-1">Audit Everything</p>
                    <p className="text-[14px] text-charcoal">Complete history of all AI suggestions and decisions</p>
                  </div>
                </div>
              </div>
              <p className="text-[15px] text-warm-gray italic mt-generous">
                Build confidence over time. Customize approval settings as you become comfortable with AeroFora's capabilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What You Can Do Section */}
      <section className="py-luxurious px-generous bg-warm-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-luxurious">
            <div className="text-[15px] font-medium text-warm-gray uppercase tracking-[0.1em] mb-8">
              Complete Coverage
            </div>
            <h2 className="font-playfair font-normal text-[clamp(32px,4vw,48px)] text-ink-black leading-[1.1] mb-6">
              Everything You Need, Nothing You Don't
            </h2>
            <p className="text-[18px] text-charcoal leading-[1.6] max-w-3xl mx-auto">
              Run every aspect of your business through simple conversation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-generous">
            <div className="bg-paper-white border border-refined-gray rounded-lg p-generous transition-all duration-400 hover:-translate-y-[2px] hover:shadow-lg hover:border-slate-sophisticated">
              <h3 className="font-playfair font-normal text-[20px] text-ink-black mb-3">Strategic Planning</h3>
              <p className="text-charcoal text-[15px] leading-relaxed">
                Set goals, track KPIs, and get insights. AeroFora helps you make better decisions.
              </p>
            </div>
            
            <div className="bg-paper-white border border-refined-gray rounded-lg p-generous transition-all duration-400 hover:-translate-y-[2px] hover:shadow-lg hover:border-slate-sophisticated">
              <h3 className="font-playfair font-normal text-[20px] text-ink-black mb-3">Financial Intelligence</h3>
              <p className="text-charcoal text-[15px] leading-relaxed">
                Connect your accounting system once. Get insights forever through natural conversation. No API maintenance.
              </p>
            </div>
            
            <div className="bg-paper-white border border-refined-gray rounded-lg p-generous transition-all duration-400 hover:-translate-y-[2px] hover:shadow-lg hover:border-slate-sophisticated">
              <h3 className="font-playfair font-normal text-[20px] text-ink-black mb-3">Customer Excellence</h3>
              <p className="text-charcoal text-[15px] leading-relaxed">
                Native CRM capabilities built in. Manage contacts and nurture relationships without external tools or integrations.
              </p>
            </div>
            
            <div className="bg-paper-white border border-refined-gray rounded-lg p-generous transition-all duration-400 hover:-translate-y-[2px] hover:shadow-lg hover:border-slate-sophisticated">
              <h3 className="font-playfair font-normal text-[20px] text-ink-black mb-3">Marketing & Growth</h3>
              <p className="text-charcoal text-[15px] leading-relaxed">
                Plan campaigns, create content, and grow your audience with intelligent assistance.
              </p>
            </div>
            
            <div className="bg-paper-white border border-refined-gray rounded-lg p-generous transition-all duration-400 hover:-translate-y-[2px] hover:shadow-lg hover:border-slate-sophisticated">
              <h3 className="font-playfair font-normal text-[20px] text-ink-black mb-3">Project Orchestration</h3>
              <p className="text-charcoal text-[15px] leading-relaxed">
                Native task management built in. Organize, track, and collaborate without external project tools or APIs.
              </p>
            </div>
            
            <div className="bg-paper-white border border-refined-gray rounded-lg p-generous transition-all duration-400 hover:-translate-y-[2px] hover:shadow-lg hover:border-slate-sophisticated">
              <h3 className="font-playfair font-normal text-[20px] text-ink-black mb-3">Customer Support</h3>
              <p className="text-charcoal text-[15px] leading-relaxed">
                Handle inquiries, resolve issues, and maintain satisfaction through one platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-palatial px-generous bg-warm-white">
        <div className="max-w-[600px] mx-auto text-center">
          <h2 className="font-playfair font-normal text-[clamp(32px,4vw,48px)] text-ink-black leading-[1.1] mb-6">
            Experience Elegant Intelligence
          </h2>
          <p className="text-[18px] text-charcoal mb-8">
            Transform your business operations in 30 minutes. No APIs, no IT team, just intelligence.
          </p>
          <Button 
            onClick={() => navigate('/pricing')}
            variant="executive"
          >
            Start Your Free Trial
          </Button>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}

export default HowItWorksPage;