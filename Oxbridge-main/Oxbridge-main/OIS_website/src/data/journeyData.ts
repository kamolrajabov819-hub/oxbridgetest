export type Phase = 'early' | 'primary' | 'high';
export type Pathway = 'unified' | 'russian' | 'ib';

export interface Milestone {
  id: number;
  age: string;
  titleKey: string;
  subtitleKey: string;
  phase: Phase;
  pathway: Pathway;
  descriptionKey: string;
  learningFocusKeys: string[];
  parentObservationsKeys: string[];
  supportApproachKey: string;
  testimonial?: {
    quoteKey: string;
    author: string;
    roleKey: string;
  };
}

export interface PhaseInfo {
  id: Phase;
  nameKey: string;
  taglineKey: string;
  ageRangeKey: string;
  color: string;
}

export interface PathwayInfo {
  id: Pathway;
  nameKey: string;
  descriptionKey: string;
}

export const pathways: PathwayInfo[] = [
  {
    id: 'russian',
    nameKey: 'journey.russianPathway',
    descriptionKey: 'journey.russianPathwayDesc',
  },
  {
    id: 'ib',
    nameKey: 'journey.ibPathway',
    descriptionKey: 'journey.ibPathwayDesc',
  },
];

export const phases: PhaseInfo[] = [
  {
    id: 'early',
    nameKey: 'journey.earlyYears',
    taglineKey: 'journey.earlyYearsTagline',
    ageRangeKey: 'journey.ages2to6',
    color: 'journey-early',
  },
  {
    id: 'primary',
    nameKey: 'journey.primaryYears',
    taglineKey: 'journey.primaryYearsTagline',
    ageRangeKey: 'journey.ages6to12',
    color: 'journey-primary',
  },
  {
    id: 'high',
    nameKey: 'journey.highSchoolYears',
    taglineKey: 'journey.highSchoolYearsTagline',
    ageRangeKey: 'journey.ages13to18',
    color: 'journey-high',
  },
];

// Unified Early Years milestones (ages 2-6) - shared experience
export const unifiedMilestones: Milestone[] = [
  {
    id: 1,
    age: '2-3',
    titleKey: 'journey.milestones.1.title',
    subtitleKey: 'journey.milestones.1.subtitle',
    phase: 'early',
    pathway: 'unified',
    descriptionKey: 'journey.milestones.1.description',
    learningFocusKeys: [
      'journey.milestones.1.focus.1',
      'journey.milestones.1.focus.2',
      'journey.milestones.1.focus.3',
      'journey.milestones.1.focus.4',
    ],
    parentObservationsKeys: [
      'journey.milestones.1.obs.1',
      'journey.milestones.1.obs.2',
      'journey.milestones.1.obs.3',
      'journey.milestones.1.obs.4',
    ],
    supportApproachKey: 'journey.milestones.1.support',
    testimonial: {
      quoteKey: 'journey.milestones.1.testimonial.quote',
      author: 'Sarah Chen',
      roleKey: 'journey.milestones.1.testimonial.role',
    },
  },
  {
    id: 2,
    age: '3-4',
    titleKey: 'journey.milestones.2.title',
    subtitleKey: 'journey.milestones.2.subtitle',
    phase: 'early',
    pathway: 'unified',
    descriptionKey: 'journey.milestones.2.description',
    learningFocusKeys: [
      'journey.milestones.2.focus.1',
      'journey.milestones.2.focus.2',
      'journey.milestones.2.focus.3',
      'journey.milestones.2.focus.4',
    ],
    parentObservationsKeys: [
      'journey.milestones.2.obs.1',
      'journey.milestones.2.obs.2',
      'journey.milestones.2.obs.3',
      'journey.milestones.2.obs.4',
    ],
    supportApproachKey: 'journey.milestones.2.support',
  },
  {
    id: 3,
    age: '4-5',
    titleKey: 'journey.milestones.3.title',
    subtitleKey: 'journey.milestones.3.subtitle',
    phase: 'early',
    pathway: 'unified',
    descriptionKey: 'journey.milestones.3.description',
    learningFocusKeys: [
      'journey.milestones.3.focus.1',
      'journey.milestones.3.focus.2',
      'journey.milestones.3.focus.3',
      'journey.milestones.3.focus.4',
    ],
    parentObservationsKeys: [
      'journey.milestones.3.obs.1',
      'journey.milestones.3.obs.2',
      'journey.milestones.3.obs.3',
      'journey.milestones.3.obs.4',
    ],
    supportApproachKey: 'journey.milestones.3.support',
  },
  {
    id: 4,
    age: '5-6',
    titleKey: 'journey.milestones.4.title',
    subtitleKey: 'journey.milestones.4.subtitle',
    phase: 'early',
    pathway: 'unified',
    descriptionKey: 'journey.milestones.4.description',
    learningFocusKeys: [
      'journey.milestones.4.focus.1',
      'journey.milestones.4.focus.2',
      'journey.milestones.4.focus.3',
      'journey.milestones.4.focus.4',
    ],
    parentObservationsKeys: [
      'journey.milestones.4.obs.1',
      'journey.milestones.4.obs.2',
      'journey.milestones.4.obs.3',
      'journey.milestones.4.obs.4',
    ],
    supportApproachKey: 'journey.milestones.4.support',
    testimonial: {
      quoteKey: 'journey.milestones.4.testimonial.quote',
      author: 'Michael Torres',
      roleKey: 'journey.milestones.4.testimonial.role',
    },
  },
];

