import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Phone, Mail, MessageCircle, ArrowRight, Sparkles, MapPin } from 'lucide-react';

// Animated particle effect
const FloatingOrb = ({ delay, size, x, y }: { delay: number; size: number; x: string; y: string }) => (
  <motion.div
    className="absolute rounded-full"
    style={{ 
      width: size, 
      height: size, 
      left: x, 
      top: y,
      background: 'radial-gradient(circle, rgba(212,168,75,0.15) 0%, transparent 70%)'
    }}
    animate={{
      scale: [1, 1.3, 1],
      opacity: [0.3, 0.6, 0.3],
      y: [0, -20, 0],
    }}
    transition={{
      duration: 6,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

export const FinalCTA = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  const secondaryOptions = [
    {
      icon: Phone,
      label: t('contact.callUs') || 'Call Us',
      description: '+998 71 234 56 78',
      href: 'tel:+998712345678',
    },
    {
      icon: Mail,
      label: t('contact.email') || 'Email Us',
      description: 'admissions@oxbridge.uz',
      href: 'mailto:admissions@oxbridge.uz',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      description: t('contact.quickQuestions') || 'Quick questions',
      href: 'https://wa.me/998901234567',
    },
  ];

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Premium dark gradient background */}
      <motion.div 
        className="absolute inset-0"
        style={{ y: backgroundY }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900" />
        
        {/* Subtle pattern overlay */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </motion.div>
      
      {/* Decorative orbs */}
      <FloatingOrb delay={0} size={400} x="10%" y="20%" />
      <FloatingOrb delay={2} size={300} x="70%" y="60%" />
      <FloatingOrb delay={4} size={200} x="80%" y="10%" />
      
      {/* Gold accent lines */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-300/30 to-transparent"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.5 }}
      />
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-300/20 to-transparent"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.5, delay: 0.2 }}
      />
      
      <div className="container max-w-5xl mx-auto px-6 relative z-10">
        {/* Main CTA Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          {/* Premium badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-300/10 border border-accent-300/20 mb-8"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-4 h-4 text-accent-300" />
            </motion.div>
            <span className="text-sm font-medium text-accent-200">{t('cta.beginJourney') || 'Begin the Journey'}</span>
          </motion.div>
          
          {/* Headline - WCAG AAA compliant (white on dark navy) */}
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white leading-tight mb-6">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="block mb-2"
            >
              {t('cta.headline1') || "Your Child's Journey"}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="block"
            >
              {t('cta.headline2') || 'Starts with a'}{' '}
              <span className="relative inline-block">
                <span className="text-accent-300">{t('cta.headline3') || 'Conversation'}</span>
                <motion.span
                  className="absolute -bottom-2 left-0 right-0 h-0.5 bg-accent-300/50"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.8 }}
                />
              </span>
            </motion.span>
          </h2>
          
          {/* Description - High visibility white text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-2xl mx-auto mb-10 text-lg text-white/90 leading-relaxed"
          >
            {t('cta.description') || 'Every family is unique. Schedule a campus tour to see how Oxbridge can nurture your child\'s individual path to success.'}
          </motion.p>
          
          {/* Primary CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
          >
            <motion.a
              href="/book-tour"
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-accent-300 text-primary-800 font-semibold rounded-xl overflow-hidden shadow-elevated hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Shimmer effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
              <Calendar className="w-5 h-5 relative z-10" />
              <span className="relative z-10">
                {t('common.bookTour') || 'Book a Campus Tour'}
              </span>
              <motion.span
                className="relative z-10"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.span>
            </motion.a>
            
            <motion.a
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-4 text-white border border-white/30 rounded-xl hover:bg-white/10 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <MapPin className="w-5 h-5 text-accent-300" />
              <span>{t('contact.address') || 'Our Location'}</span>
            </motion.a>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-white/70 text-sm"
          >
            {t('cta.availability') || 'Monday - Friday: 8:00 AM – 5:00 PM'}
          </motion.p>
        </motion.div>

        {/* Elegant divider */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex items-center gap-6 mb-12"
        >
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-white/20" />
          <span className="text-white/60 text-sm flex items-center gap-2">
            {t('cta.orContact') || 'or reach out directly'}
            <Sparkles className="w-3 h-3 text-accent-300" />
          </span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-white/20" />
        </motion.div>

        {/* Secondary Contact Options */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="grid sm:grid-cols-3 gap-4">
            {secondaryOptions.map((option, index) => (
              <motion.a
                key={option.label}
                href={option.href}
                className="group relative flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-accent-300/30 transition-all duration-300 overflow-hidden"
                whileHover={{ y: -4, scale: 1.02 }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9 + index * 0.1, duration: 0.5 }}
              >
                {/* Subtle gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-300/0 to-accent-300/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <motion.div
                  className="w-12 h-12 rounded-xl bg-accent-300/10 flex items-center justify-center mb-4 group-hover:bg-accent-300/20 transition-colors duration-300"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  <option.icon className="w-6 h-6 text-accent-300" />
                </motion.div>
                
                <div className="text-center relative z-10">
                  <span className="text-white font-medium block mb-1">
                    {option.label}
                  </span>
                  <span className="text-white/70 text-sm">
                    {option.description}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};