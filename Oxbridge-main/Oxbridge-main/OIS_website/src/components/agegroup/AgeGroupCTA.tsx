import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FadeIn } from '@/components/animations/FadeIn';
import { Calendar, ArrowRight } from 'lucide-react';

interface AgeGroupCTAProps {
  ageGroup: string;
  variant: 'early' | 'primary' | 'high';
}

export const AgeGroupCTA = ({ ageGroup, variant }: AgeGroupCTAProps) => {
  const { t } = useTranslation();
  
  const variantStyles = {
    early: {
      gradient: 'from-journey-early to-journey-primary',
      messageKey: 'ageGroups.earlyYears.readyToExplore',
    },
    primary: {
      gradient: 'from-journey-primary to-journey-high',
      messageKey: 'ageGroups.primary.readyToExplore',
    },
    high: {
      gradient: 'from-journey-high to-primary',
      messageKey: 'ageGroups.highSchool.readyToExplore',
    },
  };

  const styles = variantStyles[variant];

  return (
    <section className={`py-20 md:py-28 bg-gradient-to-br ${styles.gradient} relative overflow-hidden`}>
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container max-w-4xl mx-auto px-4 relative z-10">
        <FadeIn className="text-center">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white mb-4 leading-tight">
            {t(styles.messageKey)}
          </h2>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            {t(`ageGroups.${variant}.description`)}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="/book-tour"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-foreground font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Calendar className="w-5 h-5" />
              {t(`ageGroups.${variant}.scheduleVisit`)}
            </motion.a>

            <motion.a
              href="/admissions"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-medium rounded-xl border border-white/20 hover:bg-white/20 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {t(`ageGroups.${variant}.admissionsInfo`)}
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
