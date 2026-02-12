import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { X, Menu } from 'lucide-react';

const mainSections = [
  {
    titleKey: 'nav.programs',
    links: [
      { labelKey: 'nav.earlyYears', to: '/early-years' },
      { labelKey: 'nav.primary', to: '/primary' },
      { labelKey: 'nav.highSchool', to: '/high-school' },
    ],
  },
  {
    titleKey: 'nav.about',
    links: [
      { labelKey: 'nav.ourApproach', to: '/our-approach' },
      { labelKey: 'nav.ourTeam', to: '/our-team' },
    ],
  },
  {
    titleKey: 'nav.campus',
    links: [
      { labelKey: 'nav.mirzoCampus', to: '/campus/mirzo-ulugbek' },
      { labelKey: 'nav.yashnobodCampus', to: '/campus/yashnobod' },
    ],
  },
  {
    titleKey: 'nav.admissions',
    links: [
      { labelKey: 'nav.howToApply', to: '/how-to-apply' },
      { labelKey: 'nav.tuitionFees', to: '/tuition-fees' },
      { labelKey: 'nav.graduates', to: '/graduates' },
    ],
  },
];

const moreSection = {
  titleKey: 'nav.more',
  links: [
    { labelKey: 'nav.careers', to: '/careers' },
    { labelKey: 'nav.contact', to: '/contact' },
  ],
};

export const MegaMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <>
      {/* Menu Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
        <span className="hidden sm:inline">Menu</span>
      </button>

      {/* Full-page Mega Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-white"
          >
            {/* Header with close button */}
            <div className="border-b border-neutral-200 bg-white">
              <div className="container max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <Link 
                  to="/" 
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl overflow-hidden">
                    <img 
                      src="/logo.jpg" 
                      alt="Oxbridge International School" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="font-serif text-xl font-semibold text-primary-600">
                    Oxbridge
                  </span>
                </Link>

                <button
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-neutral-500 hover:text-neutral-800 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                  <span>{t('common.close') || 'Close'}</span>
                </button>
              </div>
            </div>

            {/* Menu Content */}
            <div className="container max-w-7xl mx-auto px-6 py-12 bg-white min-h-[calc(100vh-80px)]">
              {/* Main 4-column grid */}
              <motion.div 
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.08,
                    },
                  },
                }}
              >
                {mainSections.map((section) => (
                  <motion.div
                    key={section.titleKey}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  >
                    <h3 className="font-serif text-lg font-semibold text-primary-600 mb-4 pb-3 border-b-2 border-accent-200">
                      {t(section.titleKey)}
                    </h3>
                    <ul className="space-y-3">
                      {section.links.map((link) => (
                        <li key={link.to}>
                          <Link
                            to={link.to}
                            onClick={() => setIsOpen(false)}
                            className="text-neutral-600 hover:text-secondary-500 transition-colors text-base block py-1"
                          >
                            {t(link.labelKey)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </motion.div>

              {/* More section - separate row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="max-w-xs"
              >
                <h3 className="font-serif text-lg font-semibold text-primary-600 mb-4 pb-3 border-b-2 border-accent-200">
                  {t(moreSection.titleKey)}
                </h3>
                <ul className="space-y-3">
                  {moreSection.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        onClick={() => setIsOpen(false)}
                        className="text-neutral-600 hover:text-secondary-500 transition-colors text-base block py-1"
                      >
                        {t(link.labelKey)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Bottom section with info and CTA */}
              <motion.div 
                className="mt-16 pt-8 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
              >
                <p className="text-neutral-500 text-center sm:text-left">
                  Ages 2 – 18 • Tashkent
                </p>
                <Link
                  to="/book-tour"
                  onClick={() => setIsOpen(false)}
                  className="px-6 py-3 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors shadow-soft"
                >
                  {t('common.bookTour')}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