// Russian Section milestones (ages 6-18)
export const russianMilestones: Milestone[] = [
  {
    id: 5,
    age: '6-8',
    titleKey: 'journey.milestones.5.title',
    subtitleKey: 'journey.milestones.5.subtitle',
    phase: 'primary',
    pathway: 'russian',
    descriptionKey: 'journey.milestones.5.description',
    learningFocusKeys: [
      'journey.milestones.5.focus.1',
      'journey.milestones.5.focus.2',
      'journey.milestones.5.focus.3',
      'journey.milestones.5.focus.4',
    ],
    parentObservationsKeys: [
      'journey.milestones.5.obs.1',
      'journey.milestones.5.obs.2',
      'journey.milestones.5.obs.3',
      'journey.milestones.5.obs.4',
    ],
    supportApproachKey: 'journey.milestones.5.support',
  },
  {
    id: 6,
    age: '9-10',
    titleKey: 'journey.milestones.6.title',
    subtitleKey: 'journey.milestones.6.subtitle',
    phase: 'primary',
    pathway: 'russian',
    descriptionKey: 'journey.milestones.6.description',
    learningFocusKeys: [
      'journey.milestones.6.focus.1',
      'journey.milestones.6.focus.2',
      'journey.milestones.6.focus.3',
      'journey.milestones.6.focus.4',
    ],
    parentObservationsKeys: [
      'journey.milestones.6.obs.1',
      'journey.milestones.6.obs.2',
      'journey.milestones.6.obs.3',
      'journey.milestones.6.obs.4',
    ],
    supportApproachKey: 'journey.milestones.6.support',
    testimonial: {
      quoteKey: 'journey.milestones.6.testimonial.quote',
      author: 'Natalia Volkov',
      roleKey: 'journey.milestones.6.testimonial.role',
    },
  },
  {
    id: 7,
    age: '11-12',
    titleKey: 'journey.milestones.7.title',
    subtitleKey: 'journey.milestones.7.subtitle',
    phase: 'primary',
    pathway: 'russian',
    descriptionKey: 'journey.milestones.7.description',
    learningFocusKeys: [
      'journey.milestones.7.focus.1',
      'journey.milestones.7.focus.2',
      'journey.milestones.7.focus.3',
      'journey.milestones.7.focus.4',
    ],
    parentObservationsKeys: [
      'journey.milestones.7.obs.1',
      'journey.milestones.7.obs.2',
      'journey.milestones.7.obs.3',
      'journey.milestones.7.obs.4',
    ],
    supportApproachKey: 'journey.milestones.7.support',
  },
  {
    id: 8,
    age: '13-14',
    titleKey: 'journey.milestones.8.title',
    subtitleKey: 'journey.milestones.8.subtitle',
    phase: 'high',
    pathway: 'russian',
    descriptionKey: 'journey.milestones.8.description',
    learningFocusKeys: [
      'journey.milestones.8.focus.1',
      'journey.milestones.8.focus.2',
      'journey.milestones.8.focus.3',
      'journey.milestones.8.focus.4',
    ],
    parentObservationsKeys: [
      'journey.milestones.8.obs.1',
      'journey.milestones.8.obs.2',
      'journey.milestones.8.obs.3',
      'journey.milestones.8.obs.4',
    ],
    supportApproachKey: 'journey.milestones.8.support',
  },
  {
    id: 9,
    age: '15-16',
    titleKey: 'journey.milestones.9.title',
    subtitleKey: 'journey.milestones.9.subtitle',
    phase: 'high',
    pathway: 'russian',
    descriptionKey: 'journey.milestones.9.description',
    learningFocusKeys: [
      'journey.milestones.9.focus.1',
      'journey.milestones.9.focus.2',
      'journey.milestones.9.focus.3',
      'journey.milestones.9.focus.4',
    ],
    parentObservationsKeys: [
      'journey.milestones.9.obs.1',
      'journey.milestones.9.obs.2',
      'journey.milestones.9.obs.3',
      'journey.milestones.9.obs.4',
    ],
    supportApproachKey: 'journey.milestones.9.support',
    testimonial: {
      quoteKey: 'journey.milestones.9.testimonial.quote',
      author: 'Alexei Petrov',
      roleKey: 'journey.milestones.9.testimonial.role',
    },
  },
  {
    id: 10,
    age: '17-18',
    titleKey: 'journey.milestones.10.title',
    subtitleKey: 'journey.milestones.10.subtitle',
    phase: 'high',
    pathway: 'russian',
    descriptionKey: 'journey.milestones.10.description',
    learningFocusKeys: [
      'journey.milestones.10.focus.1',
      'journey.milestones.10.focus.2',
      'journey.milestones.10.focus.3',
      'journey.milestones.10.focus.4',
    ],
    parentObservationsKeys: [
      'journey.milestones.10.obs.1',
      'journey.milestones.10.obs.2',
      'journey.milestones.10.obs.3',
      'journey.milestones.10.obs.4',
    ],
    supportApproachKey: 'journey.milestones.10.support',
  },
];

