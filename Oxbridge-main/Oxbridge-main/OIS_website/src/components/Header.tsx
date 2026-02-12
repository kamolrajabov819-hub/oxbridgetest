import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { MegaMenu } from './MegaMenu';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Sparkles } from 'lucide-react';

export const Header = () => {
  const { t } = useTranslation();
  const { scrollY } = useScroll();
  
  // Header background opacity based on scroll
  const headerBg = useTransform(scrollY, [0, 100], ['rgba(255,255,255,0)', 'rgba(255,255,255,0.95)']);
  const headerShadow = useTransform(scrollY, [0, 100], ['0 0 0 transparent', '0 4px 30px rgba(30,40,71,0.08)']);
  const borderOpacity = useTransform(scrollY, [0, 100], [0.2, 0.5]);

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 py-4 px-4 backdrop-blur-md"
      style={{ 
        backgroundColor: headerBg,
        boxShadow: headerShadow,
      }}
    >
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-200 to-transparent"
        style={{ opacity: borderOpacity }}
      />
      
      <div className="container max-w-7xl mx-auto flex items-center justify-between gap-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-shrink-0"
        >
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group">
            {/* School logo */}
            <motion.div 
              className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden shadow-soft"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <img 
                src="/logo.jpg" 
                alt="Oxbridge International School" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-semibold text-primary-600 leading-tight">
                Oxbridge
              </span>
              <span className="text-[10px] uppercase tracking-[0.15em] text-accent-600 font-medium hidden sm:block">
                International School
              </span>
            </div>
          </Link>
        </motion.div>

        <motion.nav
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 sm:gap-3"
        >
          <LanguageSwitcher />
          <MegaMenu />
          
          {/* Desktop CTA */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link 
              to="/book-tour"
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-secondary-500 to-secondary-600 text-neutral-white text-sm font-medium rounded-xl hover:from-secondary-400 hover:to-secondary-500 transition-all duration-300 shadow-soft hover:shadow-medium"
            >
              <Sparkles className="w-3.5 h-3.5 text-accent-200" />
              <span>{t('common.bookTour')}</span>
            </Link>
          </motion.div>
          
          {/* Mobile: Icon-only Book Tour button */}
          <Link 
            to="/book-tour"
            className="sm:hidden p-2.5 bg-gradient-to-r from-secondary-500 to-secondary-600 text-neutral-white rounded-xl hover:from-secondary-400 hover:to-secondary-500 transition-colors shadow-soft"
            aria-label={t('common.bookTour')}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </Link>
        </motion.nav>
      </div>
    </motion.header>
  );
};
