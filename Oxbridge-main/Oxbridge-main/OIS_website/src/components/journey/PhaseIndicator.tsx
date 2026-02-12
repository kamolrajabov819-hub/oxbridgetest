import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';
import type { PhaseInfo, Phase } from '@/data/journeyData';

interface PhaseIndicatorProps {
  phases: PhaseInfo[];
  activePhase: Phase;
  onPhaseClick: (phase: Phase) => void;
}

const phaseColors: Record<Phase, { active: string; inactive: string }> = {
  early: {
    active: 'bg-journey-early text-white',
    inactive: 'text-journey-early hover:bg-journey-early-light',
  },
  primary: {
    active: 'bg-journey-primary text-white',
    inactive: 'text-journey-primary hover:bg-journey-primary-light',
  },
  high: {
    active: 'bg-journey-high text-white',
    inactive: 'text-journey-high hover:bg-journey-high-light',
  },
};

const phaseNameKeys: Record<Phase, string> = {
  early: 'journey.earlyYears',
  primary: 'journey.primaryYears',
  high: 'journey.highSchoolYears',
};

const phaseAgeKeys: Record<Phase, string> = {
  early: 'journey.ages2to6',
  primary: 'journey.ages6to12',
  high: 'journey.ages13to18',
};

export const PhaseIndicator = ({
  phases,
  activePhase,
  onPhaseClick,
}: PhaseIndicatorProps) => {
  const { t } = useTranslation();
  
  return (
    <div className="flex justify-center gap-1 md:gap-3">
      {phases.map((phase, index) => {
        const isActive = phase.id === activePhase;
        const colors = phaseColors[phase.id];

        return (
          <motion.button
            key={phase.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onPhaseClick(phase.id)}
            className={cn(
              'flex flex-col items-center px-3 py-1.5 md:px-4 md:py-2 rounded-lg transition-all duration-300',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              'touch-manipulation min-w-[80px] md:min-w-[100px]',
              isActive ? colors.active : colors.inactive
            )}
          >
            <span className="text-xs md:text-sm font-semibold whitespace-nowrap">
              {t(phaseNameKeys[phase.id]) || phase.name}
            </span>
            <span className={cn(
              'text-[10px] md:text-xs',
              isActive ? 'opacity-80' : 'opacity-60'
            )}>
              {t(phaseAgeKeys[phase.id]) || phase.ageRange}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
};
