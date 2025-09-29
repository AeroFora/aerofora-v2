import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import SEO from '../../components/SEO';
import UnifiedHeader from '../../components/layout/UnifiedHeader';
import MarketingFooter from '../../components/layout/MarketingFooter';

const TermsOfService: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-aerofora-cream via-white to-aerofora-beige/30">
      <SEO 
        title="Terms of Service | AeroFora"
        description="AeroFora Terms of Service - AI-powered business operating system terms and conditions"
      />
      
      <UnifiedHeader variant="full" />
      
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-3xl font-playfair text-aerofora-black">
              Terms of Service
            </CardTitle>
            <p className="text-aerofora-slate-blue">
              Last Updated: {new Date().toLocaleDateString()} | Version 3.0
            </p>
          </CardHeader>
          <CardContent className="prose prose-lg max-w-none">
            <div className="space-y-6">
              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">CRITICAL NOTICE - BINDING LEGAL AGREEMENT</h2>
                <p className="text-gray-700 font-bold mb-3">
                  THESE TERMS CONTAIN A BINDING ARBITRATION AGREEMENT AND CLASS ACTION WAIVER. 
                  THEY AFFECT YOUR LEGAL RIGHTS. PLEASE READ CAREFULLY.
                </p>
                <p className="text-gray-700 font-semibold mb-2">BETA SERVICE WARNING:</p>
                <p className="text-gray-700">
                  AeroFora is an EXPERIMENTAL BETA SERVICE. Features may change without notice, 
                  data loss is expected, service interruptions are common, and the entire service 
                  may be discontinued at any time. USE ENTIRELY AT YOUR OWN RISK. We strongly 
                  recommend maintaining independent backups and not relying on AeroFora for 
                  mission-critical operations.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">1. ACCEPTANCE OF TERMS</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  By accessing, using, or subscribing to AeroFora AI Business Operating System ("Service," "Platform," or "AeroFora"), 
                  operated by Daniel Thiesse d/b/a AeroFora (soon to be AeroFora LLC) ("Company," "we," "us," or "our"), 
                  you ("User," "you," or "your") agree to be legally bound by these Terms of Service ("Terms") and all 
                  terms incorporated by reference.
                </p>
                <p className="text-gray-700 font-bold">
                  IF YOU DO NOT AGREE TO ALL OF THESE TERMS, DO NOT USE THE SERVICE. 
                  YOUR USE OF THE SERVICE CONSTITUTES ACCEPTANCE OF ALL TERMS, INCLUDING 
                  FUTURE MODIFICATIONS.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">2. SERVICE DESCRIPTION</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  AeroFora is an experimental AI-powered software platform that provides artificial intelligence 
                  agents designed to assist with business operations. The Service includes but is not limited to:
                </p>
                <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                  <li>AI agents for various business functions (CEO, Finance, Client Management, Operations, Marketing, Sales, Analytics)</li>
                  <li>Natural language processing interfaces</li>
                  <li>Document processing and analysis</li>
                  <li>Automated workflow suggestions</li>
                  <li>Business intelligence reporting</li>
                  <li>Third-party integrations</li>
                </ul>
                <p className="text-gray-700 font-bold mt-3">
                  THE SERVICE IS A TOOL ONLY. IT DOES NOT REPLACE HUMAN JUDGMENT, 
                  PROFESSIONAL ADVICE, OR LEGAL COMPLIANCE OBLIGATIONS.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">3. CRITICAL DISCLAIMERS AND ASSUMPTION OF RISK</h2>
                
                <h3 className="font-bold text-aerofora-black mb-2">NO WARRANTIES OR GUARANTEES</h3>
                <p className="text-gray-700 mb-2">
                  THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT ANY WARRANTIES OF ANY KIND. 
                  We expressly disclaim all warranties, whether express, implied, statutory, or otherwise, including:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
                  <li>Implied warranties of merchantability, fitness for a particular purpose, and non-infringement</li>
                  <li>Warranties that the Service will meet your requirements or achieve any intended results</li>
                  <li>Warranties of accuracy, reliability, correctness, or completeness of any information</li>
                  <li>Warranties that the Service will be uninterrupted, timely, secure, or error-free</li>
                  <li>Warranties that defects will be corrected</li>
                </ul>

                <h3 className="font-bold text-aerofora-black mb-2">AI-SPECIFIC DISCLAIMERS</h3>
                <p className="text-gray-700 font-semibold mb-2">YOU ACKNOWLEDGE AND ACCEPT THAT:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
                  <li><strong>AI Hallucinations:</strong> AI systems can and will generate false, misleading, or completely fabricated information</li>
                  <li><strong>Errors Are Expected:</strong> AI will make mathematical errors, logical mistakes, and provide incorrect recommendations</li>
                  <li><strong>No Verification:</strong> We do not verify AI outputs for accuracy, legality, or appropriateness</li>
                  <li><strong>Data Loss:</strong> AI may corrupt, lose, or irreversibly damage your data</li>
                  <li><strong>Unpredictability:</strong> AI behavior can be unpredictable and may change without notice</li>
                  <li><strong>No Human Review:</strong> AI outputs are not reviewed by humans before delivery</li>
                  <li><strong>Biases:</strong> AI may exhibit biases that could lead to discriminatory or inappropriate outputs</li>
                </ul>

                <h3 className="font-bold text-aerofora-black mb-2">BUSINESS RISK DISCLAIMER</h3>
                <p className="text-gray-700 mb-2">BY USING AEROFORA, YOU ACKNOWLEDGE:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
                  <li>The Service DOES NOT guarantee business improvement, increased profits, or any specific outcomes</li>
                  <li>All ROI claims, cost savings, and efficiency estimates are hypothetical examples only</li>
                  <li>You may experience business losses, decreased efficiency, or negative outcomes</li>
                  <li>The Service may provide recommendations that harm your business if followed</li>
                  <li>We are NOT responsible for any business decisions you make</li>
                  <li>The Service is NOT a replacement for professional judgment</li>
                </ul>

                <h3 className="font-bold text-aerofora-black mb-2">NOT PROFESSIONAL ADVICE</h3>
                <p className="text-gray-700 font-semibold mb-1">AEROFORA DOES NOT PROVIDE:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Legal advice or services</li>
                  <li>Financial, investment, or tax advice</li>
                  <li>Medical or healthcare guidance</li>
                  <li>Certified accounting services</li>
                  <li>Licensed professional services of any kind</li>
                </ul>
                <p className="text-gray-700 font-bold mt-2">
                  ALWAYS CONSULT QUALIFIED PROFESSIONALS FOR IMPORTANT DECISIONS.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">4. LIMITATION OF LIABILITY</h2>
                
                <h3 className="font-bold text-aerofora-black mb-2">MAXIMUM LIABILITY CAP</h3>
                <p className="text-gray-700 mb-2">
                  TO THE MAXIMUM EXTENT PERMITTED BY LAW, AEROFORA'S TOTAL CUMULATIVE LIABILITY 
                  FOR ANY AND ALL CLAIMS SHALL NOT EXCEED:
                </p>
                <p className="text-gray-700 font-bold">THE LESSER OF:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 mt-1 mb-2">
                  <li>The total fees you paid to AeroFora in the three (3) months preceding the claim; OR</li>
                  <li>One Hundred Dollars ($100.00)</li>
                </ul>
                <p className="text-gray-700 font-bold mb-4">
                  FOR FREE TRIAL USERS: Maximum liability is Ten Dollars ($10.00)
                </p>

                <h3 className="font-bold text-aerofora-black mb-2">EXCLUDED DAMAGES</h3>
                <p className="text-gray-700 font-semibold mb-2">AEROFORA SHALL NOT BE LIABLE FOR:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
                  <li>Indirect, incidental, special, consequential, exemplary, or punitive damages</li>
                  <li>Lost profits, revenue, data, goodwill, or business opportunities</li>
                  <li>Business interruption or loss of use</li>
                  <li>Costs of substitute services</li>
                  <li>Emotional distress or mental anguish</li>
                  <li>Any damages based on AI errors or outputs</li>
                  <li>Third-party claims against you</li>
                  <li>Regulatory fines or penalties</li>
                  <li>Tax liabilities or audit consequences</li>
                  <li>Data breaches or security incidents beyond our maximum liability cap</li>
                </ul>

                <h3 className="font-bold text-aerofora-black mb-2">SPECIFIC SCENARIO CAPS</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
                  <li><strong>AI Errors:</strong> Maximum liability equals tokens used in the specific transaction</li>
                  <li><strong>Data Loss:</strong> Maximum liability equals one month's subscription fee</li>
                  <li><strong>Security Breaches:</strong> Maximum liability of $1,000 per user, $10,000 per incident</li>
                  <li><strong>Service Outages:</strong> Pro-rated service credits only, no cash refunds</li>
                </ul>

                <p className="text-gray-700 font-bold">
                  THESE LIMITATIONS ARE AN ESSENTIAL ELEMENT OF OUR AGREEMENT. 
                  WE WOULD NOT PROVIDE THE SERVICE WITHOUT THEM.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">5. COMPREHENSIVE INDEMNIFICATION</h2>
                
                <h3 className="font-bold text-aerofora-black mb-2">YOUR INDEMNIFICATION OBLIGATIONS</h3>
                <p className="text-gray-700 mb-2">
                  YOU AGREE TO DEFEND, INDEMNIFY, AND HOLD HARMLESS AeroFora, Daniel Thiesse personally, 
                  and any future officers, directors, employees, contractors, agents, investors, affiliates, 
                  and suppliers from and against ANY AND ALL:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 mb-3">
                  <li>Claims, demands, actions, suits, proceedings</li>
                  <li>Damages, liabilities, obligations, losses</li>
                  <li>Costs, expenses, attorneys' fees, court costs</li>
                  <li>Settlements, judgments, fines, penalties</li>
                  <li>Whether actual, alleged, or potential</li>
                </ul>
                <p className="text-gray-700 font-semibold mb-2">ARISING FROM OR RELATED TO:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Your use or misuse of the Service</li>
                  <li>Your violation of these Terms</li>
                  <li>Your violation of any laws or regulations</li>
                  <li>Your violation of third-party rights</li>
                  <li>Content you provide to or through the Service</li>
                  <li>Actions taken based on AI outputs</li>
                  <li>Business decisions influenced by the Service</li>
                  <li>Tax consequences of using the Service</li>
                  <li>Employment actions based on AI suggestions</li>
                  <li>Claims by your customers, employees, or partners</li>
                  <li>Data breaches from your credentials</li>
                  <li>Your negligence or willful misconduct</li>
                  <li>Any other use of the Service</li>
                </ul>
                <p className="text-gray-700 font-bold mt-3">
                  This indemnification survives termination of these Terms.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">6. MANDATORY ARBITRATION AND CLASS ACTION WAIVER</h2>
                
                <h3 className="font-bold text-aerofora-black mb-2">BINDING ARBITRATION</h3>
                <p className="text-gray-700 mb-3">
                  ANY DISPUTE SHALL BE RESOLVED SOLELY BY BINDING INDIVIDUAL ARBITRATION under the 
                  American Arbitration Association's Commercial Arbitration Rules. Arbitration will be 
                  conducted in Texas. Judgment may be entered in any court.
                </p>
                
                <h3 className="font-bold text-aerofora-black mb-2">CLASS ACTION WAIVER</h3>
                <p className="text-gray-700 font-semibold mb-2">YOU WAIVE ANY RIGHT TO:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Jury trial</li>
                  <li>Class action participation</li>
                  <li>Representative actions</li>
                  <li>Private attorney general actions</li>
                  <li>Consolidated proceedings</li>
                  <li>Collective arbitrations</li>
                </ul>
                <p className="text-gray-700 font-bold mt-3">
                  ALL CLAIMS MUST BE BROUGHT INDIVIDUALLY.
                </p>
                
                <h3 className="font-medium text-aerofora-black mt-3 mb-1">Small Claims Exception</h3>
                <p className="text-gray-700">
                  Either party may bring individual claims in small claims court if within jurisdictional limits.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">7. INTELLECTUAL PROPERTY</h2>
                
                <h3 className="font-medium text-aerofora-black">Our Property</h3>
                <p className="text-gray-700">
                  AeroFora owns all rights in the Service, including:
                </p>
                <ul className="list-disc list-inside text-gray-700 mt-1 space-y-1 mb-3">
                  <li>Software, code, algorithms</li>
                  <li>AI models and training data</li>
                  <li>Designs, logos, trademarks</li>
                  <li>Documentation and content</li>
                  <li>Trade secrets and know-how</li>
                </ul>
                
                <h3 className="font-medium text-aerofora-black">Your Content</h3>
                <p className="text-gray-700">
                  You retain ownership of content you provide but grant us a perpetual, irrevocable, 
                  worldwide, royalty-free license to:
                </p>
                <ul className="list-disc list-inside text-gray-700 mt-1 space-y-1 mb-3">
                  <li>Process your content through AI systems</li>
                  <li>Use anonymized data to improve our services</li>
                  <li>Store and backup your content</li>
                  <li>Create derivative works for service provision</li>
                </ul>
                
                <h3 className="font-medium text-aerofora-black">Feedback</h3>
                <p className="text-gray-700">
                  Any feedback, suggestions, or ideas you provide become our property without 
                  compensation to you.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">8. PAYMENT TERMS</h2>
                
                <h3 className="font-medium text-aerofora-black">Subscription Fees</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 mb-3">
                  <li>Fees are non-refundable except as required by law</li>
                  <li>We may change prices with 30 days' notice</li>
                  <li>You're responsible for all taxes</li>
                  <li>Failed payments may result in immediate termination</li>
                </ul>
                
                <h3 className="font-medium text-aerofora-black">Free Trials</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 mb-3">
                  <li>Credit card required to prevent abuse</li>
                  <li>Automatic conversion to paid unless cancelled</li>
                  <li>No guarantee of trial availability</li>
                  <li>We may terminate trials at any time</li>
                </ul>
                
                <h3 className="font-medium text-aerofora-black">Refund Limitations</h3>
                <p className="text-gray-700">Maximum refunds:</p>
                <ul className="list-disc list-inside text-gray-700 mt-1 space-y-1">
                  <li>Monthly plans: Current month only if cancelled within 7 days</li>
                  <li>Annual plans: Pro-rated unused months, 10% processing fee</li>
                  <li>Token packs: No refunds after any usage</li>
                  <li>All refunds at our sole discretion</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">9. PROHIBITED USES</h2>
                <p className="text-gray-700 mb-2">You shall not:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Violate any laws or regulations</li>
                  <li>Infringe intellectual property rights</li>
                  <li>Transmit malicious code</li>
                  <li>Attempt to breach security</li>
                  <li>Reverse engineer the Service</li>
                  <li>Resell or sublicense access</li>
                  <li>Use for illegal purposes</li>
                  <li>Harass or harm others</li>
                  <li>Manipulate AI for harmful outputs</li>
                  <li>Exceed usage limitations</li>
                  <li>Share login credentials</li>
                  <li>Circumvent billing</li>
                  <li>Create derivative works</li>
                  <li>Compete with AeroFora using our Service</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">10. ACCOUNT TERMINATION</h2>
                
                <h3 className="font-medium text-aerofora-black">Termination by You</h3>
                <p className="text-gray-700 mb-3">
                  Cancel anytime through account settings. No refunds for partial periods.
                </p>
                
                <h3 className="font-medium text-aerofora-black">Termination by Us</h3>
                <p className="text-gray-700 mb-1">We may terminate immediately for:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 mb-3">
                  <li>Terms violation</li>
                  <li>Non-payment</li>
                  <li>Suspicious activity</li>
                  <li>Legal requirements</li>
                  <li>Our sole discretion with or without cause</li>
                </ul>
                
                <h3 className="font-medium text-aerofora-black">Effects of Termination</h3>
                <p className="text-gray-700">Upon termination:</p>
                <ul className="list-disc list-inside text-gray-700 mt-1 space-y-1">
                  <li>Access ends immediately</li>
                  <li>Data may be deleted after 30 days</li>
                  <li>No refunds provided</li>
                  <li>Indemnification obligations continue</li>
                  <li>Unpaid fees become due</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">11. DATA AND PRIVACY</h2>
                
                <h3 className="font-medium text-aerofora-black">Privacy Policy</h3>
                <p className="text-gray-700 mb-3">
                  Our Privacy Policy is incorporated by reference and forms part of these Terms.
                </p>
                
                <h3 className="font-medium text-aerofora-black">Data Security</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 mb-3">
                  <li>We implement industry-standard security</li>
                  <li>No security is perfect</li>
                  <li>You assume all risks of data transmission</li>
                  <li>We're not liable for breaches beyond our liability cap</li>
                </ul>
                
                <h3 className="font-bold text-aerofora-black">BACKUPS</h3>
                <p className="text-gray-700 font-bold">
                  YOU ARE SOLELY RESPONSIBLE FOR BACKING UP YOUR DATA. 
                  WE ARE NOT LIABLE FOR DATA LOSS.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">12. THIRD-PARTY SERVICES</h2>
                
                <h3 className="font-medium text-aerofora-black">Third-Party Providers</h3>
                <p className="text-gray-700 mb-1">We use third parties including:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 mb-3">
                  <li>OpenAI, Anthropic, Perplexity (AI processing)</li>
                  <li>Stripe (payments)</li>
                  <li>Supabase (database)</li>
                  <li>Vercel (hosting)</li>
                </ul>
                
                <h3 className="font-medium text-aerofora-black">No Liability for Third Parties</h3>
                <p className="text-gray-700">We're not liable for third-party:</p>
                <ul className="list-disc list-inside text-gray-700 mt-1 space-y-1">
                  <li>Actions or omissions</li>
                  <li>Service interruptions</li>
                  <li>Data breaches</li>
                  <li>Terms violations</li>
                  <li>Any damages whatsoever</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">13. MODIFICATIONS</h2>
                <p className="text-gray-700 leading-relaxed">
                  We may modify these Terms anytime. Continued use constitutes acceptance. 
                  Material changes will be notified via email or Service notice, but we are 
                  not obligated to provide notice for all changes.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">14. MISCELLANEOUS</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                  <div>
                    <h3 className="font-medium text-gray-700">Entire Agreement</h3>
                    <p className="text-gray-700 text-sm">
                      These Terms constitute the entire agreement.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">Governing Law</h3>
                    <p className="text-gray-700 text-sm">
                      Governed by Texas law without conflicts.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">Venue</h3>
                    <p className="text-gray-700 text-sm">
                      Exclusive jurisdiction in Harris County, Texas.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">Severability</h3>
                    <p className="text-gray-700 text-sm">
                      Invalid provisions will be modified to be enforceable.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">No Waiver</h3>
                    <p className="text-gray-700 text-sm">
                      No waiver unless in writing signed by AeroFora.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">Assignment</h3>
                    <p className="text-gray-700 text-sm">
                      You cannot assign. We may assign freely.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">Force Majeure</h3>
                    <p className="text-gray-700 text-sm">
                      Not liable for circumstances beyond control.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">Statute of Limitations</h3>
                    <p className="text-gray-700 text-sm">
                      Claims must be brought within one (1) year.
                    </p>
                  </div>
                </div>
                
                <h3 className="font-medium text-gray-700 mb-1">Relationship</h3>
                <p className="text-gray-700 text-sm mb-3">
                  No partnership, joint venture, employment, or agency relationship created.
                </p>
                
                <h3 className="font-medium text-gray-700 mb-1">Survival</h3>
                <p className="text-gray-700 text-sm">
                  Provisions regarding liability, indemnification, arbitration, and IP survive termination.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">15. SPECIAL PROVISIONS</h2>
                
                <h3 className="font-medium text-aerofora-black">California Residents</h3>
                <p className="text-gray-700 mb-3">
                  Subject to California Consumer Privacy Act where applicable. 
                  Some limitations may not apply.
                </p>
                
                <h3 className="font-medium text-aerofora-black">EU Residents</h3>
                <p className="text-gray-700 mb-3">
                  Subject to GDPR. Some limitations subject to mandatory consumer protection laws.
                </p>
                
                <h3 className="font-medium text-aerofora-black">Minors</h3>
                <p className="text-gray-700">
                  Service not available to anyone under 18. 
                  We do not knowingly collect minor data.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-aerofora-black mb-3">16. CONTACT INFORMATION</h2>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-700 mb-2">
                    Legal Inquiries:
                  </p>
                  <p className="text-gray-700">
                    <strong>Email:</strong> legal@aerofora.com<br/>
                    <strong>Business:</strong> Daniel Thiesse d/b/a AeroFora<br/>
                    <strong>Location:</strong> Texas, United States<br/>
                    <strong>Website:</strong> https://aerofora.com
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-aerofora-black mb-3">FINAL ACKNOWLEDGMENT</h2>
                <p className="text-gray-700 font-bold mb-2">
                  BY USING AEROFORA, YOU ACKNOWLEDGE THAT YOU HAVE READ, UNDERSTOOD, 
                  AND AGREE TO BE BOUND BY THESE TERMS OF SERVICE.
                </p>
                <p className="text-gray-700 font-semibold mb-2">
                  YOU SPECIFICALLY ACKNOWLEDGE:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>The Service is experimental and may fail completely</li>
                  <li>AI outputs are unreliable and should not be trusted</li>
                  <li>You waive substantial legal rights</li>
                  <li>Our liability is strictly limited to $100 or less</li>
                  <li>You must indemnify us for any claims</li>
                  <li>You cannot bring class actions</li>
                  <li>Disputes must go to arbitration</li>
                  <li>Your data may be lost or exposed</li>
                  <li>We make no guarantees about business results</li>
                  <li>You use the Service entirely at your own risk</li>
                </ul>
                <p className="text-gray-700 font-bold mt-3">
                  IF YOU DO NOT ACCEPT THESE TERMS, DO NOT USE AEROFORA.
                </p>
              </section>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <MarketingFooter />
    </div>
  );
};

export default TermsOfService;