 import { motion } from 'framer-motion';
 import { FadeIn } from '@/components/animations/FadeIn';
 import { MapPin, ArrowRight } from 'lucide-react';
 import { useTranslation } from 'react-i18next';
 
 interface CampusCardProps {
   name: string;
   location: string;
   description: string;
   features: string[];
   variant: 'warm' | 'cool';
   href: string;
   index: number;
 }
 
 const CampusCard = ({ name, location, description, features, variant, href, index }: CampusCardProps) => {
   const { t } = useTranslation();
   const isWarm = variant === 'warm';
   
   return (
     <FadeIn delay={index * 0.15} direction={index === 0 ? 'left' : 'right'}>
       <motion.a
         href={href}
         className={`
           group block relative overflow-hidden rounded-2xl p-8 md:p-10
           transition-all duration-500 cursor-pointer
           bg-white border border-border hover:border-primary/20
         `}
         whileHover={{ y: -4 }}
         transition={{ duration: 0.3 }}
       >
         {/* Decorative accent */}
         <div 
           className={`
             absolute top-0 left-0 w-full h-1
             ${isWarm 
               ? 'bg-gradient-to-r from-journey-early via-journey-primary to-accent' 
               : 'bg-gradient-to-r from-pathway-ib via-journey-high to-primary'
             }
           `}
         />
         
         {/* Location badge */}
         <div className="flex items-center gap-2 mb-4">
           <MapPin className={`w-4 h-4 ${isWarm ? 'text-journey-early' : 'text-pathway-ib'}`} />
           <span className="text-sm font-medium text-muted-foreground">{location}</span>
         </div>
         
         {/* Campus name */}
         <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-3 group-hover:text-primary transition-colors">
           {name}
         </h3>
         
         {/* Description */}
         <p className="text-muted-foreground leading-relaxed mb-6">
           {description}
         </p>
         
         {/* Features */}
         <ul className="space-y-2 mb-8">
           {features.map((feature, i) => (
             <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
               <span className={`w-1.5 h-1.5 rounded-full ${isWarm ? 'bg-journey-early' : 'bg-pathway-ib'}`} />
               {feature}
             </li>
           ))}
         </ul>
         
         {/* CTA */}
         <div className={`
           inline-flex items-center gap-2 text-sm font-medium
           ${isWarm ? 'text-journey-early' : 'text-pathway-ib'}
           group-hover:gap-3 transition-all duration-300
         `}>
           {t('campus.exploreCampus')}
           <ArrowRight className="w-4 h-4" />
         </div>
         
         {/* Hover glow effect */}
         <div 
           className={`
             absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none
             ${isWarm 
               ? 'bg-gradient-to-t from-journey-early/5 to-transparent' 
               : 'bg-gradient-to-t from-pathway-ib/5 to-transparent'
             }
           `}
         />
       </motion.a>
     </FadeIn>
   );
 };
 
 export const CampusPreview = () => {
   const { t } = useTranslation();
   
   const campuses = [
     {
       name: t('campus.earlyYearsCampus'),
       location: t('campus.earlyYearsLocation'),
       description: t('campus.earlyYearsDesc'),
       features: [
         t('campus.feature1'),
         t('campus.feature2'),
         t('campus.feature3'),
         t('campus.feature4')
       ],
       variant: 'warm' as const,
       href: '/campus/early-years'
     },
     {
       name: t('campus.mainCampus'),
       location: t('campus.mainCampusLocation'),
       description: t('campus.mainCampusDesc'),
       features: [
         t('campus.feature5'),
         t('campus.feature6'),
         t('campus.feature7'),
         t('campus.feature8')
       ],
       variant: 'cool' as const,
       href: '/campus/main'
     }
   ];
 
   return (
     <section className="py-20 md:py-28 bg-background">
       <div className="container max-w-5xl mx-auto px-4">
         {/* Section Header */}
         <FadeIn className="text-center mb-12 md:mb-16">
           <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
             {t('campus.ourSpaces')}
           </span>
           <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
             {t('campus.twoCampuses')}
           </h2>
           <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
             {t('campus.purposeBuilt')}
           </p>
         </FadeIn>
 
         {/* Campus Cards Grid */}
         <div className="grid md:grid-cols-2 gap-6 md:gap-8">
           {campuses.map((campus, index) => (
             <CampusCard key={campus.name} {...campus} index={index} />
           ))}
         </div>
 
         {/* Virtual Tour CTA */}
         <FadeIn delay={0.3} className="mt-12 text-center">
           <p className="text-muted-foreground mb-4">
             {t('campus.cantVisit')}
           </p>
           <a
             href="/virtual-tour"
             className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-card text-foreground font-medium hover:bg-secondary/50 transition-colors"
           >
             {t('campus.virtualTour')}
             <ArrowRight className="w-4 h-4" />
           </a>
         </FadeIn>
       </div>
     </section>
   );
 };