import type { DietType, FieldValues } from './forms';

/**
 * Sample data only. Nothing here is medical advice, and no real interaction
 * check happens: replace this module when a backend exists.
 */
export type Entry = { id: string; values: FieldValues };
export type Diet = Entry & { type: DietType };

export const user = { firstName: 'Soso', name: 'Soso Sample', email: 'soso@example.com' };

export const medications: Entry[] = [
  { id: 'm1', values: { name: 'Warfarin', dose: '5 mg', frequency: 'Once daily', route: 'Oral', when: 'Evening', withFood: 'Either', startDate: '2025/11/03' } },
  { id: 'm2', values: { name: 'Sertraline', dose: '50 mg', frequency: 'Once daily', route: 'Oral', when: 'Morning', withFood: 'With food', startDate: '2025/09/15' } },
  { id: 'm3', values: { name: 'Metformin Hydrochloride', dose: '500 mg', frequency: 'Twice daily', route: 'Oral', when: 'Morning', withFood: 'With food', startDate: '2025/06/01' } },
  { id: 'm4', values: { name: 'Aspirin', dose: '500 mg', frequency: 'As needed', route: 'Oral', withFood: 'With food' } },
];

export const diseases: Entry[] = [
  { id: 'd1', values: { name: 'Hypertension', severity: 'Moderate', allergies: 'No' } },
  { id: 'd2', values: { name: 'Type 2 Diabetes', severity: 'Mild', allergies: 'No' } },
  { id: 'd3', values: { name: 'Fatty Liver Disease (NAFLD)', severity: 'Mild', allergies: 'Yes' } },
];

export const dietEntries: Diet[] = [
  { id: 't1', type: 'protein', values: { level: 'High', creatine: 'No', startDate: '2025/12/01' } },
  { id: 't2', type: 'mediterranean', values: { oil: 'Extra Virgin Olive Oil', fish: '4', produce: '3', wine: '2', startDate: '2026/01/17' } },
];

export type Status = 'ok' | 'warn' | 'block';
export type Interaction = {
  id: string;
  title: string;
  status: Status;
  reason: string;
  nutrition: { label: string; value: string }[];
};

const nutrition = [
  { label: 'Calories', value: '150 kcal' },
  { label: 'Total', value: '1 cup' },
  { label: 'Carb', value: '27 g' },
  { label: 'Fat', value: '3 g' },
];

export const interactions: Interaction[] = [
  { id: 'i1', title: 'Interacts with Warfarin (M004)', status: 'ok', reason: 'No conflicts found with your medications, health conditions, or diet plan.', nutrition },
  { id: 'i2', title: 'Interacts with Warfarin (M004)', status: 'warn', reason: 'Interacts with one of your medications: Sertraline (low-level interaction).\nNo disease conflict.\nNo diet conflict.', nutrition },
  { id: 'i3', title: 'Interacts with Warfarin (M004)', status: 'block', reason: 'High Vitamin K content reduces effectiveness of Warfarin.\nNo disease conflict.\nNo diet conflict.', nutrition },
];

/** Which canned result each entry point shows. */
export type Source = 'scan' | 'text' | 'voice' | 'profile';
export const resultFor: Record<Source, string> = { scan: 'i1', text: 'i2', voice: 'i3', profile: 'i2' };

export const foodSteps = ['Medication interactions check', 'Health condition interactions', 'Diet interactions check', 'Personal factors interactions', 'Full interaction review'];
export const profileSteps = ['Analyzing Medication', 'Analyzing Disease', 'Analyzing Diet', 'Analyzing Personal Information', 'Analyzing All together'];

export type ReportSection = { emoji: string; title: string; lead?: string; bullets: string[] };
export const report: ReportSection[] = [
  {
    emoji: '📝',
    title: 'Analysis',
    lead: 'Health Issues: Fatty Liver Disease (NAFLD)',
    bullets: ['Amiodarone has been associated with potential drug interactions and adverse effects such as liver toxicity, although there is no direct evidence of it being harmful in NAFLD.'],
  },
  {
    emoji: '🍽',
    title: 'Foods:',
    lead: 'Caesar Salad, Breadsticks, Cheese',
    bullets: ['Estimated Calories: 500–600 (Approximate based on typical salad ingredients and dressings)'],
  },
  {
    emoji: '⚠️',
    title: 'Allergens & Interactions:',
    bullets: [
      'Cheese may contain hidden additives or allergens such as lactose, casein, or sulfites, which should be avoided for someone with NAFLD.',
      'Breadsticks may contain gluten if made from wheat, which can cause inflammation and insulin resistance in those with NAFLD.',
    ],
  },
  {
    emoji: '📌',
    title: 'Notes:',
    bullets: [
      'This meal is relatively low in calories, which may be beneficial for individuals with NAFLD as they may need to maintain a lower caloric intake to support liver function.',
      "However, it's important to ensure that all ingredients are free from gluten and other allergens, as well as added sugars or unhealthy fats.",
    ],
  },
];

export const dashboard = {
  medsTaken: 6,
  symptomsLogged: 4,
  days: 7,
  trend: [0.05, 0.5, 0.2, 0.95, 0.88],
  steps: 2000,
  stepGoal: 2700,
  kcal: 1500,
  kcalShare: 0.5,
  macros: [
    { label: 'Carbohydrates', value: 46 },
    { label: 'Protein', value: 74 },
    { label: 'Fat', value: 14 },
  ],
  week: [
    { day: 'Mo', taken: true },
    { day: 'Tu', taken: true },
    { day: 'We', taken: true },
    { day: 'Th', taken: true },
    { day: 'Fr', taken: true },
    { day: 'Sa', taken: true },
    { day: 'So', taken: false },
  ],
  reminder: { times: '6:00, 22:00', medicationId: 'm4', detail: 'ASS, 500mg BAYER, überzogene Tabletten' },
};

export const onboarding = [
  { image: require('@assets/images/onboarding-1.png'), title: 'Welcome to EdibliX.', body: 'Check whether a food fits your medications, health conditions and diet before you eat it.' },
  { image: require('@assets/images/onboarding-2.png'), title: 'Your health in one place.', body: 'Keep your medications, conditions and diet plan together so every check is about you.' },
  { image: require('@assets/images/onboarding-3.png'), title: 'Scan, type or say it.', body: 'Take a photo, write the ingredients or just tell us what is on your plate.' },
];
