export type FieldValues = Record<string, string>;

type Base = { key: string; label: string; required?: boolean };
export type Field =
  | (Base & { type: 'text'; hint?: string; numeric?: boolean })
  | (Base & { type: 'select'; options: string[] })
  | (Base & { type: 'stepper'; start: number; max?: number })
  | (Base & { type: 'date' })
  | (Base & { type: 'note'; hint: string });

const text = (key: string, label: string, extra: { hint?: string; numeric?: boolean; required?: boolean } = {}): Field => ({ type: 'text', key, label, ...extra });
const select = (key: string, label: string, options: string[], required?: boolean): Field => ({ type: 'select', key, label, options, required });
const stepper = (key: string, label: string, start: number): Field => ({ type: 'stepper', key, label, start });
const startDate: Field = { type: 'date', key: 'startDate', label: 'Start date' };
const note = (hint = 'You can add any other information that you want to share here'): Field => ({ type: 'note', key: 'note', label: 'Note', hint });

const YES_NO = ['Yes', 'No'];
const range = (from: number, to: number, step = 1) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => String(from + i * step));

export const personalFields: Field[] = [
  select('age', 'Age', range(18, 100), true),
  select('sex', 'Sex', ['Female', 'Male', 'Intersex', 'Prefer not to say']),
  select('height', 'Height (cm)', range(140, 210)),
  select('weight', 'Weight (kg)', range(40, 180)),
  select('pregnant', 'Pregnant (if applicable)', [...YES_NO, 'Not applicable']),
  select('breastfeeding', 'Breastfeeding', [...YES_NO, 'Not applicable']),
  select('alcohol', 'Alcohol use', ['Never', 'Occasionally', 'Weekly', 'Daily']),
  select('smoking', 'Smoking / vaping', ['Never', 'Former', 'Occasionally', 'Daily']),
  select('caffeine', 'Caffeine intake', ['None', '1 cup / day', '2–3 cups / day', '4+ cups / day']),
  note(),
];

export const medicationFields: Field[] = [
  text('name', 'Medication name', { required: true }),
  text('dose', 'Dose'),
  select('frequency', 'Frequency', ['Once daily', 'Twice daily', 'Three times daily', 'Weekly', 'As needed']),
  select('route', 'Route', ['Oral', 'Injection', 'Topical', 'Inhaled', 'Other']),
  select('when', 'When do you take it?', ['Morning', 'Noon', 'Evening', 'Bedtime']),
  select('withFood', 'With food or empty stomach?', ['With food', 'Empty stomach', 'Either']),
  startDate,
  note(),
];

export const diseaseFields: Field[] = [
  text('name', 'Name', { required: true }),
  text('severity', 'Severity'),
  select('pregnancy', 'Pregnant / breastfeeding (if applicable)', [...YES_NO, 'Not applicable']),
  select('allergies', 'Allergies', YES_NO),
  note(),
];

export const foodFields: Field[] = [
  text('name', 'Food Name', { hint: 'e.g. Chicken Salad', required: true }),
  text('ingredients', 'Ingredients', { hint: 'e.g. chicken, lettuce, olive oil' }),
  text('portion', 'Portion Size', { hint: 'e.g. 1 bowl, 250 g, 2 slices' }),
  { type: 'note', key: 'note', label: 'Note', hint: 'Any extra details' },
];

export type DietType = 'mediterranean' | 'keto' | 'dash' | 'fasting' | 'protein';

export const diets: Record<DietType, { option: string; title: string; fields: Field[] }> = {
  mediterranean: {
    option: 'Mediterranean',
    title: 'Mediterranean Diet',
    fields: [
      select('oil', 'Primary oil source', ['Extra Virgin Olive Oil', 'Butter', 'Cheese', 'Honey', 'Other']),
      stepper('fish', 'Weekly fish servings', 2),
      stepper('produce', 'Daily fruit/veg servings', 5),
      stepper('wine', 'Red wine consumption', 0),
      startDate,
      note('e.g., Mention any specific allergies (like nuts or shellfish) or your primary goal, such as improving heart health or increasing plant-based meals.'),
    ],
  },
  keto: {
    option: 'Ketogenic (Keto)',
    title: 'Ketogenic (Keto) Diet',
    fields: [
      select('carbs', 'Daily net carb limit', ['No carb <5', 'Low carb <20', 'Med carb <50']),
      select('ratio', 'Fat-to-Protein ratio', ['3:1', '4:1']),
      select('ketones', 'Ketone testing method', ['Urine strips', 'Blood meter', 'Breath', 'None']),
      select('electrolytes', 'Electrolyte supplementation', ['Sodium', 'Magnesium', 'Potassium']),
      startDate,
      note("e.g., List your 'Keto Flu' symptoms, specific brands of MCT oil you use, or your target blood ketone levels (mmol/L)."),
    ],
  },
  dash: {
    option: 'DASH',
    title: 'DASH Diet',
    fields: [
      select('sodium', 'Daily sodium goal', ['1,500mg', '2,300mg']),
      stepper('dairy', 'Servings of dairy', 2),
      startDate,
      note('e.g., Record your baseline blood pressure reading or list high-potassium foods you plan to integrate, like spinach and sweet potatoes.'),
    ],
  },
  fasting: {
    option: 'Intermittent Fasting (IF)',
    title: 'Intermittent Fasting',
    fields: [
      select('fasting', 'Fasting window (hours)', ['12', '14', '16', '18', '20']),
      select('eating', 'Eating window (hours)', ['4', '6', '8', '10', '12']),
      select('meds', 'Do you take meds during fast', YES_NO),
      select('caffeine', 'Caffeine during fast', YES_NO),
      startDate,
      note("e.g., Describe your energy levels during the fast, or list specific 'clean' beverages you drink (like black coffee or herbal tea) to stay hydrated."),
    ],
  },
  protein: {
    option: 'High-Protein / Fitness Diet',
    title: 'High-Protein / Fitness Diet',
    fields: [
      select('level', 'Protein level', ['Moderate', 'High', 'Very high']),
      select('creatine', 'Creatine use', YES_NO),
      select('preworkout', 'Pre-workout or caffeine', YES_NO),
      select('dairy', 'Heavy dairy intake', YES_NO),
      startDate,
      note('e.g., Note your specific protein source preferences (whey, plant-based, etc.)'),
    ],
  },
};

export const dietTypes = Object.keys(diets) as DietType[];

/** The first "New Diet" step. Picking a type opens that diet's own form. */
export const newDietFields: Field[] = [
  select('type', 'Diet Type', dietTypes.map((t) => diets[t].option), true),
  text('carbs', 'Carb limit (g/day)', { numeric: true }),
  select('fat', 'High-fat intake', YES_NO),
  select('electrolytes', 'Electrolyte supplements', ['None', 'Sodium', 'Magnesium', 'Potassium']),
  select('water', 'Daily water intake', ['Under 1 L', '1–2 L', '2–3 L', 'Over 3 L']),
  startDate,
  note(),
];
