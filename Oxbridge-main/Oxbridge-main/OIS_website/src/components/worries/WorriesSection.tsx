import { useTranslation } from 'react-i18next';
import { WorryCard } from './WorryCard';
import { FadeIn } from '@/components/animations/FadeIn';

export const WorriesSection = () => {
  const { t } = useTranslation();
  
  // Translated worries data
  const worries = [
    {
      id: 'behind-peers',
      worry: t('worries.worry1Title'),
      subtext: t('worries.worry1Subtitle'),
      reassurance: t('worries.worry1Desc'),
    },
    {
      id: 'wrong-fit',
      worry: t('worries.worry2Title'),
      subtext: t('worries.worry2Subtitle'),
      reassurance: t('worries.worry2Desc'),
    },
    {
      id: 'university-preparation',
      worry: t('worries.worry3Title'),
      subtext: t('worries.worry3Subtitle'),
      reassurance: t('worries.worry3Desc'),
    },
    {
      id: 'social-challenges',
      worry: t('worries.worry4Title'),
      subtext: t('worries.worry4Subtitle'),
      reassurance: t('worries.worry4Desc'),
    },
    {
      id: 'special-needs',
      worry: t('worries.worry5Title'),
      subtext: t('worries.worry5Subtitle'),
      reassurance: t('worries.worry5Desc'),
    },
  ];
  
  return (
    <section className="py-20 md:py-28 bg-secondary/30">
      <div className="container max-w-4xl mx-auto px-4">
        {/* Section Header */}
        <FadeIn className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            {t('common.weUnderstand') || 'We Understand'}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            {t('worries.title')}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            {t('worries.subtitle')}
          </p>
        </FadeIn>

        {/* Worry Cards */}
        <div className="space-y-4">
          {worries.map((worry, index) => (
            <WorryCard key={worry.id} worry={worry} index={index} />
          ))}
        </div>

        {/* Closing Reassurance */}
        <FadeIn delay={0.4} className="mt-12 md:mt-16 text-center">
          <p className="text-muted-foreground italic">
            {t('worries.stillHaveQuestions')}
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center mt-4 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            {t('worries.letsTalk')}
          </a>
        </FadeIn>
      </div>
    </section>
  );
};
