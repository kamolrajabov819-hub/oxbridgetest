import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { CountUp } from '@/components/animations/CountUp';
import { GraduationCap, Users, Globe, Award, Sparkles } from 'lucide-react';

interface Stat {
  value: number;
  suffix?: string;
  labelKey: string;
  icon: React.ReactNode;
}

const stats: Stat[] = [
  {
    value: 16,
    labelKey: 'stats.yearsExcellence',
    icon: <GraduationCap className="w-7 h-7" />,
  },
  {
    value: 98,
    suffix: '%',
    labelKey: 'stats.universityAcceptance',
    icon: <Award className="w-7 h-7" />,
  },
  {
    value: 42,
    labelKey: 'stats.nationalities',
    icon: <Globe className="w-7 h-7" />,
  },
  {
    value: 850,
    suffix: '+',
    labelKey: 'stats.students',
    icon: <Users className="w-7 h-7" />,
  },
];

// Animated counter card with premium styling
const StatCard = ({ stat, index }: { stat: Stat; index: number }) => {
  const { t } = useTranslation();
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  // Fallback labels if translation keys don't exist
  const fallbackLabels: Record<string, string> = {
    'stats.yearsExcellence': 'Years of Excellence',
    'stats.universityAcceptance': 'University Acceptance',
    'stats.nationalities': 'Nationalities',
    'stats.students': 'Students',
  };

  const label = t(stat.labelKey) !== stat.labelKey ? t(stat.labelKey) : fallbackLabels[stat.labelKey];

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ 
        duration: 0.7, 
        delay: index * 0.15,
        ease: [0.215, 0.61, 0.355, 1]
      }}
      whileHover={{ 
        y: -8, 
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
      className="group relative"
    >
      {/* Card with premium glass effect */}
      <div className="relative p-8 rounded-2xl bg-neutral-white/80 backdrop-blur-sm border border-neutral-200/50 shadow-soft hover:shadow-elevated transition-all duration-500 overflow-hidden">
        {/* Subtle gradient overlay on hover */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-accent-50/0 via-transparent to-primary-50/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />
        
        {/* Gold accent line */}
        <motion.div 
          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent-300 to-transparent"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: index * 0.15 + 0.3 }}
        />
        
        {/* Floating decoration */}
        <motion.div
          className="absolute -right-4 -top-4 w-20 h-20 rounded-full bg-accent-100/30 blur-2xl group-hover:bg-accent-200/40 transition-colors duration-500"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        
        <div className="relative z-10 text-center">
          {/* Icon with premium styling */}
          <motion.div 
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-50 to-accent-50 text-primary-600 mb-5 group-hover:from-accent-100 group-hover:to-primary-100 transition-all duration-300"
            whileHover={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 0.5 }}
          >
            {stat.icon}
          </motion.div>
          
          {/* Animated number */}
          <div className="font-serif text-4xl md:text-5xl font-semibold text-primary-600 mb-3">
            {isInView && (
              <CountUp 
                end={stat.value} 
                suffix={stat.suffix || ''} 
                duration={2000 + index * 200}
              />
            )}
          </div>
          
          {/* Single language label */}
          <p className="text-sm font-medium text-neutral-600">{label}</p>
        </div>
      </div>
    </motion.div>
  );
};

export const StatsSection = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-white via-neutral-50/50 to-neutral-white" />
      
      {/* Decorative elements */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 rounded-full bg-accent-100/20 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-primary-100/20 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.3, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          {/* Premium badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-50 border border-accent-200/50 mb-6"
          >
            <Award className="w-4 h-4 text-accent-500" />
            <span className="text-sm font-medium text-accent-700">{t('stats.trusted') || 'Trusted Worldwide'}</span>
          </motion.div>
          
          {/* Headline */}
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-600 mb-4">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="block"
            >
              {t('stats.headline') || 'Our Legacy of Excellence'}
            </motion.span>
          </h2>
          
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-neutral-500 max-w-xl mx-auto"
          >
            {t('stats.subtitle') || 'Our track record speaks to the transformative education we provide.'}
          </motion.p>
          
          {/* Elegant divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-8 mx-auto w-24 h-px bg-gradient-to-r from-transparent via-accent-300 to-transparent"
          />
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <StatCard key={stat.labelKey} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
