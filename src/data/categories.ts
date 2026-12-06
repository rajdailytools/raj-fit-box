export type CategoryId =
  | 'body-measurements'
  | 'calories-nutrition'
  | 'weight-management'
  | 'workout-strength'
  | 'running-cardio';

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  icon: 'ruler' | 'flame' | 'scale' | 'dumbbell' | 'timer';
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'body-measurements',
    name: 'Body Measurements',
    shortName: 'Body',
    description:
      'Estimate body mass index, circumference-based body fat percentage, and waist-to-height ratio.',
    icon: 'ruler',
  },
  {
    id: 'calories-nutrition',
    name: 'Calories & Nutrition',
    shortName: 'Nutrition',
    description:
      'Plan daily energy expenditure, basal metabolic rate, protein intake, macronutrients, and daily hydration.',
    icon: 'flame',
  },
  {
    id: 'weight-management',
    name: 'Weight Management',
    shortName: 'Weight',
    description:
      'Explore goal-oriented daily calorie targets and multi-formula healthy weight reference ranges.',
    icon: 'scale',
  },
  {
    id: 'workout-strength',
    name: 'Workout & Strength',
    shortName: 'Strength',
    description:
      'Estimate one-rep max loads, time between sets accurately, and estimate session calorie burn via MET values.',
    icon: 'dumbbell',
  },
  {
    id: 'running-cardio',
    name: 'Running & Cardio',
    shortName: 'Running',
    description:
      'Calculate running pace per kilometre or mile, race finish projections, and average running speed.',
    icon: 'timer',
  },
];

export function getCategoryById(id: CategoryId): CategoryMeta {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ?? CATEGORIES[0];
}
