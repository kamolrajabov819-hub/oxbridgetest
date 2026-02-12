import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TranslatedWorry {
  id: string;
  worry: string;
  subtext: string;
  reassurance: string;
}

interface WorryCardProps {
  worry: TranslatedWorry;
  index: number;
}

export const WorryCard = ({ worry, index }: WorryCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={cn(
        "group rounded-xl border border-border bg-card overflow-hidden",
        "transition-shadow duration-300",
        isExpanded ? "shadow-elevated" : "shadow-soft hover:shadow-medium"
      )}
    >
      {/* Collapsed Header - Always Visible */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-left p-6 md:p-8 flex items-start gap-4"
        aria-expanded={isExpanded}
      >
        {/* Empathy Icon */}
        <div className={cn(
          "flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center",
          "bg-accent/10 text-accent transition-colors duration-300",
          isExpanded && "bg-accent text-accent-foreground"
        )}>
          <Heart className="w-5 h-5" />
        </div>

        {/* Worry Text */}
        <div className="flex-1 min-w-0">
          <h3 className="font-serif text-lg md:text-xl text-foreground leading-snug pr-8">
            {worry.worry}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {worry.subtext}
          </p>
        </div>

        {/* Expand Indicator */}
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary flex items-center justify-center"
        >
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </motion.div>
      </button>

      {/* Expanded Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0">
              {/* Divider */}
              <div className="h-px bg-border mb-6" />

              {/* Reassurance Statement */}
              <p className="text-foreground leading-relaxed mb-6">
                {worry.reassurance}
              </p>

              {/* Reassurance description only */}
              <p className="text-sm text-muted-foreground leading-relaxed">
                {worry.reassurance}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
