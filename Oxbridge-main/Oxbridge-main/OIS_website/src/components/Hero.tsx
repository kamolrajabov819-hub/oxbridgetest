import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown, Sparkles, GraduationCap, Globe, Award } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

// Floating particle component for premium effect
const FloatingParticle = ({ delay, duration, x, y, size }: { delay: number; duration: number; x: number; y: number; size: number }) => (
  <motion.div
    className="absolute rounded-full bg-accent-300/20"
    style={{ width: size, height: size, left: `${x}%`, top: `${y}%` }}
    animate={{
      y: [0, -30, 0],
      x: [0, 15, 0],
      opacity: [0.2, 0.5, 0.2],
      scale: [1, 1.2, 1],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

// Animated text reveal component
const AnimatedText = ({ children, delay = 0 }: { children: string; delay?: number }) => {
  const words = children.split(' ');
  return (
    <span className="inline">
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: 20, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.6,
            delay: delay + i * 0.08,
            ease: [0.215, 0.61, 0.355, 1],
          }}
        >
          {word}&nbsp;
        </motion.span>
      ))}
    </span>
  );
};

// Elegant divider line
const GoldDivider = () => (
  <motion.div
    className="flex items-center justify-center gap-4 my-8"
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8, delay: 0.5 }}
  >
    <motion.div 
      className="h-px bg-gradient-to-r from-transparent via-accent-300 to-transparent w-24"
      initial={{ width: 0 }}
      animate={{ width: 96 }}
      transition={{ duration: 1, delay: 0.6 }}
    />
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
    >
      <Sparkles className="w-4 h-4 text-accent-300" />
    </motion.div>
    <motion.div 
      className="h-px bg-gradient-to-r from-transparent via-accent-300 to-transparent w-24"
      initial={{ width: 0 }}
      animate={{ width: 96 }}
      transition={{ duration: 1, delay: 0.6 }}
    />
  </motion.div>
);

export const Hero = () => {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Smooth parallax transforms
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.4], [1, 0.95]);

  // Mouse parallax effect
  const springConfig = { damping: 25, stiffness: 150 };
  const mouseX = useSpring(useMotionValue(0), springConfig);
  const mouseY = useSpring(useMotionValue(0), springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set((clientX - innerWidth / 2) / 50);
      mouseY.set((clientY - innerHeight / 2) / 50);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const scrollToJourney = () => {
    const journeySection = document.getElementById('journey');
    if (journeySection) {
      journeySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Generate floating particles
  const particles = Array.from({ length: 8 }, (_, i) => ({
    delay: i * 0.3,
    duration: 4 + Math.random() * 3,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 4 + Math.random() * 8,
  }));

  return (
    <section ref={containerRef} className="relative min-h-[100vh] flex items-center overflow-hidden">
      {/* Hero background */}
      <motion.div 
        className="absolute inset-0"
        style={{ y: backgroundY }}
      >
        {/* Premium gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-white via-primary-50/30 to-accent-50/40" />
        
        {/* Sophisticated radial overlays */}
        <motion.div 
          className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(212,168,75,0.08) 0%, transparent 70%)',
            x: mouseX,
            y: mouseY,
          }}
        />
        
        {/* Floating particles */}
        {particles.map((p, i) => (
          <FloatingParticle key={i} {...p} />
        ))}
        
        {/* Elegant geometric accents */}
        <motion.div
          className="absolute top-20 left-20 w-32 h-32 border border-accent-200/30 rounded-full"
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      {/* Main content */}
      <motion.div 
        style={{ opacity, scale, y: contentY }}
        className="container max-w-7xl mx-auto px-6 relative z-10 py-20"
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Premium badge */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-neutral-white/80 backdrop-blur-sm border border-accent-200/50 shadow-soft">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Award className="w-4 h-4 text-accent-500" />
              </motion.div>
              <span className="text-sm font-medium text-primary-600 tracking-wide">
                {t('hero.tagline')}
              </span>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] mb-6 text-primary-600"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {t('hero.title')}
          </motion.h1>

          <GoldDivider />

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-neutral-600 leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            {t('hero.description')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            {/* Primary CTA */}
            <motion.button
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={scrollToJourney}
              className="group relative px-8 py-4 bg-primary-600 text-neutral-white font-semibold rounded-xl overflow-hidden shadow-elevated hover:shadow-xl transition-all duration-500"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary-700 via-primary-600 to-primary-700 bg-[length:200%_100%]"
                animate={{ backgroundPosition: ['0% 0%', '100% 0%', '0% 0%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
              <span className="relative z-10 flex items-center gap-3">
                {t('hero.cta')}
                <motion.span
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ArrowDown className="w-4 h-4" />
                </motion.span>
              </span>
            </motion.button>

            {/* Secondary CTA */}
            <motion.a
              href="/book-tour"
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="group px-8 py-4 bg-neutral-white border-2 border-secondary-500 text-secondary-500 font-semibold rounded-xl hover:bg-secondary-500 hover:text-neutral-white transition-all duration-300 shadow-soft"
            >
              {t('common.bookTour')}
            </motion.a>
          </motion.div>

          {/* Stats preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-6"
          >
            {[
              { icon: GraduationCap, value: '16+', label: t('graduates.stat1Label') || 'Years' },
              { icon: Globe, value: '42', label: t('graduates.stat2Label') || 'Countries' },
              { icon: Award, value: '98%', label: t('graduates.stat1Label') || 'Success' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="flex items-center gap-3 px-4 py-3 bg-neutral-white/60 backdrop-blur-sm rounded-xl border border-neutral-200/50 shadow-soft"
              >
                <div className="w-10 h-10 rounded-full bg-accent-100 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-accent-600" />
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold text-primary-600">{stat.value}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 cursor-pointer"
          onClick={scrollToJourney}
        >
          <span className="text-xs text-neutral-400 uppercase tracking-widest">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-neutral-300 flex justify-center pt-2">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-accent-400"
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
