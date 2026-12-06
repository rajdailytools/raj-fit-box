/**
 * RajFitBox Pure Calculation Engine
 * All fitness, nutrition, measurement, running, and strength formulas
 * separated cleanly from React UI components with strict validation.
 */

export type UnitSystem = 'metric' | 'imperial';
export type SexParameter = 'male' | 'female';

// Conversion helpers
export const LB_TO_KG = 0.45359237;
export const KG_TO_LB = 2.2046226218;
export const IN_TO_CM = 2.54;
export const CM_TO_IN = 1 / 2.54;
export const MI_TO_KM = 1.609344;
export const KM_TO_MI = 1 / 1.609344;

export function roundTo(value: number, decimals = 1): number {
  const factor = Math.pow(10, decimals);
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function feetInchesToCm(feet: number, inches: number): number {
  return (feet * 12 + inches) * IN_TO_CM;
}

export function formatDuration(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return '00:00';
  const rounded = Math.round(totalSeconds);
  const hours = Math.floor(rounded / 3600);
  const minutes = Math.floor((rounded % 3600) / 60);
  const seconds = rounded % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${minutes}:${pad(seconds)}`;
}

/* ============================================================================
 * 1. BMI CALCULATOR
 * ========================================================================== */
export interface BmiResult {
  bmi: number;
  category: string;
  tone: 'info' | 'optimal' | 'caution' | 'alert';
  healthyWeightMinKg: number;
  healthyWeightMaxKg: number;
  healthyWeightMinLb: number;
  healthyWeightMaxLb: number;
  heightMeters: number;
  weightKg: number;
}

export function calculateBmi(weightKg: number, heightCm: number): BmiResult {
  if (!Number.isFinite(weightKg) || weightKg <= 0) {
    throw new Error('Please enter a weight greater than zero.');
  }
  if (!Number.isFinite(heightCm) || heightCm <= 0) {
    throw new Error('Please enter a height greater than zero.');
  }
  if (heightCm < 50 || heightCm > 280) {
    throw new Error('Please enter a realistic height between 50 cm and 280 cm.');
  }
  if (weightKg < 10 || weightKg > 450) {
    throw new Error('Please enter a realistic weight between 10 kg and 450 kg.');
  }

  const heightMeters = heightCm / 100;
  const rawBmi = weightKg / (heightMeters * heightMeters);
  const bmi = roundTo(rawBmi, 1);

  let category = 'Normal weight';
  let tone: BmiResult['tone'] = 'optimal';

  if (bmi < 18.5) {
    category = 'Underweight';
    tone = 'info';
  } else if (bmi < 25) {
    category = 'Normal weight';
    tone = 'optimal';
  } else if (bmi < 30) {
    category = 'Overweight';
    tone = 'caution';
  } else if (bmi < 35) {
    category = 'Obesity (Class I)';
    tone = 'alert';
  } else if (bmi < 40) {
    category = 'Obesity (Class II)';
    tone = 'alert';
  } else {
    category = 'Obesity (Class III)';
    tone = 'alert';
  }

  const healthyWeightMinKg = roundTo(18.5 * heightMeters * heightMeters, 1);
  const healthyWeightMaxKg = roundTo(24.9 * heightMeters * heightMeters, 1);

  return {
    bmi,
    category,
    tone,
    healthyWeightMinKg,
    healthyWeightMaxKg,
    healthyWeightMinLb: roundTo(healthyWeightMinKg * KG_TO_LB, 1),
    healthyWeightMaxLb: roundTo(healthyWeightMaxKg * KG_TO_LB, 1),
    heightMeters: roundTo(heightMeters, 2),
    weightKg: roundTo(weightKg, 1),
  };
}

/* ============================================================================
 * 2. BMR CALCULATOR (Mifflin-St Jeor)
 * ========================================================================== */
export interface BmrResult {
  bmr: number;
  dailyBreakdown: { label: string; multiplier: number; calories: number }[];
}

export const ACTIVITY_MULTIPLIERS = [
  {
    id: 'sedentary',
    label: 'Sedentary',
    description: 'Desk job, little or no structured exercise',
    multiplier: 1.2,
  },
  {
    id: 'light',
    label: 'Lightly Active',
    description: 'Light exercise or sports 1–3 days per week',
    multiplier: 1.375,
  },
  {
    id: 'moderate',
    label: 'Moderately Active',
    description: 'Moderate exercise 3–5 days per week',
    multiplier: 1.55,
  },
  {
    id: 'very',
    label: 'Very Active',
    description: 'Hard exercise or sports 6–7 days per week',
    multiplier: 1.725,
  },
  {
    id: 'extra',
    label: 'Extra Active',
    description: 'Very hard training twice daily or physical job',
    multiplier: 1.9,
  },
] as const;

export type ActivityLevelId = (typeof ACTIVITY_MULTIPLIERS)[number]['id'];

export function calculateBmr(
  weightKg: number,
  heightCm: number,
  age: number,
  sex: SexParameter
): BmrResult {
  if (!Number.isFinite(age) || age < 13 || age > 110) {
    throw new Error('Please enter an age between 13 and 110 years.');
  }
  if (!Number.isFinite(weightKg) || weightKg < 20 || weightKg > 450) {
    throw new Error('Please enter a valid weight between 20 kg and 450 kg.');
  }
  if (!Number.isFinite(heightCm) || heightCm < 90 || heightCm > 260) {
    throw new Error('Please enter a valid height between 90 cm and 260 cm.');
  }

  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  const rawBmr = sex === 'male' ? base + 5 : base - 161;
  const bmr = Math.max(500, Math.round(rawBmr));

  return {
    bmr,
    dailyBreakdown: ACTIVITY_MULTIPLIERS.map((a) => ({
      label: a.label,
      multiplier: a.multiplier,
      calories: Math.round(bmr * a.multiplier),
    })),
  };
}

/* ============================================================================
 * 3. TDEE CALCULATOR
 * ========================================================================== */
export interface TdeeResult {
  tdee: number;
  bmr: number;
  multiplier: number;
  activityLabel: string;
  weeklyCalories: number;
  mildDeficit: number;
  mildSurplus: number;
}

export function calculateTdee(bmr: number, activityId: ActivityLevelId): TdeeResult {
  if (!Number.isFinite(bmr) || bmr < 500 || bmr > 6000) {
    throw new Error('Please enter a valid BMR between 500 and 6,000 kcal/day.');
  }
  const activity = ACTIVITY_MULTIPLIERS.find((item) => item.id === activityId);
  if (!activity) {
    throw new Error('Please select a valid activity level.');
  }

  const tdee = Math.round(bmr * activity.multiplier);

  return {
    tdee,
    bmr: Math.round(bmr),
    multiplier: activity.multiplier,
    activityLabel: activity.label,
    weeklyCalories: tdee * 7,
    mildDeficit: Math.max(1200, tdee - 300),
    mildSurplus: tdee + 300,
  };
}

/* ============================================================================
 * 4. CALORIE CALCULATOR
 * ========================================================================== */
export type WeightGoal = 'maintain' | 'lose' | 'gain';
export type GoalPace = 'mild' | 'moderate';

export interface CalorieResult {
  bmr: number;
  tdee: number;
  targetCalories: number;
  adjustment: number;
  goalLabel: string;
  mildTarget: number;
  moderateTarget: number;
}

export function calculateDailyCalories(
  weightKg: number,
  heightCm: number,
  age: number,
  sex: SexParameter,
  activityId: ActivityLevelId,
  goal: WeightGoal,
  pace: GoalPace = 'moderate'
): CalorieResult {
  const { bmr } = calculateBmr(weightKg, heightCm, age, sex);
  const { tdee } = calculateTdee(bmr, activityId);

  const delta = pace === 'mild' ? 250 : 500;
  let adjustment = 0;
  let goalLabel = 'Maintain current weight';

  if (goal === 'lose') {
    adjustment = -delta;
    goalLabel = pace === 'mild' ? 'Gradual weight loss (~250 kcal deficit)' : 'Moderate weight loss (~500 kcal deficit)';
  } else if (goal === 'gain') {
    adjustment = delta;
    goalLabel = pace === 'mild' ? 'Gradual weight gain (~250 kcal surplus)' : 'Moderate weight gain (~500 kcal surplus)';
  }

  const targetCalories = Math.max(1200, tdee + adjustment);
  const mildTarget = goal === 'lose' ? Math.max(1200, tdee - 250) : goal === 'gain' ? tdee + 250 : tdee;
  const moderateTarget = goal === 'lose' ? Math.max(1200, tdee - 500) : goal === 'gain' ? tdee + 500 : tdee;

  return {
    bmr,
    tdee,
    targetCalories,
    adjustment: targetCalories - tdee,
    goalLabel,
    mildTarget,
    moderateTarget,
  };
}

/* ============================================================================
 * 5. PROTEIN CALCULATOR
 * ========================================================================== */
export type ProteinGoal = 'general' | 'fat-loss' | 'muscle-gain' | 'endurance';

export const PROTEIN_GOAL_PRESETS: Record<
  ProteinGoal,
  { label: string; minPerKg: number; maxPerKg: number; defaultPerKg: number; note: string }
> = {
  general: {
    label: 'General Health & Fitness',
    minPerKg: 0.8,
    maxPerKg: 1.2,
    defaultPerKg: 1.0,
    note: 'Baseline daily intake for general adult maintenance and light activity.',
  },
  endurance: {
    label: 'Endurance & Cardio Training',
    minPerKg: 1.2,
    maxPerKg: 1.6,
    defaultPerKg: 1.4,
    note: 'Supports muscular repair during regular running, cycling, or aerobic training.',
  },
  'muscle-gain': {
    label: 'Strength & Muscle Building',
    minPerKg: 1.6,
    maxPerKg: 2.2,
    defaultPerKg: 1.8,
    note: 'Common sports-nutrition range for resistance training and muscle hypertrophy.',
  },
  'fat-loss': {
    label: 'Fat Loss / Lean Retention',
    minPerKg: 1.6,
    maxPerKg: 2.2,
    defaultPerKg: 1.9,
    note: 'Higher relative protein can help support satiety and lean tissue retention in a deficit.',
  },
};

export interface ProteinResult {
  targetGrams: number;
  minGrams: number;
  maxGrams: number;
  gramsPerKg: number;
  gramsPerLb: number;
  caloriesFromProtein: number;
  perThreeMeals: number;
  perFourMeals: number;
}

export function calculateProtein(
  weightKg: number,
  gramsPerKg: number,
  goal: ProteinGoal
): ProteinResult {
  if (!Number.isFinite(weightKg) || weightKg < 20 || weightKg > 350) {
    throw new Error('Please enter a body weight between 20 kg and 350 kg.');
  }
  if (!Number.isFinite(gramsPerKg) || gramsPerKg < 0.6 || gramsPerKg > 3.0) {
    throw new Error('Please select a protein factor between 0.6 and 3.0 g/kg.');
  }

  const preset = PROTEIN_GOAL_PRESETS[goal];
  const targetGrams = Math.round(weightKg * gramsPerKg);
  const minGrams = Math.round(weightKg * preset.minPerKg);
  const maxGrams = Math.round(weightKg * preset.maxPerKg);

  return {
    targetGrams,
    minGrams,
    maxGrams,
    gramsPerKg: roundTo(gramsPerKg, 2),
    gramsPerLb: roundTo(gramsPerKg / KG_TO_LB, 2),
    caloriesFromProtein: targetGrams * 4,
    perThreeMeals: Math.round(targetGrams / 3),
    perFourMeals: Math.round(targetGrams / 4),
  };
}

/* ============================================================================
 * 6. IDEAL WEIGHT CALCULATOR
 * ========================================================================== */
export interface IdealWeightFormulaOutput {
  name: string;
  year: number;
  weightKg: number;
  weightLb: number;
  note: string;
}

export interface IdealWeightResult {
  formulas: IdealWeightFormulaOutput[];
  bmiRangeMinKg: number;
  bmiRangeMaxKg: number;
  bmiRangeMinLb: number;
  bmiRangeMaxLb: number;
  belowFiveFeetNote: boolean;
}

export function calculateIdealWeight(heightCm: number, sex: SexParameter): IdealWeightResult {
  if (!Number.isFinite(heightCm) || heightCm < 100 || heightCm > 250) {
    throw new Error('Please enter a height between 100 cm and 250 cm.');
  }

  const totalInches = heightCm * CM_TO_IN;
  const inchesOverFiveFeet = Math.max(0, totalInches - 60);
  const heightM = heightCm / 100;

  const devine = sex === 'male' ? 50 + 2.3 * inchesOverFiveFeet : 45.5 + 2.3 * inchesOverFiveFeet;
  const robinson = sex === 'male' ? 52 + 1.9 * inchesOverFiveFeet : 49 + 1.7 * inchesOverFiveFeet;
  const miller = sex === 'male' ? 56.2 + 1.41 * inchesOverFiveFeet : 53.1 + 1.36 * inchesOverFiveFeet;
  const hamwi = sex === 'male' ? 48 + 2.7 * inchesOverFiveFeet : 45.5 + 2.2 * inchesOverFiveFeet;

  const bmiRangeMinKg = roundTo(18.5 * heightM * heightM, 1);
  const bmiRangeMaxKg = roundTo(24.9 * heightM * heightM, 1);

  return {
    formulas: [
      {
        name: 'Robinson Formula',
        year: 1983,
        weightKg: roundTo(robinson, 1),
        weightLb: roundTo(robinson * KG_TO_LB, 1),
        note: 'Modification of the Devine formula widely referenced in general estimates.',
      },
      {
        name: 'Miller Formula',
        year: 1983,
        weightKg: roundTo(miller, 1),
        weightLb: roundTo(miller * KG_TO_LB, 1),
        note: 'Derived from Metropolitan Life insurance height-weight tables.',
      },
      {
        name: 'Devine Formula',
        year: 1974,
        weightKg: roundTo(devine, 1),
        weightLb: roundTo(devine * KG_TO_LB, 1),
        note: 'Originally developed for clinical pharmaceutical dosing calculations.',
      },
      {
        name: 'Hamwi Formula',
        year: 1964,
        weightKg: roundTo(hamwi, 1),
        weightLb: roundTo(hamwi * KG_TO_LB, 1),
        note: 'Early clinical rule-of-thumb developed for rapid bedside reference.',
      },
    ],
    bmiRangeMinKg,
    bmiRangeMaxKg,
    bmiRangeMinLb: roundTo(bmiRangeMinKg * KG_TO_LB, 1),
    bmiRangeMaxLb: roundTo(bmiRangeMaxKg * KG_TO_LB, 1),
    belowFiveFeetNote: totalInches < 60,
  };
}

/* ============================================================================
 * 7. BODY FAT CALCULATOR (U.S. Navy Circumference Method)
 * ========================================================================== */
export interface BodyFatResult {
  bodyFatPercent: number;
  category: string;
  fatMassKg?: number;
  leanMassKg?: number;
}

export function calculateBodyFatNavy(params: {
  sex: SexParameter;
  heightCm: number;
  waistCm: number;
  neckCm: number;
  hipCm?: number;
  weightKg?: number;
}): BodyFatResult {
  const { sex, heightCm, waistCm, neckCm, hipCm, weightKg } = params;

  if (!Number.isFinite(heightCm) || heightCm < 100 || heightCm > 250) {
    throw new Error('Please enter a valid height between 100 cm and 250 cm.');
  }
  if (!Number.isFinite(waistCm) || waistCm < 40 || waistCm > 220) {
    throw new Error('Please enter a valid waist circumference.');
  }
  if (!Number.isFinite(neckCm) || neckCm < 20 || neckCm > 80) {
    throw new Error('Please enter a valid neck circumference.');
  }

  let rawBodyFat: number;

  if (sex === 'male') {
    const diff = waistCm - neckCm;
    if (diff <= 1) {
      throw new Error('Waist circumference must be greater than neck circumference for the U.S. Navy equation.');
    }
    const denom = 1.0324 - 0.19077 * Math.log10(diff) + 0.15456 * Math.log10(heightCm);
    if (denom <= 0) {
      throw new Error('Measurements produced an invalid denominator. Please double-check your tape measurements.');
    }
    rawBodyFat = 495 / denom - 450;
  } else {
    if (hipCm === undefined || !Number.isFinite(hipCm) || hipCm < 50 || hipCm > 220) {
      throw new Error('Please enter a valid hip circumference for the female equation.');
    }
    const diff = waistCm + hipCm - neckCm;
    if (diff <= 1) {
      throw new Error('Waist plus hip circumference must exceed neck circumference.');
    }
    const denom = 1.29579 - 0.35004 * Math.log10(diff) + 0.221 * Math.log10(heightCm);
    if (denom <= 0) {
      throw new Error('Measurements produced an invalid denominator. Please double-check your tape measurements.');
    }
    rawBodyFat = 495 / denom - 450;
  }

  if (!Number.isFinite(rawBodyFat) || rawBodyFat < 2 || rawBodyFat > 65) {
    throw new Error(
      'Calculated value is outside a plausible human range (2%–65%). Please double-check units and tape measurements.'
    );
  }

  const bodyFatPercent = roundTo(rawBodyFat, 1);

  // ACE General Reference Categories
  let category = 'Fitness';
  if (sex === 'male') {
    if (bodyFatPercent < 6) category = 'Essential Fat Range';
    else if (bodyFatPercent < 14) category = 'Athletes Range';
    else if (bodyFatPercent < 18) category = 'Fitness Range';
    else if (bodyFatPercent < 25) category = 'Average Range';
    else category = 'Above Average Range';
  } else {
    if (bodyFatPercent < 14) category = 'Essential Fat Range';
    else if (bodyFatPercent < 21) category = 'Athletes Range';
    else if (bodyFatPercent < 25) category = 'Fitness Range';
    else if (bodyFatPercent < 32) category = 'Average Range';
    else category = 'Above Average Range';
  }

  let fatMassKg: number | undefined;
  let leanMassKg: number | undefined;
  if (weightKg !== undefined && Number.isFinite(weightKg) && weightKg > 20 && weightKg < 400) {
    fatMassKg = roundTo((weightKg * bodyFatPercent) / 100, 1);
    leanMassKg = roundTo(weightKg - fatMassKg, 1);
  }

  return {
    bodyFatPercent,
    category,
    fatMassKg,
    leanMassKg,
  };
}

/* ============================================================================
 * 8. WATER INTAKE CALCULATOR
 * ========================================================================== */
export type HydrationActivity = 'low' | 'moderate' | 'high' | 'athlete';
export type ClimateType = 'temperate' | 'warm' | 'hot';

export interface WaterIntakeResult {
  minLiters: number;
  maxLiters: number;
  minOunces: number;
  maxOunces: number;
  minCups: number;
  maxCups: number;
  minMl: number;
  maxMl: number;
}

export function calculateWaterIntake(
  weightKg: number,
  activity: HydrationActivity,
  climate: ClimateType
): WaterIntakeResult {
  if (!Number.isFinite(weightKg) || weightKg < 20 || weightKg > 350) {
    throw new Error('Please enter a body weight between 20 kg and 350 kg.');
  }

  const activityAddMl: Record<HydrationActivity, number> = {
    low: 0,
    moderate: 350,
    high: 700,
    athlete: 1050,
  };

  const climateAddMl: Record<ClimateType, number> = {
    temperate: 0,
    warm: 350,
    hot: 700,
  };

  const baseMinMl = weightKg * 30;
  const baseMaxMl = weightKg * 35;
  const extraMl = activityAddMl[activity] + climateAddMl[climate];

  const minMl = Math.round(baseMinMl + extraMl);
  const maxMl = Math.round(baseMaxMl + extraMl);

  return {
    minMl,
    maxMl,
    minLiters: roundTo(minMl / 1000, 2),
    maxLiters: roundTo(maxMl / 1000, 2),
    minOunces: Math.round(minMl * 0.033814),
    maxOunces: Math.round(maxMl * 0.033814),
    minCups: roundTo(minMl / 250, 1),
    maxCups: roundTo(maxMl / 250, 1),
  };
}

/* ============================================================================
 * 9. MACRO CALCULATOR
 * ========================================================================== */
export interface MacroResult {
  calories: number;
  proteinGrams: number;
  proteinCalories: number;
  proteinPercent: number;
  carbGrams: number;
  carbCalories: number;
  carbPercent: number;
  fatGrams: number;
  fatCalories: number;
  fatPercent: number;
}

export function calculateMacros(
  dailyCalories: number,
  proteinPercent: number,
  carbPercent: number,
  fatPercent: number
): MacroResult {
  if (!Number.isFinite(dailyCalories) || dailyCalories < 800 || dailyCalories > 10000) {
    throw new Error('Please enter a daily calorie target between 800 and 10,000 kcal.');
  }
  if (
    !Number.isFinite(proteinPercent) ||
    !Number.isFinite(carbPercent) ||
    !Number.isFinite(fatPercent) ||
    proteinPercent < 0 ||
    carbPercent < 0 ||
    fatPercent < 0
  ) {
    throw new Error('Macronutrient percentages must be zero or positive numbers.');
  }

  const totalPct = roundTo(proteinPercent + carbPercent + fatPercent, 2);
  if (Math.abs(totalPct - 100) > 0.01) {
    throw new Error(`Percentages must add up to 100% (currently ${totalPct}%).`);
  }

  const proteinCalories = Math.round((dailyCalories * proteinPercent) / 100);
  const carbCalories = Math.round((dailyCalories * carbPercent) / 100);
  const fatCalories = Math.round((dailyCalories * fatPercent) / 100);

  return {
    calories: Math.round(dailyCalories),
    proteinGrams: Math.round(proteinCalories / 4),
    proteinCalories,
    proteinPercent,
    carbGrams: Math.round(carbCalories / 4),
    carbCalories,
    carbPercent,
    fatGrams: Math.round(fatCalories / 9),
    fatCalories,
    fatPercent,
  };
}

/* ============================================================================
 * 10. WAIST-TO-HEIGHT RATIO CALCULATOR
 * ========================================================================== */
export interface WaistToHeightResult {
  ratio: number;
  percentOfHeight: number;
  category: string;
  guidance: string;
  tone: 'info' | 'optimal' | 'caution' | 'alert';
}

export function calculateWaistToHeight(waistCm: number, heightCm: number): WaistToHeightResult {
  if (!Number.isFinite(waistCm) || waistCm < 35 || waistCm > 250) {
    throw new Error('Please enter a valid waist circumference.');
  }
  if (!Number.isFinite(heightCm) || heightCm < 90 || heightCm > 260) {
    throw new Error('Please enter a valid height.');
  }

  const ratio = roundTo(waistCm / heightCm, 2);
  const percentOfHeight = roundTo((waistCm / heightCm) * 100, 1);

  let category = 'Generally Healthy Range';
  let guidance = 'Waist circumference is below half of height, commonly associated with lower central fat accumulation.';
  let tone: WaistToHeightResult['tone'] = 'optimal';

  if (ratio < 0.4) {
    category = 'Very Lean Range (< 0.40)';
    guidance = 'Ratio sits below the standard 0.40–0.49 reference band. Ensure adequate nutrition if unintentionally underweight.';
    tone = 'info';
  } else if (ratio < 0.5) {
    category = 'Healthy Reference Range (0.40–0.49)';
    guidance = 'Falls within the widely cited public-health guideline of keeping waist circumference below half of height.';
    tone = 'optimal';
  } else if (ratio < 0.6) {
    category = 'Increased Central Range (0.50–0.59)';
    guidance = 'Indicates waist circumference is at or above half of height, which may suggest elevated central adiposity.';
    tone = 'caution';
  } else {
    category = 'Higher Central Range (≥ 0.60)';
    guidance = 'Indicates a higher waist-to-height proportion. Consider discussing overall metabolic health with a clinician.';
    tone = 'alert';
  }

  return {
    ratio,
    percentOfHeight,
    category,
    guidance,
    tone,
  };
}

/* ============================================================================
 * 11. PACE CALCULATOR
 * ========================================================================== */
export interface PaceResult {
  pacePerKmSeconds: number;
  pacePerMileSeconds: number;
  pacePerKmFormatted: string;
  pacePerMileFormatted: string;
  speedKmh: number;
  speedMph: number;
  projections: { distanceLabel: string; timeFormatted: string }[];
}

export function calculatePace(
  distance: number,
  distanceUnit: 'km' | 'mi',
  totalSeconds: number
): PaceResult {
  if (!Number.isFinite(distance) || distance <= 0) {
    throw new Error('Please enter a distance greater than zero.');
  }
  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) {
    throw new Error('Please enter a total time greater than zero.');
  }

  const distanceKm = distanceUnit === 'km' ? distance : distance * MI_TO_KM;
  const distanceMi = distanceUnit === 'mi' ? distance : distance * KM_TO_MI;

  const pacePerKmSeconds = totalSeconds / distanceKm;
  const pacePerMileSeconds = totalSeconds / distanceMi;
  const hours = totalSeconds / 3600;

  const speedKmh = roundTo(distanceKm / hours, 2);
  const speedMph = roundTo(distanceMi / hours, 2);

  const projectionDistances = [
    { label: '5K (5 km)', km: 5 },
    { label: '10K (10 km)', km: 10 },
    { label: 'Half Marathon (21.1 km)', km: 21.0975 },
    { label: 'Marathon (42.2 km)', km: 42.195 },
  ];

  return {
    pacePerKmSeconds,
    pacePerMileSeconds,
    pacePerKmFormatted: formatDuration(pacePerKmSeconds),
    pacePerMileFormatted: formatDuration(pacePerMileSeconds),
    speedKmh,
    speedMph,
    projections: projectionDistances.map((item) => ({
      distanceLabel: item.label,
      timeFormatted: formatDuration(pacePerKmSeconds * item.km),
    })),
  };
}

/* ============================================================================
 * 12. RUNNING SPEED CALCULATOR
 * ========================================================================== */
export interface RunningSpeedResult {
  kmh: number;
  mph: number;
  metersPerSecond: number;
  pacePerKmFormatted: string;
  pacePerMileFormatted: string;
}

export function calculateRunningSpeed(
  distance: number,
  unit: 'km' | 'mi' | 'm',
  totalSeconds: number
): RunningSpeedResult {
  if (!Number.isFinite(distance) || distance <= 0) {
    throw new Error('Please enter a distance greater than zero.');
  }
  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) {
    throw new Error('Please enter a duration greater than zero.');
  }

  const distanceKm = unit === 'km' ? distance : unit === 'mi' ? distance * MI_TO_KM : distance / 1000;
  const distanceMi = distanceKm * KM_TO_MI;
  const distanceMeters = distanceKm * 1000;
  const hours = totalSeconds / 3600;

  return {
    kmh: roundTo(distanceKm / hours, 2),
    mph: roundTo(distanceMi / hours, 2),
    metersPerSecond: roundTo(distanceMeters / totalSeconds, 2),
    pacePerKmFormatted: formatDuration(totalSeconds / distanceKm),
    pacePerMileFormatted: formatDuration(totalSeconds / distanceMi),
  };
}

/* ============================================================================
 * 13. ONE REP MAX CALCULATOR (Epley + Brzycki + Lombardi)
 * ========================================================================== */
export interface OneRepMaxResult {
  epley: number;
  brzycki: number;
  lombardi: number;
  unit: 'kg' | 'lb';
  percentages: { percent: number; weight: number; typicalReps: string }[];
}

export function calculateOneRepMax(
  weight: number,
  reps: number,
  unit: 'kg' | 'lb'
): OneRepMaxResult {
  if (!Number.isFinite(weight) || weight <= 0 || weight > 1500) {
    throw new Error('Please enter a lifted weight greater than zero.');
  }
  if (!Number.isFinite(reps) || !Number.isInteger(reps) || reps < 1 || reps > 30) {
    throw new Error('Please enter a whole number of repetitions between 1 and 30.');
  }

  const epley = reps === 1 ? weight : weight * (1 + reps / 30);
  const brzycki = reps === 1 ? weight : (weight * 36) / (37 - reps);
  const lombardi = reps === 1 ? weight : weight * Math.pow(reps, 0.1);

  const tablePercents = [
    { percent: 95, typicalReps: '2 reps' },
    { percent: 90, typicalReps: '3–4 reps' },
    { percent: 85, typicalReps: '5–6 reps' },
    { percent: 80, typicalReps: '7–8 reps' },
    { percent: 75, typicalReps: '9–10 reps' },
    { percent: 70, typicalReps: '11–12 reps' },
    { percent: 65, typicalReps: '13–15 reps' },
    { percent: 60, typicalReps: '16–20 reps' },
  ];

  return {
    epley: roundTo(epley, 1),
    brzycki: roundTo(brzycki, 1),
    lombardi: roundTo(lombardi, 1),
    unit,
    percentages: tablePercents.map((row) => ({
      percent: row.percent,
      weight: roundTo((epley * row.percent) / 100, 1),
      typicalReps: row.typicalReps,
    })),
  };
}

/* ============================================================================
 * 15. WORKOUT CALORIE ESTIMATOR (MET-based)
 * ========================================================================== */
export interface WorkoutActivityMet {
  id: string;
  label: string;
  met: number;
  category: string;
}

export const WORKOUT_MET_ACTIVITIES: WorkoutActivityMet[] = [
  { id: 'walking-brisk', label: 'Brisk Walking (5.5 km/h)', met: 3.8, category: 'Cardio' },
  { id: 'jogging', label: 'Jogging (General)', met: 7.0, category: 'Running' },
  { id: 'running-moderate', label: 'Running (9.7 km/h / 6 mph)', met: 9.8, category: 'Running' },
  { id: 'running-fast', label: 'Running (12 km/h / 7.5 mph)', met: 11.5, category: 'Running' },
  { id: 'cycling-moderate', label: 'Cycling (Moderate Effort)', met: 7.5, category: 'Cycling' },
  { id: 'cycling-vigorous', label: 'Cycling (Vigorous / Indoor Spin)', met: 10.0, category: 'Cycling' },
  { id: 'strength-moderate', label: 'Strength Training (Moderate)', met: 3.5, category: 'Strength' },
  { id: 'strength-vigorous', label: 'Strength Training (Vigorous)', met: 6.0, category: 'Strength' },
  { id: 'hiit-circuit', label: 'HIIT / Circuit Training', met: 8.0, category: 'Conditioning' },
  { id: 'swimming-moderate', label: 'Swimming Laps (Moderate)', met: 5.8, category: 'Aquatics' },
  { id: 'jump-rope', label: 'Jump Rope (Moderate)', met: 11.8, category: 'Conditioning' },
  { id: 'rowing-moderate', label: 'Rowing Machine (Moderate)', met: 7.0, category: 'Cardio' },
  { id: 'elliptical', label: 'Elliptical Trainer (Moderate)', met: 5.0, category: 'Cardio' },
  { id: 'stair-climbing', label: 'Stair Climber / StepMill', met: 8.0, category: 'Cardio' },
  { id: 'yoga-hatha', label: 'Yoga (Hatha / Restorative)', met: 2.5, category: 'Mobility' },
  { id: 'yoga-power', label: 'Power Yoga / Vinyasa', met: 4.0, category: 'Mobility' },
  { id: 'custom', label: 'Custom MET Value', met: 5.0, category: 'Custom' },
];

export interface WorkoutCalorieResult {
  totalCalories: number;
  caloriesPerMinute: number;
  caloriesPerHour: number;
  met: number;
  durationMinutes: number;
}

export function calculateWorkoutCalories(
  weightKg: number,
  met: number,
  durationMinutes: number
): WorkoutCalorieResult {
  if (!Number.isFinite(weightKg) || weightKg < 20 || weightKg > 350) {
    throw new Error('Please enter a body weight between 20 kg and 350 kg.');
  }
  if (!Number.isFinite(met) || met < 0.9 || met > 25) {
    throw new Error('Please enter a MET value between 0.9 and 25.');
  }
  if (!Number.isFinite(durationMinutes) || durationMinutes <= 0 || durationMinutes > 720) {
    throw new Error('Please enter a workout duration between 1 and 720 minutes.');
  }

  // Standard ACSM MET equation: kcal/min = (MET * 3.5 * weightKg) / 200
  const caloriesPerMinute = (met * 3.5 * weightKg) / 200;
  const totalCalories = caloriesPerMinute * durationMinutes;

  return {
    totalCalories: Math.round(totalCalories),
    caloriesPerMinute: roundTo(caloriesPerMinute, 1),
    caloriesPerHour: Math.round(caloriesPerMinute * 60),
    met: roundTo(met, 1),
    durationMinutes: roundTo(durationMinutes, 1),
  };
}
