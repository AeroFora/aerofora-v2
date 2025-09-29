import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import SEO from '../components/SEO';
import MarketingFooter from '../components/layout/MarketingFooter';
import UnifiedHeader from '../components/layout/UnifiedHeader';
import ScrollReveal, { FadeIn } from '../components/ScrollReveal';

function PricingPage() {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [selectedTier, setSelectedTier] = useState('professional');
  const navigate = useNavigate();
  
  const handlePlanSelection = (tierId: string, interval: string) => {
    // Navigate to pricing for demo
    navigate('/pricing');
  };

  return (
    <div className="bg-paper-white min-h-screen">
      <SEO 
        title="Pricing - No APIs Needed | AeroFora"
        description="Starting at $29/month. Replace your entire business stack with one AI conversation. No APIs, no integrations - just bring your email, domain, and accounting. Save 93%."
        keywords="AI business operating system pricing, no API integration, native business tools, transparent AI pricing, SMB software replacement"
        url="https://aerofora.com/pricing"
      />
      
      <UnifiedHeader variant="full" />

      {/* Animated Hero Section */}
      <section className="relative bg-gradient-to-br from-paper-white to-warm-white py-32 px-8 lg:px-12 overflow-hidden">
        <motion.div 
          className="absolute inset-0 opacity-[0.02]"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2 }}
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(26,26,26,0.03) 1px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}
        />
        
        <motion.div 
          className="relative z-10 max-w-5xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <motion.p 
            className="text-[13px] font-medium text-warm-gray uppercase tracking-[0.2em] mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            NO APIS • NO INTEGRATIONS • JUST INTELLIGENCE
          </motion.p>
          
          <motion.h1 
            className="font-playfair font-light text-[clamp(60px,7vw,100px)] leading-[0.9] text-ink-black mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Simple, Transparent Pricing
            <span className="block text-coastal-terracotta">No Hidden Costs</span>
          </motion.h1>
          
          <motion.p 
            className="text-[21px] leading-[1.5] text-charcoal/80 max-w-[700px] mx-auto mb-16 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Starting at just $29/month. No API costs. No integration fees. Just bring your email, domain, and accounting system. Everything else is built native.
          </motion.p>
          
          {/* Animated value proposition */}
          <motion.div 
            className="bg-white/80 backdrop-blur-md border border-refined-gray rounded-2xl p-10 max-w-3xl mx-auto shadow-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
          >
            <p className="text-[20px] text-charcoal mb-4">
              <strong className="font-semibold">No APIs. No integrations. No IT team needed.</strong>
            </p>
            <p className="text-coastal-terracotta font-medium text-[18px]">
              Save 93% compared to traditional business tools
            </p>
          </motion.div>
        </motion.div>
      </section>
      
      {/* Billing Toggle & Pricing Cards */}
      <section className="py-24 px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <Tabs value={billingCycle} onValueChange={setBillingCycle} className="w-full outline-none focus:outline-none">
            <div className="max-w-4xl mx-auto mb-8">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 bg-white/60 backdrop-blur-sm rounded-full p-1 mb-12">
                <TabsTrigger 
                  value="monthly" 
                  className="rounded-full data-[state=active]:bg-coastal-terracotta data-[state=active]:text-white"
                >
                  Monthly
                </TabsTrigger>
                <TabsTrigger 
                  value="annual" 
                  className="rounded-full data-[state=active]:bg-coastal-terracotta data-[state=active]:text-white"
                >
                  Annual
                  <Badge className="ml-2 bg-green-100 text-green-800 text-xs">Save 20%</Badge>
                </TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="monthly" className="outline-none focus:outline-none">
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto outline-none focus:outline-none">
                
                {/* Starter Package */}
                <div 
                  onClick={() => setSelectedTier('starter')}
                  className={`bg-paper-white rounded-xl p-8 transition-all duration-300 cursor-pointer flex flex-col min-h-[550px] outline-none ${
                    selectedTier === 'starter' 
                      ? 'border-2 border-coastal-terracotta shadow-lg scale-105' 
                      : 'border border-refined-gray hover:border-slate-sophisticated hover:shadow-md'
                  }`}>
                  <div className="text-center mb-8">
                    <h3 className="font-playfair text-3xl text-ink-black">Starter</h3>
                    <p className="text-sm text-charcoal/60 mt-2">Perfect for small businesses</p>
                  </div>
                  
                  <div className="text-center mb-8 py-6 border-y border-refined-gray">
                    <div className="text-5xl font-playfair text-ink-black mb-3">
                      $29<span className="text-2xl text-charcoal/60">/mo</span>
                    </div>
                    <p className="text-coastal-terracotta font-semibold text-base mb-2">500K tokens/month</p>
                    <p className="text-charcoal/60 text-sm">No API costs • No integrations</p>
                  </div>

                  {/* Capabilities Included */}
                  <div className="flex-1 mb-6">
                    <h4 className="font-medium text-ink-black mb-4 text-sm uppercase tracking-wider">Everything You Need:</h4>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-coastal-terracotta mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">Complete business operations management</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-coastal-terracotta mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">Natural language interface</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-coastal-terracotta mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">Email, domain & accounting sync</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-coastal-terracotta mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">Replace 15+ business tools</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-coastal-terracotta mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">AI-powered support</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto space-y-3">
                    <Button
                      onClick={() => handlePlanSelection('starter', 'monthly')}
                      variant={selectedTier === 'starter' ? 'executive' : 'outline'}
                      className="w-full text-base py-5"
                    >
                      Start Free Trial
                    </Button>
                    
                    {/* Value Comparison */}
                    <div className="bg-green-50/50 rounded-lg p-3 text-center">
                      <p className="text-sm text-green-700 font-medium">Save $400+/mo vs traditional tools</p>
                      <p className="text-xs text-green-600 mt-1">93% cost reduction</p>
                    </div>
                  </div>
                </div>

                {/* Professional Package */}
                <div 
                  onClick={() => setSelectedTier('professional')}
                  className={`relative bg-paper-white rounded-xl p-8 transition-all duration-300 cursor-pointer flex flex-col min-h-[550px] outline-none ${
                    selectedTier === 'professional' 
                      ? 'border-2 border-coastal-terracotta shadow-lg scale-105' 
                      : 'border border-refined-gray hover:border-slate-sophisticated hover:shadow-md'
                  }`}>
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-coastal-terracotta text-white text-xs px-4 py-1 text-center">MOST POPULAR</Badge>
                  </div>
                  <div className="text-center mb-8 mt-2">
                    <h3 className="font-playfair text-3xl text-ink-black">Professional</h3>
                    <p className="text-sm text-charcoal/60 mt-2">For growing businesses</p>
                  </div>
                  
                  <div className="text-center mb-8 py-6 border-y border-refined-gray">
                    <div className="text-5xl font-playfair text-ink-black mb-3">
                      $79<span className="text-2xl text-charcoal/60">/mo</span>
                    </div>
                    <p className="text-coastal-terracotta font-semibold text-base mb-2">2M tokens/month</p>
                    <p className="text-charcoal/60 text-sm">Everything built native</p>
                  </div>

                  {/* All Capabilities */}
                  <div className="flex-1 mb-6">
                    <h4 className="font-medium text-ink-black mb-4 text-sm uppercase tracking-wider">Everything in Starter PLUS:</h4>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-coastal-terracotta mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">Advanced business intelligence</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-coastal-terracotta mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">Workflow automation</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-coastal-terracotta mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">Team collaboration</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-coastal-terracotta mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">Priority support</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-coastal-terracotta mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">4x more AI capacity</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto space-y-3">
                    <Button
                      onClick={() => handlePlanSelection('professional', 'monthly')}
                      variant="executive"
                      className="w-full text-base py-5"
                    >
                      Start Free Trial
                    </Button>
                    
                    {/* Value Comparison */}
                    <div className="bg-green-50/50 rounded-lg p-3 text-center">
                      <p className="text-sm text-green-700 font-medium">Replaces $1,200+/mo in tools</p>
                      <p className="text-xs text-green-600 mt-1">93% cost reduction</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="annual" className="outline-none focus:outline-none">
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto outline-none focus:outline-none">
                
                {/* Annual Starter Package */}
                <div 
                  onClick={() => setSelectedTier('starter')}
                  className={`bg-paper-white rounded-xl p-8 transition-all duration-300 cursor-pointer flex flex-col min-h-[550px] outline-none ${
                    selectedTier === 'starter' 
                      ? 'border-2 border-coastal-terracotta shadow-lg scale-105' 
                      : 'border border-refined-gray hover:border-slate-sophisticated hover:shadow-md'
                  }`}>
                  <div className="text-center mb-8">
                    <h3 className="font-playfair text-3xl text-ink-black">Starter</h3>
                    <p className="text-sm text-charcoal/60 mt-2">Perfect for small businesses</p>
                  </div>
                  
                  <div className="text-center mb-8 py-6 border-y border-refined-gray">
                    <div className="bg-green-50 rounded-lg px-3 py-1.5 mb-3 inline-block">
                      <p className="text-xs font-semibold text-green-700 uppercase tracking-wider">Save 20%</p>
                    </div>
                    <div className="text-5xl font-playfair text-ink-black mb-2">
                      $23<span className="text-2xl text-charcoal/60">/mo</span>
                    </div>
                    <p className="text-sm text-charcoal/60 line-through mb-3">$29/mo</p>
                    <p className="text-coastal-terracotta font-semibold text-base mb-2">500K tokens/month</p>
                    <p className="text-charcoal/60 text-sm mb-3">No API costs • No integrations</p>
                    <div className="bg-warm-white rounded-lg p-3 mt-3">
                      <p className="text-sm text-charcoal font-medium">Due today: $276</p>
                      <p className="text-xs text-charcoal/60">(Full year upfront)</p>
                    </div>
                  </div>

                  <div className="flex-1 mb-6">
                    <h4 className="font-medium text-ink-black mb-4 text-sm uppercase tracking-wider">Everything You Need:</h4>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-success-sage mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">Complete business operations management</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-success-sage mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">Natural language interface</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-success-sage mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">Email, domain & accounting sync</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-success-sage mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">Replace 15+ business tools</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto space-y-3">
                    <Button
                      onClick={() => handlePlanSelection('starter', 'annual')}
                      variant={selectedTier === 'starter' ? 'executive' : 'outline'}
                      className="w-full text-base py-5"
                    >
                      Start Free Trial
                    </Button>
                    
                    <div className="bg-green-50/50 rounded-lg p-3 text-center">
                      <p className="text-sm text-green-700 font-medium">Save $72/year vs monthly</p>
                    </div>
                  </div>
                </div>

                {/* Annual Professional Package */}
                <div 
                  onClick={() => setSelectedTier('professional')}
                  className={`relative bg-paper-white rounded-xl p-8 transition-all duration-300 cursor-pointer flex flex-col min-h-[550px] outline-none ${
                    selectedTier === 'professional' 
                      ? 'border-2 border-coastal-terracotta shadow-lg scale-105' 
                      : 'border border-refined-gray hover:border-slate-sophisticated hover:shadow-md'
                  }`}>
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-coastal-terracotta text-white text-xs px-4 py-1 text-center">MOST POPULAR</Badge>
                  </div>
                  <div className="text-center mb-8 mt-2">
                    <h3 className="font-playfair text-3xl text-ink-black">Professional</h3>
                    <p className="text-sm text-charcoal/60 mt-2">For growing businesses</p>
                  </div>
                  
                  <div className="text-center mb-8 py-6 border-y border-refined-gray">
                    <div className="bg-green-50 rounded-lg px-3 py-1.5 mb-3 inline-block">
                      <p className="text-xs font-semibold text-green-700 uppercase tracking-wider">Save 20%</p>
                    </div>
                    <div className="text-5xl font-playfair text-ink-black mb-2">
                      $63<span className="text-2xl text-charcoal/60">/mo</span>
                    </div>
                    <p className="text-sm text-charcoal/60 line-through mb-3">$79/mo</p>
                    <p className="text-coastal-terracotta font-semibold text-base mb-2">2M tokens/month</p>
                    <p className="text-charcoal/60 text-sm mb-3">Everything built native</p>
                    <div className="bg-warm-white rounded-lg p-3 mt-3">
                      <p className="text-sm text-charcoal font-medium">Due today: $756</p>
                      <p className="text-xs text-charcoal/60">(Full year upfront)</p>
                    </div>
                  </div>

                  <div className="flex-1 mb-6">
                    <h4 className="font-medium text-ink-black mb-4 text-sm uppercase tracking-wider">Everything in Starter PLUS:</h4>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-success-sage mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">Advanced business intelligence</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-success-sage mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">Workflow automation</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-success-sage mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">Team collaboration</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-success-sage mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-charcoal/80 text-sm">4x more AI capacity</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto space-y-3">
                    <Button
                      onClick={() => handlePlanSelection('professional', 'annual')}
                      variant="executive"
                      className="w-full text-base py-5"
                    >
                      Start Free Trial
                    </Button>
                    
                    <div className="bg-green-50/50 rounded-lg p-3 text-center">
                      <p className="text-sm text-green-700 font-medium">Save $192/year vs monthly</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
          
          {/* No APIs Notice */}
          <div className="mt-12 bg-warm-white/50 border-l-4 border-coastal-terracotta rounded-lg p-6">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-coastal-terracotta/10 rounded-full flex items-center justify-center">
                  <span className="text-coastal-terracotta text-sm font-bold">!</span>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-ink-black mb-2 uppercase tracking-wider">No APIs Required</h4>
                <p className="text-sm text-charcoal/80">
                  Just connect your email, domain, and accounting system. AeroFora handles everything else natively - no complex API integrations, no IT team needed. Save 93% compared to traditional business tools.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free Trial Banner */}
      <section className="py-16 px-8 lg:px-12 bg-paper-white">
        <div className="max-w-[1000px] mx-auto">
          <motion.div 
            className="bg-gradient-to-br from-warm-white to-paper-white border border-refined-gray rounded-2xl p-16 text-center shadow-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="font-playfair font-light text-[36px] text-ink-black mb-4">
              Try Before You Buy
            </h3>
            <p className="text-charcoal text-[18px] mb-10 font-light">
              Get 14 days of full access. Experience the power of native AI business operations.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                onClick={() => navigate('/pricing')}
                variant="executive"
                className="px-10 py-5 text-[17px]"
              >
                Start Free Trial
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-8 lg:px-12 bg-gradient-to-b from-white to-warm-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-coastal-terracotta uppercase tracking-wider mb-4">FAQ</p>
            <h2 className="font-playfair text-5xl text-ink-black mb-4">
              Got Questions?
            </h2>
            <p className="text-lg text-charcoal/70">We've got answers</p>
          </div>
          
          <div className="space-y-16">
            {/* The "What Is This?" Questions */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 bg-coastal-terracotta/10 rounded-full flex items-center justify-center">
                  <span className="text-coastal-terracotta font-bold">?</span>
                </div>
                <h3 className="text-sm font-bold text-charcoal uppercase tracking-wider">The Basics</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="group bg-white rounded-xl border border-refined-gray/50 p-6 hover:border-coastal-terracotta/30 hover:shadow-lg transition-all duration-300">
                  <h4 className="font-semibold text-lg text-ink-black mb-3 group-hover:text-coastal-terracotta transition-colors">
                    What exactly is AeroFora?
                  </h4>
                  <p className="text-charcoal/80">
                    AeroFora is an AI-powered business operating system. Instead of clicking through multiple tools, you manage everything through natural conversation. No APIs or integrations needed - everything is built native.
                  </p>
                </div>
                <div className="group bg-white rounded-xl border border-refined-gray/50 p-6 hover:border-coastal-terracotta/30 hover:shadow-lg transition-all duration-300">
                  <h4 className="font-semibold text-lg text-ink-black mb-3 group-hover:text-coastal-terracotta transition-colors">
                    Do I need technical skills?
                  </h4>
                  <p className="text-charcoal/80">
                    No. If you can send a text message, you can use AeroFora. Just type what you need in plain English. No IT team, no API keys, no complex setup.
                  </p>
                </div>
                <div className="group bg-white rounded-xl border border-refined-gray/50 p-6 hover:border-coastal-terracotta/30 hover:shadow-lg transition-all duration-300">
                  <h4 className="font-semibold text-lg text-ink-black mb-3 group-hover:text-coastal-terracotta transition-colors">
                    What do I need to get started?
                  </h4>
                  <p className="text-charcoal/80">
                    Just three things: your email, your domain, and your accounting system. AeroFora handles everything else natively. No APIs or integrations required.
                  </p>
                </div>
                <div className="group bg-white rounded-xl border border-refined-gray/50 p-6 hover:border-coastal-terracotta/30 hover:shadow-lg transition-all duration-300">
                  <h4 className="font-semibold text-lg text-ink-black mb-3 group-hover:text-coastal-terracotta transition-colors">
                    Which AI models power AeroFora?
                  </h4>
                  <p className="text-charcoal/80">
                    AeroFora uses a smart router with Gemini 1.5 Flash for simple queries (70%), Claude 3.5 Haiku for moderate complexity (25%), and Claude 3.5 Sonnet for complex tasks (5%). This delivers premium performance at 93% lower cost.
                  </p>
                </div>
              </div>
            </div>

            {/* Pricing Questions */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 bg-coastal-terracotta/10 rounded-full flex items-center justify-center">
                  <span className="text-coastal-terracotta font-bold">$</span>
                </div>
                <h3 className="text-sm font-bold text-charcoal uppercase tracking-wider">Pricing & Plans</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="group bg-white rounded-xl border border-refined-gray/50 p-6 hover:border-coastal-terracotta/30 hover:shadow-lg transition-all duration-300">
                  <h4 className="font-semibold text-lg text-ink-black mb-3 group-hover:text-coastal-terracotta transition-colors">
                    Which plan should I choose?
                  </h4>
                  <div className="text-charcoal/80 space-y-2">
                    <p><span className="font-semibold">Starter ($29):</span> Small businesses and startups needing core operations management</p>
                    <p><span className="font-semibold">Professional ($79):</span> Growing businesses needing advanced intelligence and automation</p>
                    <p className="pt-2 text-coastal-terracotta font-medium">Start with a 14-day trial to see what works for you.</p>
                  </div>
                </div>
                <div className="group bg-white rounded-xl border border-refined-gray/50 p-6 hover:border-coastal-terracotta/30 hover:shadow-lg transition-all duration-300">
                  <h4 className="font-semibold text-lg text-ink-black mb-3 group-hover:text-coastal-terracotta transition-colors">
                    What are tokens?
                  </h4>
                  <p className="text-charcoal/80">
                    Tokens measure your AI usage - think of them like minutes on a phone plan. Each tier includes a generous monthly allocation. Most users only use about half their tokens.
                  </p>
                </div>
                <div className="group bg-white rounded-xl border border-refined-gray/50 p-6 hover:border-coastal-terracotta/30 hover:shadow-lg transition-all duration-300">
                  <h4 className="font-semibold text-lg text-ink-black mb-3 group-hover:text-coastal-terracotta transition-colors">
                    Are there any hidden costs?
                  </h4>
                  <p className="text-charcoal/80">
                    No. Unlike traditional solutions that require API fees, integration costs, and IT support, AeroFora has one simple price. Everything is built native - no surprises.
                  </p>
                </div>
                <div className="group bg-white rounded-xl border border-refined-gray/50 p-6 hover:border-coastal-terracotta/30 hover:shadow-lg transition-all duration-300">
                  <h4 className="font-semibold text-lg text-ink-black mb-3 group-hover:text-coastal-terracotta transition-colors">
                    Can I change plans?
                  </h4>
                  <p className="text-charcoal/80">
                    Yes, upgrade anytime (prorated) and downgrade at your next billing cycle. No penalties for changing.
                  </p>
                </div>
              </div>
            </div>

            {/* Getting Started */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 bg-coastal-terracotta/10 rounded-full flex items-center justify-center">
                  <span className="text-coastal-terracotta font-bold">→</span>
                </div>
                <h3 className="text-sm font-bold text-charcoal uppercase tracking-wider">Getting Started</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="group bg-white rounded-xl border border-refined-gray/50 p-6 hover:border-coastal-terracotta/30 hover:shadow-lg transition-all duration-300">
                  <h4 className="font-semibold text-lg text-ink-black mb-3 group-hover:text-coastal-terracotta transition-colors">
                    How long does setup take?
                  </h4>
                  <p className="text-charcoal/80">
                    Most users are up and running in under 30 minutes. Connect your email, domain, and accounting system. Tell AeroFora about your business. Start working. No IT consultants needed.
                  </p>
                </div>
                <div className="group bg-white rounded-xl border border-refined-gray/50 p-6 hover:border-coastal-terracotta/30 hover:shadow-lg transition-all duration-300">
                  <h4 className="font-semibold text-lg text-ink-black mb-3 group-hover:text-coastal-terracotta transition-colors">
                    What support is available?
                  </h4>
                  <p className="text-charcoal/80">
                    AI-powered support is built right in - just ask AeroFora how to do something. Professional tier includes priority human support for complex questions.
                  </p>
                </div>
                <div className="group bg-white rounded-xl border border-refined-gray/50 p-6 hover:border-coastal-terracotta/30 hover:shadow-lg transition-all duration-300">
                  <h4 className="font-semibold text-lg text-ink-black mb-3 group-hover:text-coastal-terracotta transition-colors">
                    How does the free trial work?
                  </h4>
                  <p className="text-charcoal/80">
                    14 days of full access with 50K tokens included. No credit card required. Experience the power of native AI business operations risk-free.
                  </p>
                </div>
                <div className="group bg-white rounded-xl border border-refined-gray/50 p-6 hover:border-coastal-terracotta/30 hover:shadow-lg transition-all duration-300">
                  <h4 className="font-semibold text-lg text-ink-black mb-3 group-hover:text-coastal-terracotta transition-colors">
                    Is my data secure?
                  </h4>
                  <p className="text-charcoal/80">
                    Yes. Enterprise-grade encryption, SOC 2 infrastructure, and complete data isolation. Your business data is never used for AI training.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}

export default PricingPage;