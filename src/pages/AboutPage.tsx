import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import SEO from '../components/SEO';
import MarketingFooter from '../components/layout/MarketingFooter';
import UnifiedHeader from '../components/layout/UnifiedHeader';

function AboutPage() {
  const navigate = useNavigate();
  return (
    <div className="bg-paper-white min-h-screen">
      <SEO 
        title="About AeroFora - Elegant Interface | Intelligent Foundation"
        description="Transforming business operations into effortless conversations. No APIs needed. Experience business management reimagined through sophisticated design and advanced intelligence."
        keywords="AeroFora vision, elegant business interface, intelligent foundation, native AI platform, no API integrations, business transformation"
        url="https://aerofora.com/about"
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
            ELEGANT INTERFACE • INTELLIGENT FOUNDATION
          </p>
          
          <h1 className="font-playfair font-light text-[clamp(48px,5vw,72px)] leading-[0.95] text-ink-black mb-8">
            Welcome to
            <span className="block text-coastal-terracotta">AeroFora</span>
          </h1>
          
          <p className="text-[19px] leading-[1.6] text-charcoal max-w-[700px] mx-auto font-light">
            Experience business management reimagined through the harmony of sophisticated design and advanced intelligence. Our conversational platform handles your operations with grace, giving you the freedom to focus on what matters most.
          </p>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-32 px-8 lg:px-12 bg-warm-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[13px] font-medium text-warm-gray uppercase tracking-[0.15em] mb-6">
                OUR VISION
              </p>
              <h2 className="font-playfair font-light text-[clamp(36px,4vw,48px)] leading-[1.1] text-ink-black mb-8">
                Empowering Every Entrepreneur
              </h2>
              <p className="text-[18px] leading-[1.6] text-charcoal mb-12 font-light">
                Empowering every entrepreneur to focus on their passion through intelligent automation. We envision a future where business operations flow seamlessly through natural conversation, where administrative complexity dissolves into elegant simplicity.
              </p>
              
              <p className="text-[13px] font-medium text-warm-gray uppercase tracking-[0.15em] mb-6">
                OUR MISSION
              </p>
              <p className="text-[18px] leading-[1.6] text-charcoal font-light">
                We transform business operations into effortless conversations through elegant design and intelligent systems. No APIs needed - just bring your email, domain, and accounting system. Everything else is built native.
              </p>
            </div>
            <div className="relative">
              <img 
                src="/assets/mediterranean-terrace.jpg" 
                alt="Post-tool era - unified business operations" 
                className="rounded-2xl shadow-xl w-full h-auto object-cover"
                style={{ maxHeight: '400px' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Technology & Design Section */}
      <section className="py-32 px-8 lg:px-12 bg-paper-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <img 
                src="/assets/botanical-eucalyptus.jpg" 
                alt="Natural technology - organic intelligence" 
                className="rounded-2xl shadow-xl w-full h-auto object-cover"
                style={{ maxHeight: '400px' }}
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="font-playfair font-light text-[clamp(36px,4vw,48px)] leading-[1.1] text-ink-black mb-8">
                Native Intelligence, No APIs
              </h2>
              <p className="text-[18px] leading-[1.6] text-charcoal mb-6 font-light">
                Unlike traditional solutions that require complex API integrations and IT teams, AeroFora is built native from the ground up. Connect your email, domain, and accounting - we handle everything else through intelligent conversation.
              </p>
              <p className="text-[18px] leading-[1.6] text-charcoal mb-6 font-light">
                Our elegant interface creates a serene workspace that reduces cognitive load. Our intelligent foundation delivers enterprise-grade capabilities through conversational simplicity, learning and evolving with every interaction.
              </p>
              <p className="text-[18px] leading-[1.6] text-charcoal font-light">
                Excellence in simplicity. Intelligence with purpose. Transparent partnership.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-luxurious px-generous bg-paper-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-luxurious">
            <div className="text-[15px] font-medium text-warm-gray uppercase tracking-[0.1em] mb-8">
              Leadership
            </div>
            <h2 className="font-playfair font-normal text-[clamp(32px,4vw,48px)] text-ink-black leading-[1.1] mb-6">
              Meet Our Founder
            </h2>
            <div className="max-w-3xl mx-auto mb-luxurious">
              <div className="bg-warm-white rounded-lg p-generous">
                <h3 className="font-playfair text-[24px] text-ink-black mb-4">Daniel Thiesse, Founder & CEO</h3>
                <p className="text-[16px] text-charcoal leading-[1.7]">
                  Daniel brings over 10 years of experience in engineering, program management, and business strategy 
                  from Lockheed Martin, Bell Flight, and the U.S. Navy. He is a keynote speaker at the NAVAIR Symposium 
                  for Emerging Professionals and a former travel service professional, giving him unique insight into 
                  the daily challenges of service businesses.
                </p>
                <p className="text-[16px] text-charcoal leading-[1.7] mt-4">
                  Daniel holds an MBA from Texas Christian University, as well as an MS and BS from Worcester Polytechnic 
                  Institute. He is passionate about building solutions that help businesses thrive in a dynamic, 
                  technology-driven world.
                </p>
              </div>
            </div>
          </div>

          {/* Core Values */}
          <div className="text-center mb-generous">
            <div className="text-[15px] font-medium text-warm-gray uppercase tracking-[0.1em] mb-4">
              Core Values
            </div>
            <h3 className="font-playfair font-normal text-[clamp(28px,3vw,36px)] text-ink-black leading-[1.1] mb-luxurious">
              Principles That Guide Everything We Build
            </h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-generous">
            <div className="bg-paper-white border border-refined-gray rounded-lg p-generous text-center transition-all duration-400 hover:-translate-y-[2px] hover:shadow-lg hover:border-slate-sophisticated">
              <div className="w-16 h-16 bg-warm-white rounded-full mx-auto mb-6 flex items-center justify-center">
                <img src="/assets/simplicity-icon.svg" alt="Simplicity icon" className="w-8 h-8" />
              </div>
              <h3 className="font-playfair font-normal text-[20px] text-ink-black mb-3">Excellence in Simplicity</h3>
              <p className="text-charcoal text-[15px] leading-relaxed">
                We believe the most powerful solutions appear effortless. Every feature undergoes rigorous refinement until it achieves intuitive elegance. No APIs, no integrations - just intelligence.
              </p>
            </div>
            
            <div className="bg-paper-white border border-refined-gray rounded-lg p-generous text-center transition-all duration-400 hover:-translate-y-[2px] hover:shadow-lg hover:border-slate-sophisticated">
              <div className="w-16 h-16 bg-warm-white rounded-full mx-auto mb-6 flex items-center justify-center">
                <img src="/assets/intelligence-icon.svg" alt="Intelligence icon" className="w-8 h-8" />
              </div>
              <h3 className="font-playfair font-normal text-[20px] text-ink-black mb-3">Intelligence with Purpose</h3>
              <p className="text-charcoal text-[15px] leading-relaxed">
                Our AI learns and adapts to each unique business, becoming more valuable with every interaction while maintaining absolute data privacy and security. Built native, no external dependencies.
              </p>
            </div>
            
            <div className="bg-paper-white border border-refined-gray rounded-lg p-generous text-center transition-all duration-400 hover:-translate-y-[2px] hover:shadow-lg hover:border-slate-sophisticated">
              <div className="w-16 h-16 bg-warm-white rounded-full mx-auto mb-6 flex items-center justify-center">
                <img src="/assets/trust-icon.svg" alt="Trust icon" className="w-8 h-8" />
              </div>
              <h3 className="font-playfair font-normal text-[20px] text-ink-black mb-3">Transparent Partnership</h3>
              <p className="text-charcoal text-[15px] leading-relaxed">
                We build lasting relationships through clear communication, honest pricing, and visible value delivery. Our customers always understand their usage, costs, and the 93% savings we provide.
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
            Transform your business operations into effortless conversations. No APIs needed.
          </p>
          <div className="flex gap-4 justify-center">
            <Button 
              onClick={() => navigate('/pricing')}
              variant="executive"
            >
              Start Free Trial
            </Button>
            <Button 
              onClick={() => navigate('/how-it-works')}
              variant="refined"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}

export default AboutPage;