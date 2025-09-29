import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface BentoItem {
  id: string;
  size: 'small' | 'medium' | 'large' | 'tall';
  title?: string;
  subtitle?: string;
  content: ReactNode;
  className?: string;
  gradient?: boolean;
}

interface BentoGridProps {
  items: BentoItem[];
}

export default function BentoGrid({ items }: BentoGridProps) {
  const getSizeClasses = (size: BentoItem['size']) => {
    switch (size) {
      case 'small':
        return 'col-span-1 row-span-1';
      case 'medium':
        return 'col-span-2 row-span-1';
      case 'large':
        return 'col-span-2 row-span-2';
      case 'tall':
        return 'col-span-1 row-span-2';
      default:
        return 'col-span-1 row-span-1';
    }
  };
  
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1]
      }
    })
  };
  
  const hoverVariants = {
    rest: { scale: 1 },
    hover: { 
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[200px]">
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          className={`${getSizeClasses(item.size)} ${item.className || ''}`}
          custom={index}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={cardVariants}
        >
          <motion.div
            className="h-full relative group"
            variants={hoverVariants}
            initial="rest"
            whileHover="hover"
          >
            <div className={`
              h-full p-6 rounded-2xl border transition-all duration-500 overflow-hidden
              ${item.gradient 
                ? 'bg-gradient-to-br from-paper-white to-warm-white border-transparent shadow-lg hover:shadow-2xl' 
                : 'bg-paper-white border-refined-gray hover:border-charcoal/20 hover:shadow-xl'
              }
            `}>
              {/* Hover gradient border effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-[-1px] rounded-2xl bg-gradient-to-br from-coastal-terracotta/20 to-transparent" />
              </div>
              
              {/* Content */}
              <div className="relative h-full flex flex-col">
                {item.title && (
                  <div className="mb-4">
                    <h3 className="font-playfair font-light text-[24px] text-ink-black mb-2">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p className="text-[14px] text-charcoal/60 font-light">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                )}
                
                <div className="flex-1">
                  {item.content}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

// Example content components for the grid
export const BentoStat = ({ value, label, trend }: { value: string; label: string; trend?: string }) => (
  <div className="flex flex-col justify-center h-full">
    <div className="text-[48px] font-playfair font-light text-ink-black leading-none mb-2">
      {value}
    </div>
    <div className="text-[13px] text-warm-gray uppercase tracking-wider">
      {label}
    </div>
    {trend && (
      <div className="text-[14px] text-coastal-terracotta mt-2">
        {trend}
      </div>
    )}
  </div>
);

export const BentoFeature = ({ icon, title, description }: { icon: ReactNode; title: string; description: string }) => (
  <div className="flex flex-col h-full">
    <div className="mb-4">{icon}</div>
    <h4 className="font-medium text-[18px] text-ink-black mb-2">{title}</h4>
    <p className="text-[14px] text-charcoal/70 leading-relaxed">{description}</p>
  </div>
);

export const BentoQuote = ({ quote, author, role }: { quote: string; author: string; role: string }) => (
  <div className="flex flex-col justify-center h-full">
    <blockquote className="text-[18px] text-charcoal/80 italic leading-relaxed mb-4 font-light">
      "{quote}"
    </blockquote>
    <div>
      <div className="text-[14px] text-ink-black font-medium">{author}</div>
      <div className="text-[12px] text-charcoal/60">{role}</div>
    </div>
  </div>
);

export const BentoVisual = ({ imageSrc, alt }: { imageSrc: string; alt: string }) => (
  <div className="h-full -m-8">
    <img 
      src={imageSrc} 
      alt={alt}
      className="w-full h-full object-cover rounded-2xl"
    />
  </div>
);

export const BentoList = ({ items, title }: { items: string[]; title?: string }) => (
  <div className="flex flex-col h-full">
    {title && (
      <h4 className="text-[13px] text-warm-gray uppercase tracking-wider mb-4">{title}</h4>
    )}
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2">
          <span className="inline-block w-1.5 h-1.5 bg-coastal-terracotta rounded-full mt-1.5 flex-shrink-0" />
          <span className="text-[14px] text-charcoal/80 leading-relaxed flex-1">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);