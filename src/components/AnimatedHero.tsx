import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';

interface AnimatedHeroProps {
  badge?: string;
  title: string;
  subtitle?: string;
  primaryCTA?: {
    text: string;
    action: () => void;
  };
  secondaryCTA?: {
    text: string;
    action: () => void;
  };
}

export default function AnimatedHero({ badge, title, subtitle, primaryCTA, secondaryCTA }: AnimatedHeroProps) {
  const navigate = useNavigate();
  
  // Stagger children animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  };
  
  const floatingCardVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -5 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
        delay: 0.8
      }
    }
  };

  return (
    <section className="min-h-screen flex items-center relative bg-paper-white">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-paper-white via-warm-white/30 to-paper-white" />
      
      {/* Animated background pattern */}
      <motion.div 
        className="absolute inset-0 opacity-[0.02]"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(26,26,26,0.03) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}
      />
      
      {/* Main content container */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-8 lg:px-12">
        <div className="grid lg:grid-cols-[2fr_1fr] gap-20 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {badge && (
              <motion.div variants={itemVariants}>
                <span className="inline-block text-[11px] font-medium text-warm-gray uppercase tracking-[0.2em] mb-12 
                               border border-refined-gray px-4 py-2 rounded-full">
                  {badge}
                </span>
              </motion.div>
            )}
            
            <motion.h1 
              variants={itemVariants}
              className="font-playfair font-light text-[clamp(72px,8vw,120px)] leading-[0.85] text-ink-black mb-12 tracking-[-0.03em]"
              dangerouslySetInnerHTML={{ __html: title }}
            />
            
            {subtitle && (
              <motion.p 
                variants={itemVariants}
                className="text-[21px] leading-[1.5] text-charcoal/80 max-w-[600px] mb-12 font-light tracking-wide"
              >
                {subtitle}
              </motion.p>
            )}
            
            <motion.div 
              variants={itemVariants}
              className="mb-12"
            >
              <div className="bg-gradient-to-r from-warm-white to-paper-white border-l-4 border-coastal-terracotta rounded-lg p-8 max-w-[600px] shadow-md">
                <p className="text-[12px] font-medium text-coastal-terracotta uppercase tracking-wider mb-3">
                  The Fundamental Difference
                </p>
                <p className="text-[19px] leading-[1.6] text-ink-black font-light">
                  Unlike tools that force you into their workflows, AeroFora 
                  <span className="font-medium text-coastal-terracotta"> understands your unique business</span>. 
                </p>
                <p className="text-[17px] leading-[1.6] text-charcoal mt-4">
                  It observes patterns, anticipates needs, and 
                  <span className="font-medium text-ink-black"> grows more valuable every day</span>—becoming 
                  an irreplaceable partner that knows your operations as well as you do.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-6"
            >
              {primaryCTA && (
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button 
                    onClick={primaryCTA.action}
                    variant="executive"
                    className="px-10 py-5 text-[17px] font-medium tracking-wide shadow-lg hover:shadow-xl 
                             transition-all duration-300 rounded-lg"
                  >
                    {primaryCTA.text}
                  </Button>
                </motion.div>
              )}
              
              {secondaryCTA && (
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button 
                    onClick={secondaryCTA.action}
                    variant="ghost"
                    className="px-10 py-5 text-[17px] text-charcoal border-2 border-refined-gray 
                             hover:bg-warm-white hover:border-charcoal/20 rounded-lg transition-all duration-300"
                  >
                    {secondaryCTA.text}
                  </Button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
          
          {/* Right Visual - Floating glass cards */}
          <div className="hidden lg:block relative h-[600px]">
            {/* Top card */}
            <motion.div
              variants={floatingCardVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ y: -5 }}
              className="absolute top-0 right-10 w-[240px] bg-white/90 backdrop-blur-md border border-refined-gray 
                       rounded-2xl p-6 shadow-xl z-10"
            >
              <div className="text-[12px] text-warm-gray uppercase tracking-wider mb-2">Replace</div>
              <div className="text-[40px] font-playfair font-light text-ink-black mb-1">15+</div>
              <div className="text-[14px] text-charcoal/60">Business Tools</div>
            </motion.div>
            
            {/* Middle card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              whileHover={{ y: -5 }}
              className="absolute top-[180px] right-0 w-[260px] bg-white/90 backdrop-blur-md border border-refined-gray 
                       rounded-2xl p-7 shadow-xl z-20"
            >
              <div className="text-[12px] text-warm-gray uppercase tracking-wider mb-2">With Just</div>
              <div className="text-[44px] font-playfair font-light text-coastal-terracotta mb-1">One</div>
              <div className="text-[14px] text-charcoal/60">Intelligent Platform</div>
            </motion.div>
            
            {/* Bottom card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="absolute bottom-20 right-20 w-[220px] bg-warm-white/90 backdrop-blur-sm border border-refined-gray 
                       rounded-2xl p-5 shadow-lg z-10"
            >
              <div className="text-[12px] text-warm-gray uppercase tracking-wider mb-2">Through</div>
              <div className="text-[32px] font-playfair font-light text-ink-black">Natural</div>
              <div className="text-[14px] text-charcoal/60">Language</div>
            </motion.div>
            
            {/* Background decorative element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] opacity-5">
              <div className="w-full h-full rounded-full border-2 border-coastal-terracotta" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-[30px] h-[50px] border-2 border-refined-gray rounded-full flex justify-center">
          <div className="w-1 h-2 bg-charcoal/40 rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  );
}