// IB Programme milestones (ages 6-18)
export const ibMilestones: Milestone[] = [
  {
    id: 11,
    age: '6-8',
    titleKey: 'journey.milestones.11.title',
    subtitleKey: 'journey.milestones.11.subtitle',
    phase: 'primary',
    pathway: 'ib',
    descriptionKey: 'journey.milestones.11.description',
    learningFocusKeys: [
      'journey.milestones.11.focus.1',
      'journey.milestones.11.focus.2',
      'journey.milestones.11.focus.3',
      'journey.milestones.11.focus.4',
    ],
    parentObservationsKeys: [
      'journey.milestones.11.obs.1',
      'journey.milestones.11.obs.2',
      'journey.milestones.11.obs.3',
      'journey.milestones.11.obs.4',
    ],
    supportApproachKey: 'journey.milestones.11.support',
  },
  {
    id: 12,
    age: '9-10',
    titleKey: 'journey.milestones.12.title',
    subtitleKey: 'journey.milestones.12.subtitle',
    phase: 'primary',
    pathway: 'ib',
    descriptionKey: 'journey.milestones.12.description',
    learningFocusKeys: [
      'journey.milestones.12.focus.1',
      'journey.milestones.12.focus.2',
      'journey.milestones.12.focus.3',
      'journey.milestones.12.focus.4',
    ],
    parentObservationsKeys: [
      'journey.milestones.12.obs.1',
      'journey.milestones.12.obs.2',
      'journey.milestones.12.obs.3',
      'journey.milestones.12.obs.4',
    ],
    supportApproachKey: 'journey.milestones.12.support',
    testimonial: {
      quoteKey: 'journey.milestones.12.testimonial.quote',
      author: 'Dr. Rebecca Liu',
      roleKey: 'journey.milestones.12.testimonial.role',
    },
  },
  {
    id: 13,
    age: '11-12',
    titleKey: 'journey.milestones.13.title',
    subtitleKey: 'journey.milestones.13.subtitle',
    phase: 'primary',
    pathway: 'ib',
    descriptionKey: 'journey.milestones.13.description',
    learningFocusKeys: [
      'journey.milestones.13.focus.1',
      'journey.milestones.13.focus.2',
      'journey.milestones.13.focus.3',
      'journey.milestones.13.focus.4',
    ],
    parentObservationsKeys: [
      'journey.milestones.13.obs.1',
      'journey.milestones.13.obs.2',
      'journey.milestones.13.obs.3',
      'journey.milestones.13.obs.4',
    ],
    supportApproachKey: 'journey.milestones.13.support',
  },
  {
    id: 14,
    age: '13-14',
    titleKey: 'journey.milestones.14.title',
    subtitleKey: 'journey.milestones.14.subtitle',
    phase: 'high',
    pathway: 'ib',
    descriptionKey: 'journey.milestones.14.description',
    learningFocusKeys: [
      'journey.milestones.14.focus.1',
      'journey.milestones.14.focus.2',
      'journey.milestones.14.focus.3',
      'journey.milestones.14.focus.4',
    ],
    parentObservationsKeys: [
      'journey.milestones.14.obs.1',
      'journey.milestones.14.obs.2',
      'journey.milestones.14.obs.3',
      'journey.milestones.14.obs.4',
    ],
    supportApproachKey: 'journey.milestones.14.support',
    testimonial: {
      quoteKey: 'journey.milestones.14.testimonial.quote',
      author: 'Jennifer & Mark Williams',
      roleKey: 'journey.milestones.14.testimonial.role',
    },
  },
  {
    id: 15,
    age: '15-16',
    titleKey: 'journey.milestones.15.title',
    subtitleKey: 'journey.milestones.15.subtitle',
    phase: 'high',
    pathway: 'ib',
    descriptionKey: 'journey.milestones.15.description',
    learningFocusKeys: [
      'journey.milestones.15.focus.1',
      'journey.milestones.15.focus.2',
      'journey.milestones.15.focus.3',
      'journey.milestones.15.focus.4',
    ],
    parentObservationsKeys: [
      'journey.milestones.15.obs.1',
      'journey.milestones.15.obs.2',
      'journey.milestones.15.obs.3',
      'journey.milestones.15.obs.4',
    ],
    supportApproachKey: 'journey.milestones.15.support',
  },
  {
    id: 16,
    age: '17-18',
    titleKey: 'journey.milestones.16.title',
    subtitleKey: 'journey.milestones.16.subtitle',
    phase: 'high',
    pathway: 'ib',
    descriptionKey: 'journey.milestones.16.description',
    learningFocusKeys: [
      'journey.milestones.16.focus.1',
      'journey.milestones.16.focus.2',
      'journey.milestones.16.focus.3',
      'journey.milestones.16.focus.4',
    ],
    parentObservationsKeys: [
      'journey.milestones.16.obs.1',
      'journey.milestones.16.obs.2',
      'journey.milestones.16.obs.3',
      'journey.milestones.16.obs.4',
    ],
    supportApproachKey: 'journey.milestones.16.support',
    testimonial: {
      quoteKey: 'journey.milestones.16.testimonial.quote',
      author: 'Dr. Patricia Okonkwo',
      roleKey: 'journey.milestones.16.testimonial.role',
    },
  },
];

// Helper function to get milestones for a specific pathway
export const getMilestonesForPathway = (pathway: 'russian' | 'ib'): Milestone[] => {
  const pathwayMilestones = pathway === 'russian' ? russianMilestones : ibMilestones;
  return [...unifiedMilestones, ...pathwayMilestones];
};

// Get the branching point index (where pathways diverge)
export const BRANCHING_INDEX = unifiedMilestones.length;
