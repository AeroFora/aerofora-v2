import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import SEO from '../../components/SEO';
import UnifiedHeader from '../../components/layout/UnifiedHeader';
import MarketingFooter from '../../components/layout/MarketingFooter';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-aerofora-cream via-white to-aerofora-beige/30">
      <SEO 
        title="Privacy Policy | AeroFora"
        description="AeroFora Privacy Policy - How we collect, use, and protect your data in our AI business platform"
      />
      
      <UnifiedHeader variant="full" />
      
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-3xl font-playfair text-aerofora-black">
              Privacy Policy
            </CardTitle>
            <p className="text-aerofora-slate-blue">
              Last Updated: {new Date().toLocaleDateString()} | Version 3.0
            </p>
          </CardHeader>
          <CardContent className="prose prose-lg max-w-none">
            <div className="space-y-6">
              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">IMPORTANT PRIVACY DISCLAIMERS</h2>
                <p className="text-gray-700 leading-relaxed font-bold mb-3">
                  BY USING AEROFORA, YOU ACKNOWLEDGE AND ACCEPT PRIVACY RISKS
                </p>
                
                <h3 className="font-semibold text-aerofora-black mt-4">No Guarantee of Privacy or Security</h3>
                <p className="text-gray-700 leading-relaxed mb-2">
                  We cannot and do not guarantee absolute privacy or security. Despite implementing industry-standard measures:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Data breaches can and may occur</li>
                  <li>Technical errors may expose your data</li>
                  <li>Government entities may demand access to your data</li>
                  <li>Third-party services we use may be compromised</li>
                </ul>
                
                <h3 className="font-semibold text-aerofora-black mt-4">AI Processing Risks</h3>
                <p className="text-gray-700 leading-relaxed mb-2">
                  By using our AI features, you acknowledge that:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>AI may memorize and reproduce confidential data unexpectedly</li>
                  <li>Cross-contamination between user accounts is possible</li>
                  <li>AI processing cannot be fully reversed or deleted</li>
                  <li>AI may generate outputs containing other users' information</li>
                </ul>
                
                <h3 className="font-semibold text-aerofora-black mt-4">Complete Assumption of Risk</h3>
                <p className="text-gray-700 leading-relaxed">
                  You assume ALL risks associated with providing data to our Service, including loss of privacy, 
                  public exposure of confidential information, regulatory non-compliance, competitive disadvantage, 
                  identity theft, and reputational damage.
                </p>
                
                <p className="text-gray-700 font-bold mt-4">
                  By using AeroFora, you expressly waive and release us from ANY AND ALL liability related to 
                  privacy violations, data breaches, unauthorized access, or any other privacy-related damages.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">1. Information We Collect</h2>
                
                <h3 className="font-medium text-aerofora-black mt-4">Personal Information</h3>
                <p className="text-gray-700 leading-relaxed">
                  When you use AeroFora, we collect information you provide directly:
                </p>
                <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                  <li>Account information (name, email address, password)</li>
                  <li>Organization details (company name, industry, size)</li>
                  <li>Payment information (processed securely through Stripe)</li>
                  <li>Profile and preference settings</li>
                </ul>

                <h3 className="font-medium text-aerofora-black mt-4">Business Data</h3>
                <p className="text-gray-700 leading-relaxed">
                  To provide our AI agent services, we process:
                </p>
                <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                  <li>Documents you upload for analysis</li>
                  <li>Client and contact information you enter</li>
                  <li>Communication templates and campaigns</li>
                  <li>Financial data for reporting and analysis</li>
                  <li>Business metrics and performance data</li>
                </ul>

                <h3 className="font-medium text-aerofora-black mt-4">Usage Information</h3>
                <p className="text-gray-700 leading-relaxed">
                  We automatically collect:
                </p>
                <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                  <li>Log data (IP address, browser type, pages visited)</li>
                  <li>AI token usage and feature interactions</li>
                  <li>Performance and error data</li>
                  <li>Device and browser information</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">2. How We Use Your Information</h2>
                
                <h3 className="font-medium text-aerofora-black mt-4">Service Provision</h3>
                <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                  <li>Operating and maintaining your account</li>
                  <li>Processing documents through our AI agents</li>
                  <li>Generating business insights and recommendations</li>
                  <li>Automating communication and workflows</li>
                  <li>Providing customer support</li>
                </ul>

                <h3 className="font-medium text-aerofora-black mt-4">Business Operations</h3>
                <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                  <li>Processing payments and managing subscriptions</li>
                  <li>Monitoring service performance and security</li>
                  <li>Analyzing usage patterns to improve our service</li>
                  <li>Sending important service updates and notifications</li>
                </ul>

                <h3 className="font-medium text-aerofora-black mt-4">Third-Party AI Processing</h3>
                <p className="text-gray-700 leading-relaxed font-semibold">
                  YOUR DATA IS PROCESSED BY THIRD-PARTY AI PROVIDERS
                </p>
                <p className="text-gray-700 leading-relaxed mt-2">
                  ALL data you provide is processed through third-party AI services including OpenAI, Anthropic, and Perplexity. 
                  We have NO CONTROL over how these providers use your data.
                </p>
                <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                  <li>OpenAI, Anthropic, and other providers MAY use your data to train their models</li>
                  <li>We CANNOT prevent AI providers from using your data</li>
                  <li>We CANNOT delete your data from AI provider systems</li>
                  <li>Your data may be permanently embedded in third-party AI models</li>
                  <li>You cannot opt out while using AeroFora</li>
                </ul>
                <p className="text-gray-700 font-bold mt-3">
                  By using AeroFora, you accept that third-party AI providers will process your data 
                  according to their own policies, which we do not control.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">3. Data Collection Practices</h2>
                
                <h3 className="font-medium text-aerofora-black">Comprehensive Monitoring</h3>
                <p className="text-gray-700 leading-relaxed">
                  We collect and monitor all activity on our platform including:
                </p>
                <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                  <li>Every interaction with our service</li>
                  <li>Time spent on each feature</li>
                  <li>Draft content, even if never saved</li>
                  <li>Browser fingerprinting for identification</li>
                  <li>Behavioral patterns and usage analytics</li>
                </ul>
                
                <h3 className="font-medium text-aerofora-black mt-4">Third-Party Data</h3>
                <p className="text-gray-700 leading-relaxed">
                  We may obtain information about you from public records, social media, 
                  marketing partners, and other users who mention you.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">4. Information Sharing and Disclosure</h2>
                
                <h3 className="font-medium text-aerofora-black mt-4">We Do Not Sell Your Data</h3>
                <p className="text-gray-700 leading-relaxed">
                  We do not sell, rent, or trade your personal or business information to third parties.
                </p>

                <h3 className="font-medium text-aerofora-black mt-4">Service Providers</h3>
                <p className="text-gray-700 leading-relaxed">
                  We share information with trusted service providers who help us operate our service:
                </p>
                <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                  <li><strong>AI Providers:</strong> OpenAI, Anthropic, Perplexity for AI processing</li>
                  <li><strong>Supabase:</strong> Database and authentication services</li>
                  <li><strong>Stripe:</strong> Payment processing</li>
                  <li><strong>Resend:</strong> Email delivery service</li>
                  <li><strong>Analytics:</strong> For service optimization</li>
                </ul>
                
                <h3 className="font-medium text-aerofora-black mt-4">Legal Disclosure</h3>
                <p className="text-gray-700 leading-relaxed">
                  We will disclose your information when required by law, court order, or government request. 
                  We may also disclose information to prevent suspected illegal activity or protect our rights.
                </p>
                
                <h3 className="font-medium text-aerofora-black mt-4">Business Transfers</h3>
                <p className="text-gray-700 leading-relaxed">
                  In any merger, acquisition, or sale of assets, your information is a transferable business asset. 
                  You consent to such transfers.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">5. Data Security</h2>
                <p className="text-gray-700 leading-relaxed">
                  We implement industry-standard security measures to protect your information:
                </p>
                <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                  <li>Data encryption in transit and at rest</li>
                  <li>Regular security audits and updates</li>
                  <li>Access controls and authentication</li>
                  <li>Secure cloud infrastructure</li>
                </ul>
                <p className="text-gray-700 font-bold mt-3">
                  SECURITY DISCLAIMER: No method of transmission over the Internet is 100% secure. 
                  We cannot guarantee absolute security. You transmit data at your own risk.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">6. Data Retention</h2>
                <p className="text-gray-700 leading-relaxed">
                  We retain your information for as long as needed to provide services:
                </p>
                <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                  <li>Data processed by AI providers may be retained forever in their systems</li>
                  <li>Deleted account data may persist in backups for up to 90 days</li>
                  <li>Financial records are retained for 7 years per legal requirements</li>
                  <li>Third parties we've shared data with may retain it permanently</li>
                </ul>
                <p className="text-gray-700 font-semibold mt-3">
                  Even when you request deletion, data may persist in AI models, backups, and third-party systems.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">7. Your Rights and Choices</h2>
                
                <h3 className="font-medium text-aerofora-black mt-4">Account Management</h3>
                <p className="text-gray-700 leading-relaxed">You can:</p>
                <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                  <li>Update your account information</li>
                  <li>Download your data</li>
                  <li>Delete your account (subject to limitations)</li>
                  <li>Control email notifications</li>
                </ul>
                
                <p className="text-gray-700 leading-relaxed mt-3">You CANNOT:</p>
                <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                  <li>Opt out of third-party AI processing</li>
                  <li>Prevent data sharing necessary for service operation</li>
                  <li>Demand complete data deletion from AI systems</li>
                  <li>Control how third parties use shared data</li>
                </ul>

                <h3 className="font-medium text-aerofora-black mt-4">Regional Rights</h3>
                <p className="text-gray-700 leading-relaxed">
                  If you are in the EU (GDPR) or California (CCPA), you have additional rights including 
                  access, rectification, erasure, and portability. Contact privacy@aerofora.com to exercise these rights.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">8. Cookies and Tracking</h2>
                <p className="text-gray-700 leading-relaxed">
                  We use cookies and tracking technologies for authentication, preferences, analytics, 
                  and security. Some tracking cannot be disabled. Using our Service constitutes consent 
                  to all tracking methods.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">9. International Data Transfers</h2>
                <p className="text-gray-700 leading-relaxed">
                  Your data will be transferred globally to any country where we or our partners operate, 
                  regardless of data protection laws. By using our Service, you consent to these transfers.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">10. Children's Privacy</h2>
                <p className="text-gray-700 leading-relaxed">
                  Our service is not intended for anyone under 18 years of age. We do not knowingly 
                  collect information from minors.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">11. Changes to This Policy</h2>
                <p className="text-gray-700 leading-relaxed">
                  We may modify this Privacy Policy at any time. Changes are effective immediately upon posting. 
                  Your continued use constitutes acceptance. Check regularly for updates.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">12. Release and Indemnification</h2>
                <p className="text-gray-700 leading-relaxed font-bold mb-2">
                  COMPLETE WAIVER OF LIABILITY:
                </p>
                <p className="text-gray-700 leading-relaxed">
                  By using AeroFora, you WAIVE ALL CLAIMS against us for privacy violations, data breaches, 
                  unauthorized access, or any damages. You RELEASE us from ALL LIABILITY and agree to INDEMNIFY 
                  us against any third-party claims. Our maximum liability is $100 or fees paid in last 3 months, 
                  whichever is less.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">13. Dispute Resolution</h2>
                <p className="text-gray-700 leading-relaxed font-semibold">MANDATORY BINDING ARBITRATION:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>ALL disputes must be resolved through binding individual arbitration</li>
                  <li>You WAIVE your right to jury trial</li>
                  <li>You CANNOT bring class actions or representative proceedings</li>
                  <li>Arbitration will be conducted by AAA under commercial rules</li>
                  <li>Arbitration will occur in Texas</li>
                  <li>Texas law governs without regard to conflict of laws</li>
                  <li>You must bring claims within ONE YEAR or they are forever barred</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">14. Contact Information</h2>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-700">
                    If you have questions about this Privacy Policy or our data practices, please contact us:
                  </p>
                  <p className="mt-2 text-gray-700">
                    <strong>Email:</strong> privacy@aerofora.com<br/>
                    <strong>Data Protection Officer:</strong> Daniel Thiesse<br/>
                    <strong>Business:</strong> Daniel Thiesse d/b/a AeroFora<br/>
                    <strong>Location:</strong> Texas, United States<br/>
                    <strong>Website:</strong> https://aerofora.com
                  </p>
                  <p className="mt-3 text-sm text-gray-600">
                    For GDPR or CCPA requests, please clearly state your request type and provide verification of your identity.
                  </p>
                </div>
              </section>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <MarketingFooter />
    </div>
  );
};

export default PrivacyPolicy;