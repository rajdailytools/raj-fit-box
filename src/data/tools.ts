import type { CategoryId } from './categories';

export type ToolIconKey =
  | 'bmi'
  | 'bmr'
  | 'tdee'
  | 'calorie'
  | 'protein'
  | 'ideal-weight'
  | 'body-fat'
  | 'water'
  | 'macro'
  | 'waist-height'
  | 'pace'
  | 'speed'
  | 'one-rep-max'
  | 'rest-timer'
  | 'workout-calories';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ToolMeta {
  id: string;
  slug: string;
  route: string;
  title: string;
  shortTitle: string;
  categoryId: CategoryId;
  description: string;
  intro: string;
  keywords: string[];
  icon: ToolIconKey;
  formulaTitle: string;
  formulaExpression: string;
  formulaExplanation: string;
  exampleTitle: string;
  exampleSteps: string[];
  howToUse: string[];
  disclaimerNote: string;
  relatedSlugs: string[];
  faqs: FaqItem[];
  seoTitle: string;
  seoDescription: string;
}

export const TOOLS: ToolMeta[] = [
  {
    id: 'bmi',
    slug: 'bmi-calculator',
    route: '/tools/bmi-calculator',
    title: 'BMI Calculator',
    shortTitle: 'BMI Calculator',
    categoryId: 'body-measurements',
    description:
      'Calculate your Body Mass Index using metric or imperial units and see standard WHO screening categories.',
    intro:
      'Estimate your Body Mass Index (BMI) in seconds by entering your height and weight in metric or imperial units. View your standard BMI category alongside a healthy BMI weight range for your height.',
    keywords: ['bmi', 'body mass index', 'weight category', 'height weight ratio', 'screening'],
    icon: 'bmi',
    formulaTitle: 'Body Mass Index Formula',
    formulaExpression: 'BMI = Weight (kg) ÷ Height (m)²',
    formulaExplanation:
      'BMI divides body weight in kilograms by height in metres squared. When imperial units are selected, pounds are converted to kilograms (× 0.45359237) and feet/inches are converted to metres (× 0.0254) before applying the same formula.',
    exampleTitle: 'Example: 70 kg at 175 cm',
    exampleSteps: [
      'Convert height to metres: 175 cm ÷ 100 = 1.75 m.',
      'Square the height: 1.75 × 1.75 = 3.0625 m².',
      'Divide weight by squared height: 70 ÷ 3.0625 = 22.9 kg/m² (Normal weight screening range: 18.5–24.9).',
    ],
    howToUse: [
      'Choose Metric (cm, kg) or Imperial (ft/in, lb) units.',
      'Enter your current height and body weight.',
      'Click Calculate BMI to view your score, WHO screening category, and reference weight band.',
      'Use Copy Result to save or share your calculation.',
    ],
    disclaimerNote:
      'BMI is a general population screening measure and does not directly measure body fat, muscle mass, bone density, or health status. It cannot diagnose medical conditions.',
    relatedSlugs: ['waist-to-height-ratio', 'body-fat-calculator', 'ideal-weight-calculator'],
    faqs: [
      {
        question: 'Is BMI accurate for muscular or athletic individuals?',
        answer:
          'BMI does not distinguish between lean muscle mass and body fat. Strength athletes with high muscle mass may fall into the overweight BMI range despite having low body fat. Pairing BMI with waist-to-height ratio or circumference measurements offers broader context.',
      },
      {
        question: 'What is the standard adult normal BMI range?',
        answer:
          'According to World Health Organization guidelines, an adult BMI between 18.5 and 24.9 is classified as the normal weight range, though some regional guidelines use slightly different thresholds.',
      },
      {
        question: 'Does BMI diagnose health conditions?',
        answer:
          'No. BMI is solely a simple height-to-weight screening ratio. A qualified healthcare clinician evaluates many additional markers when assessing personal health.',
      },
    ],
    seoTitle: 'BMI Calculator — Free Body Mass Index Tool | RajFitBox',
    seoDescription:
      'Calculate your Body Mass Index (BMI) in metric or imperial units with standard screening categories, formula breakdown, and reference weight range.',
  },
  {
    id: 'bmr',
    slug: 'bmr-calculator',
    route: '/tools/bmr-calculator',
    title: 'BMR Calculator',
    shortTitle: 'BMR Calculator',
    categoryId: 'calories-nutrition',
    description:
      'Estimate your Basal Metabolic Rate using the Mifflin-St Jeor equation to understand resting energy needs.',
    intro:
      'Calculate your estimated Basal Metabolic Rate (BMR)—the approximate number of calories your body uses each day at complete rest to support breathing, circulation, and cellular maintenance.',
    keywords: ['bmr', 'basal metabolic rate', 'mifflin st jeor', 'resting calories', 'metabolism'],
    icon: 'bmr',
    formulaTitle: 'Mifflin-St Jeor Equation',
    formulaExpression:
      'Male: (10 × kg) + (6.25 × cm) − (5 × age) + 5  |  Female: (10 × kg) + (6.25 × cm) − (5 × age) − 161',
    formulaExplanation:
      'The Mifflin-St Jeor equation (1990) estimates resting energy expenditure using body weight, height, age, and the sex parameter defined in the equation. It is widely used in nutrition planning because it aligns closely with measured resting metabolic rates for many adults.',
    exampleTitle: 'Example: 30-year-old male, 75 kg, 178 cm',
    exampleSteps: [
      'Weight term: 10 × 75 = 750.',
      'Height term: 6.25 × 178 = 1,112.5.',
      'Age term: 5 × 30 = 150.',
      'Combine with male constant (+5): 750 + 1,112.5 − 150 + 5 = 1,718 kcal/day.',
    ],
    howToUse: [
      'Select Metric or Imperial units and choose the equation sex parameter.',
      'Enter your age, height, and current weight.',
      'Click Calculate BMR to see your resting calorie estimate and an activity multiplier preview.',
    ],
    disclaimerNote:
      'BMR equations provide population-based estimates. Actual resting metabolism varies with lean body mass, genetics, hormones, sleep, and medical conditions.',
    relatedSlugs: ['tdee-calculator', 'calorie-calculator', 'macro-calculator'],
    faqs: [
      {
        question: 'Should I eat only my BMR calories to lose weight?',
        answer:
          'BMR reflects energy used at complete rest—excluding walking, working, digesting food, and exercising. Most nutrition plans start from TDEE (Total Daily Energy Expenditure) rather than eating below BMR.',
      },
      {
        question: 'Why does the Mifflin-St Jeor equation include age?',
        answer:
          'Resting metabolic rate typically declines gradually with age, largely due to changes in lean muscle mass and cellular activity.',
      },
      {
        question: 'How do I turn my BMR into total daily calories?',
        answer:
          'Take your calculated BMR and enter it into our TDEE Calculator to apply a lifestyle and exercise activity multiplier.',
      },
    ],
    seoTitle: 'BMR Calculator (Mifflin-St Jeor) — Resting Calories | RajFitBox',
    seoDescription:
      'Estimate your Basal Metabolic Rate (BMR) accurately with the Mifflin-St Jeor formula in metric or imperial units.',
  },
  {
    id: 'tdee',
    slug: 'tdee-calculator',
    route: '/tools/tdee-calculator',
    title: 'TDEE Calculator',
    shortTitle: 'TDEE Calculator',
    categoryId: 'calories-nutrition',
    description:
      'Multiply your BMR by documented activity factors to estimate Total Daily Energy Expenditure.',
    intro:
      'Estimate your Total Daily Energy Expenditure (TDEE) by pairing your Basal Metabolic Rate with a standard physical activity multiplier to find your approximate maintenance calorie level.',
    keywords: ['tdee', 'total daily energy expenditure', 'maintenance calories', 'activity multiplier'],
    icon: 'tdee',
    formulaTitle: 'Activity Multiplier Method',
    formulaExpression: 'TDEE = BMR × Activity Multiplier (1.2 to 1.9)',
    formulaExplanation:
      'TDEE scales resting energy expenditure (BMR) by a physical activity factor reflecting daily movement, occupational activity, and structured workouts: Sedentary (1.2), Lightly Active (1.375), Moderately Active (1.55), Very Active (1.725), and Extra Active (1.9).',
    exampleTitle: 'Example: 1,650 kcal BMR with Moderately Active (1.55)',
    exampleSteps: [
      'Start with BMR = 1,650 kcal/day.',
      'Select Moderately Active multiplier = 1.55 (3–5 days of moderate workouts per week).',
      'Multiply: 1,650 × 1.55 = 2,558 kcal/day estimated maintenance.',
    ],
    howToUse: [
      'Enter your Basal Metabolic Rate (if unsure, compute it first with our BMR Calculator).',
      'Select the activity level that most accurately matches your average week.',
      'Click Calculate TDEE to view daily maintenance calories, weekly total, and mild adjustment benchmarks.',
    ],
    disclaimerNote:
      'TDEE multipliers are general estimates. Real energy expenditure fluctuates daily based on non-exercise movement, workout intensity, and metabolic adaptation.',
    relatedSlugs: ['bmr-calculator', 'calorie-calculator', 'workout-calorie-estimator'],
    faqs: [
      {
        question: 'Which activity level should I choose if I work at a desk and lift 3 times a week?',
        answer:
          'Many people overestimate daily activity. A desk job with 3 moderate 45-minute gym sessions typically falls near Lightly Active (1.375) or between Lightly and Moderately Active.',
      },
      {
        question: 'How can I verify my real maintenance calories?',
        answer:
          'Use your calculated TDEE as a starting baseline for 2–3 weeks while observing average weekly body weight trends, then adjust modestly if needed.',
      },
    ],
    seoTitle: 'TDEE Calculator — Maintenance Calories & Activity Multipliers | RajFitBox',
    seoDescription:
      'Calculate your estimated Total Daily Energy Expenditure (TDEE) from your BMR and weekly activity level with documented multipliers.',
  },
  {
    id: 'calorie',
    slug: 'calorie-calculator',
    route: '/tools/calorie-calculator',
    title: 'Calorie Calculator',
    shortTitle: 'Calorie Calculator',
    categoryId: 'weight-management',
    description:
      'Estimate daily calorie targets to maintain, lose, or gain weight based on your stats and activity.',
    intro:
      'Calculate an estimated daily calorie target tailored to your age, height, weight, weekly activity level, and whether your goal is maintaining, losing, or gaining weight.',
    keywords: ['calorie calculator', 'daily calories', 'weight loss calories', 'bulking calories', 'deficit'],
    icon: 'calorie',
    formulaTitle: 'BMR × Activity ± Goal Adjustment',
    formulaExpression: 'Daily Target = (Mifflin-St Jeor BMR × Activity Multiplier) ± Goal Adjustment',
    formulaExplanation:
      'First, resting energy expenditure is estimated via Mifflin-St Jeor. Next, it is multiplied by your activity factor to estimate maintenance calories (TDEE). Finally, a gradual (±250 kcal) or moderate (±500 kcal) adjustment is applied for weight loss or weight gain goals.',
    exampleTitle: 'Example: Moderate fat loss from 2,400 kcal maintenance',
    exampleSteps: [
      'Estimated BMR = 1,548 kcal/day; Activity = Moderately Active (1.55).',
      'Estimated Maintenance (TDEE) = 2,400 kcal/day.',
      'Apply moderate 500 kcal deficit: 2,400 − 500 = 1,900 kcal/day.',
    ],
    howToUse: [
      'Select your unit system and equation sex parameter.',
      'Enter age, height, weight, and typical weekly activity level.',
      'Choose Maintain, Lose, or Gain weight and select a gradual or moderate pace.',
      'Click Calculate Calories to view maintenance and goal-specific targets.',
    ],
    disclaimerNote:
      'Individual energy requirements vary widely. Calculated calorie targets are informational estimates and do not constitute medical or clinical dietetic advice.',
    relatedSlugs: ['macro-calculator', 'protein-calculator', 'tdee-calculator'],
    faqs: [
      {
        question: 'Is a 250 kcal or 500 kcal adjustment better?',
        answer:
          'Smaller adjustments (~250 kcal/day) are often easier to sustain with less hunger or fatigue, whereas ~500 kcal/day is a common moderate benchmark. Avoid overly restrictive deficits without clinical supervision.',
      },
      {
        question: 'Why does the calculator include a minimum floor note?',
        answer:
          'Very low calorie intakes can make it difficult to meet essential protein, vitamin, and mineral needs. Anyone considering a significant dietary restriction should work with a registered dietitian or physician.',
      },
    ],
    seoTitle: 'Calorie Calculator — Daily Calorie Needs for Weight Goals | RajFitBox',
    seoDescription:
      'Estimate daily calories to maintain, lose, or gain weight using Mifflin-St Jeor BMR and activity multipliers.',
  },
  {
    id: 'protein',
    slug: 'protein-calculator',
    route: '/tools/protein-calculator',
    title: 'Protein Calculator',
    shortTitle: 'Protein Calculator',
    categoryId: 'calories-nutrition',
    description:
      'Estimate daily protein grams with a configurable g/kg range aligned to your body weight and goal.',
    intro:
      'Calculate an estimated daily protein intake in grams based on your body weight, activity level, and fitness goal—with a configurable grams-per-kilogram slider so you can explore realistic ranges.',
    keywords: ['protein calculator', 'daily protein', 'protein per kg', 'muscle protein', 'grams of protein'],
    icon: 'protein',
    formulaTitle: 'Body Weight Protein Range Formula',
    formulaExpression: 'Daily Protein (g) = Body Weight (kg) × Protein Factor (g/kg)',
    formulaExplanation:
      'Sports nutrition guidelines generally express protein intake relative to body weight in kilograms (commonly 0.8–1.2 g/kg for general health, 1.2–1.6 g/kg for endurance, and 1.6–2.2 g/kg for strength training or fat loss). You can adjust the exact g/kg factor to suit personal preferences.',
    exampleTitle: 'Example: 72 kg individual using 1.8 g/kg',
    exampleSteps: [
      'Body weight = 72 kg.',
      'Selected factor for strength training = 1.8 g/kg.',
      'Daily protein estimate: 72 × 1.8 = 130 grams/day (~520 kcal from protein).',
    ],
    howToUse: [
      'Enter your body weight in kilograms or pounds.',
      'Select your primary fitness goal to load a typical evidence-informed g/kg range.',
      'Fine-tune the grams-per-kg slider if desired and click Calculate Protein.',
    ],
    disclaimerNote:
      'No single protein target suits everyone. Individuals with kidney conditions or specific medical dietary restrictions should consult a healthcare professional before increasing protein intake.',
    relatedSlugs: ['macro-calculator', 'calorie-calculator', 'bmr-calculator'],
    faqs: [
      {
        question: 'Does everyone need 2 grams of protein per kilogram?',
        answer:
          'No. General health guidelines start around 0.8–1.0 g/kg for sedentary adults, while higher targets (1.4–2.0 g/kg) are commonly chosen by people performing regular resistance or endurance training.',
      },
      {
        question: 'How should daily protein be spread across meals?',
        answer:
          'Many people find it practical to distribute total daily protein roughly evenly across 3 to 4 meals, which our calculator displays alongside your daily total.',
      },
    ],
    seoTitle: 'Protein Calculator — Daily Protein Grams by Weight & Goal | RajFitBox',
    seoDescription:
      'Estimate daily protein needs in grams with a customizable g/kg range for general fitness, endurance, fat loss, or muscle building.',
  },
  {
    id: 'ideal-weight',
    slug: 'ideal-weight-calculator',
    route: '/tools/ideal-weight-calculator',
    title: 'Ideal Weight Calculator',
    shortTitle: 'Ideal Weight',
    categoryId: 'weight-management',
    description:
      'Compare Robinson, Miller, Devine, Hamwi, and healthy BMI weight ranges based on your height.',
    intro:
      'Compare multiple historical height-based weight formulas alongside the standard healthy BMI weight range. Because healthy body weights vary widely across frames and muscle levels, results are presented as comparative references—never a single "perfect" number.',
    keywords: ['ideal weight', 'healthy weight range', 'robinson formula', 'devine formula', 'miller formula'],
    icon: 'ideal-weight',
    formulaTitle: 'Multi-Formula Reference Comparison',
    formulaExpression: 'Robinson (1983), Miller (1983), Devine (1974), Hamwi (1964) + BMI 18.5–24.9',
    formulaExplanation:
      'Classical height-weight equations calculate a base weight at 5 feet (60 inches) and add a fixed number of kilograms for each inch above 5 feet. We also display the broader WHO healthy BMI weight band (18.5 × m² to 24.9 × m²) to illustrate how wide a healthy range can be.',
    exampleTitle: 'Example: 175 cm (68.9 in), Male reference',
    exampleSteps: [
      'Inches over 5 feet: 68.9 − 60 = 8.9 inches.',
      'Robinson (1983): 52 + (1.9 × 8.9) = 68.9 kg.',
      'Healthy BMI range (18.5–24.9): 56.7 kg to 76.3 kg.',
    ],
    howToUse: [
      'Select Metric (cm) or Imperial (ft/in) units.',
      'Choose the equation sex parameter used by historical formulas.',
      'Enter your height and click Calculate to compare all four equations plus the BMI weight range.',
    ],
    disclaimerNote:
      'No equation can define a single medically perfect body weight. Frame size, muscle mass, age, ethnicity, and overall health markers matter far more than a single formula output.',
    relatedSlugs: ['bmi-calculator', 'body-fat-calculator', 'waist-to-height-ratio'],
    faqs: [
      {
        question: 'Why do Robinson, Miller, Devine, and Hamwi give different numbers?',
        answer:
          'Each equation was created in a different decade for a different purpose—for instance, Devine was built for drug dosing while Miller used actuarial tables. Comparing them highlights that healthy weight is a broad range, not one exact figure.',
      },
      {
        question: 'Why does the calculator note heights under 5 feet?',
        answer:
          'Classical formulas like Devine and Robinson were defined using inches above 5 feet (152.4 cm). For heights below 5 feet, the healthy BMI range provides a more adaptable height-scaled reference.',
      },
    ],
    seoTitle: 'Ideal Weight Calculator — Multi-Formula Healthy Range | RajFitBox',
    seoDescription:
      'Compare Robinson, Miller, Devine, Hamwi, and healthy BMI weight ranges for your height with transparent formula explanations.',
  },
  {
    id: 'body-fat',
    slug: 'body-fat-calculator',
    route: '/tools/body-fat-calculator',
    title: 'Body Fat Calculator',
    shortTitle: 'Body Fat',
    categoryId: 'body-measurements',
    description:
      'Estimate body fat percentage using the U.S. Navy tape-measure circumference method.',
    intro:
      'Estimate your body fat percentage using simple tape measurements with the widely documented U.S. Navy circumference equation—plus optional lean mass and fat mass breakdown when body weight is entered.',
    keywords: ['body fat calculator', 'navy body fat', 'body composition', 'lean body mass', 'tape measure'],
    icon: 'body-fat',
    formulaTitle: 'U.S. Navy Circumference Equation (Hodgdon & Beckett)',
    formulaExpression:
      'Male: 495 ÷ (1.0324 − 0.19077·log10(waist−neck) + 0.15456·log10(height)) − 450',
    formulaExplanation:
      'The U.S. Navy method uses logarithmic ratios of neck, waist, height (and hip for females) in centimetres to estimate body density, which is then converted to body fat percentage using the Siri equation.',
    exampleTitle: 'Example: Male, Height 178 cm, Waist 84 cm, Neck 38 cm',
    exampleSteps: [
      'Compute waist minus neck: 84 − 38 = 46 cm.',
      'Calculate log10(46) = 1.6628 and log10(178) = 2.2504.',
      'Evaluate denominator: 1.0324 − (0.19077 × 1.6628) + (0.15456 × 2.2504) = 1.0630.',
      'Apply Siri conversion: (495 ÷ 1.0630) − 450 ≈ 15.7% estimated body fat.',
    ],
    howToUse: [
      'Select Metric (cm) or Imperial (inches) and choose the applicable equation (Male or Female).',
      'Measure neck below the larynx, waist horizontally (at navel for men, narrowest point for women), and hips at widest point if applicable.',
      'Optionally add your body weight to estimate fat mass and lean mass.',
      'Click Calculate Body Fat.',
    ],
    disclaimerNote:
      'Circumference-based body fat formulas typically carry a ±3–4% margin of error compared to clinical DEXA scans. Keep tape tension and measuring landmarks consistent when tracking changes over time.',
    relatedSlugs: ['waist-to-height-ratio', 'bmi-calculator', 'ideal-weight-calculator'],
    faqs: [
      {
        question: 'How accurate is the U.S. Navy body fat formula?',
        answer:
          'While practical and inexpensive, tape-measure estimates generally have a ±3% to 4% error margin compared to lab methods like DEXA or hydrostatic weighing. Their biggest strength is tracking directional trends consistently at home.',
      },
      {
        question: 'Why does waist need to be larger than neck?',
        answer:
          'The male equation takes the base-10 logarithm of (waist − neck). A zero or negative value is mathematically undefined.',
      },
    ],
    seoTitle: 'Body Fat Calculator (U.S. Navy Method) — Free Estimator | RajFitBox',
    seoDescription:
      'Estimate body fat percentage, fat mass, and lean body mass using the U.S. Navy tape-measure circumference formula.',
  },
  {
    id: 'water-intake',
    slug: 'water-intake-calculator',
    route: '/tools/water-intake-calculator',
    title: 'Water Intake Calculator',
    shortTitle: 'Water Intake',
    categoryId: 'calories-nutrition',
    description:
      'Estimate a practical daily fluid hydration range from body weight, activity, and climate.',
    intro:
      'Estimate a general daily hydration range in litres, millilitres, fluid ounces, and 250 ml glasses based on your body weight, activity level, and local climate conditions.',
    keywords: ['water intake', 'hydration calculator', 'daily water', 'liters of water', 'fluid needs'],
    icon: 'water',
    formulaTitle: 'Weight, Activity & Climate Fluid Estimate',
    formulaExpression: 'Daily Range (ml) = (Weight in kg × 30 to 35 ml) + Activity + Climate',
    formulaExplanation:
      'A widely used general baseline for total daily fluid intake is approximately 30–35 ml per kilogram of body weight, with additional fluid allowances for sweat loss during exercise (+350 to +1,050 ml) and warmer or humid climates (+350 to +700 ml). Roughly 20% of total fluid often comes from water-rich foods.',
    exampleTitle: 'Example: 70 kg, Moderate Activity, Temperate Climate',
    exampleSteps: [
      'Baseline range: 70 × 30 ml = 2,100 ml to 70 × 35 ml = 2,450 ml.',
      'Moderate activity adjustment: +350 ml.',
      'Estimated total range: 2.45 L to 2.80 L per day (~10 to 11 glasses).',
    ],
    howToUse: [
      'Enter your body weight in kilograms or pounds.',
      'Choose your daily activity level.',
      'Optionally select Temperate, Warm, or Hot & Humid climate conditions.',
      'Click Calculate Hydration to view your estimated daily range.',
    ],
    disclaimerNote:
      'Hydration requirements vary significantly based on sweat rate, altitude, diet, and health status. Certain medical conditions (such as kidney or heart conditions) require clinician-guided fluid limits.',
    relatedSlugs: ['calorie-calculator', 'workout-calorie-estimator', 'protein-calculator'],
    faqs: [
      {
        question: 'Does water from fruits, vegetables, and tea count?',
        answer:
          'Yes. Total daily fluid intake includes plain water as well as moisture from foods and other beverages, though plain water remains a straightforward primary source.',
      },
      {
        question: 'Can you drink too much water?',
        answer:
          'Yes—excessive water intake without adequate electrolytes during prolonged endurance exercise can lead to hyponatremia. Listen to thirst cues and replace electrolytes during long, sweaty sessions.',
      },
    ],
    seoTitle: 'Water Intake Calculator — Daily Hydration Range | RajFitBox',
    seoDescription:
      'Estimate your general daily water and fluid intake range in litres, ounces, and cups based on body weight, activity, and climate.',
  },
  {
    id: 'macro',
    slug: 'macro-calculator',
    route: '/tools/macro-calculator',
    title: 'Macro Calculator',
    shortTitle: 'Macro Calculator',
    categoryId: 'calories-nutrition',
    description:
      'Split your daily calorie target into protein, carbohydrate, and fat grams with 100% validation.',
    intro:
      'Convert any daily calorie target and percentage split into exact daily grams of protein, carbohydrates, and dietary fats using standard Atwater energy values (4 / 4 / 9 kcal per gram).',
    keywords: ['macro calculator', 'macronutrients', 'protein carbs fat', 'meal planning', 'iifym'],
    icon: 'macro',
    formulaTitle: 'Atwater Energy Conversion',
    formulaExpression: 'Protein = (kcal × P%) ÷ 4  |  Carbs = (kcal × C%) ÷ 4  |  Fat = (kcal × F%) ÷ 9',
    formulaExplanation:
      'Protein and carbohydrates provide approximately 4 kilocalories per gram, while dietary fat provides approximately 9 kilocalories per gram. Percentages must total exactly 100% so every calorie in your target is accounted for.',
    exampleTitle: 'Example: 2,200 kcal at 30% Protein / 40% Carbs / 30% Fat',
    exampleSteps: [
      'Protein: (2,200 × 0.30) ÷ 4 = 660 ÷ 4 = 165 g.',
      'Carbohydrates: (2,200 × 0.40) ÷ 4 = 880 ÷ 4 = 220 g.',
      'Fat: (2,200 × 0.30) ÷ 9 = 660 ÷ 9 = 73 g.',
    ],
    howToUse: [
      'Enter your daily calorie target (use our Calorie Calculator if you need an estimate).',
      'Pick a preset split or enter custom Protein, Carbohydrate, and Fat percentages totaling 100%.',
      'Click Calculate Macros to view daily grams and calorie breakdown.',
    ],
    disclaimerNote:
      'Macronutrient splits are planning templates, not rigid prescriptions. Micronutrients, fibre, whole foods, and personal adherence are equally important.',
    relatedSlugs: ['calorie-calculator', 'protein-calculator', 'tdee-calculator'],
    faqs: [
      {
        question: 'Why must the percentages add up to 100%?',
        answer:
          'Ensuring the three percentages sum to 100% guarantees that the gram targets match your chosen daily calorie total accurately.',
      },
      {
        question: 'Which macro split is best for beginners?',
        answer:
          'A balanced split such as 30% protein, 40% carbohydrates, and 30% fats is a common starting point that can be adapted to food preferences and training volume.',
      },
    ],
    seoTitle: 'Macro Calculator — Daily Protein, Carbs & Fat Grams | RajFitBox',
    seoDescription:
      'Calculate daily grams of protein, carbohydrates, and fats from any calorie target using validated 4/4/9 kcal per gram formulas.',
  },
  {
    id: 'waist-height',
    slug: 'waist-to-height-ratio',
    route: '/tools/waist-to-height-ratio',
    title: 'Waist-to-Height Ratio Calculator',
    shortTitle: 'Waist-to-Height',
    categoryId: 'body-measurements',
    description:
      'Compare waist circumference against height to screen central body proportion quickly.',
    intro:
      'Calculate your Waist-to-Height Ratio (WHtR) using centimetres or inches to see how your waist measurement compares to your overall stature—a simple, height-adjusted screening metric.',
    keywords: ['waist to height ratio', 'whtr', 'central adiposity', 'waist measurement', 'body ratio'],
    icon: 'waist-height',
    formulaTitle: 'Waist-to-Height Ratio Formula',
    formulaExpression: 'WHtR = Waist Circumference ÷ Height (same units)',
    formulaExplanation:
      'Divide your waist circumference by your height using identical units (both in centimetres or both in inches). Public health guidance frequently uses 0.50 as a general screening reference ("keep your waist under half your height").',
    exampleTitle: 'Example: 80 cm waist and 172 cm height',
    exampleSteps: [
      'Ensure both measurements use the same unit (cm).',
      'Divide waist by height: 80 ÷ 172 = 0.47 (46.5% of height).',
      'Compare with general reference band: 0.40–0.49 sits within the typical healthy reference range.',
    ],
    howToUse: [
      'Select Centimetres (cm) or Inches (in).',
      'Measure your waist midway between your lowest rib and the top of your hip bone after a normal exhale.',
      'Enter waist and height, then click Calculate Ratio.',
    ],
    disclaimerNote:
      'Waist-to-height ratio is an educational screening ratio and cannot diagnose metabolic or cardiovascular conditions. Consult a qualified clinician for individual health evaluation.',
    relatedSlugs: ['bmi-calculator', 'body-fat-calculator', 'ideal-weight-calculator'],
    faqs: [
      {
        question: 'Where exactly should I measure my waist?',
        answer:
          'Stand relaxed and measure horizontally midway between the bottom of your rib cage and the top of your hip crest (often just above the belly button) after breathing out naturally—without pulling the tape tight.',
      },
      {
        question: 'How does WHtR differ from BMI?',
        answer:
          'Unlike BMI, which only uses weight and height, waist-to-height ratio focuses specifically on abdominal proportion, making it a helpful companion metric alongside BMI.',
      },
    ],
    seoTitle: 'Waist-to-Height Ratio (WHtR) Calculator | RajFitBox',
    seoDescription:
      'Calculate your Waist-to-Height Ratio in centimetres or inches with clear general interpretation ranges and measurement tips.',
  },
  {
    id: 'pace',
    slug: 'pace-calculator',
    route: '/tools/pace-calculator',
    title: 'Pace Calculator',
    shortTitle: 'Pace Calculator',
    categoryId: 'running-cardio',
    description:
      'Compute min/km and min/mile running pace, average speed, and race finish projections.',
    intro:
      'Calculate your exact running pace per kilometre and per mile from any distance and finish time, along with average speed and equivalent projections for 5K, 10K, Half Marathon, and Marathon distances.',
    keywords: ['pace calculator', 'running pace', 'min per km', 'min per mile', 'marathon splits'],
    icon: 'pace',
    formulaTitle: 'Running Pace Formula',
    formulaExpression: 'Pace = Total Time ÷ Distance  |  1 Mile = 1.609344 km',
    formulaExplanation:
      'Total elapsed time is converted to seconds and divided by the distance in kilometres (for min/km) and miles (for min/mi). Even-split race projections multiply your per-kilometre pace by standard race distances.',
    exampleTitle: 'Example: 10 km in 50 minutes 00 seconds',
    exampleSteps: [
      'Convert time to seconds: 50 × 60 = 3,000 seconds.',
      'Pace per km: 3,000 ÷ 10 = 300 seconds = 5:00 /km.',
      'Pace per mile: 300 × 1.609344 = 483 seconds = 8:03 /mi.',
      'Average speed: 12.00 km/h (7.46 mph).',
    ],
    howToUse: [
      'Choose a quick race preset (5K, 10K, Half, Marathon) or enter a custom distance in km or miles.',
      'Enter your target or recorded hours, minutes, and seconds.',
      'Click Calculate Pace to view splits, average speed, and projected finish times.',
    ],
    disclaimerNote:
      'Projected race times assume a constant pace and do not account for fatigue, course elevation, weather, or endurance drop-off over longer distances.',
    relatedSlugs: ['running-speed-calculator', 'workout-calorie-estimator', 'water-intake-calculator'],
    faqs: [
      {
        question: 'What is the difference between pace and speed?',
        answer:
          'Pace measures time taken per unit of distance (such as 5:30 min/km), whereas speed measures distance covered per unit of time (such as 10.9 km/h). Runners typically train using pace.',
      },
      {
        question: 'Can I sustain my 5K pace for a marathon?',
        answer:
          'Generally no—longer races are run at a slower sustainable pace than shorter distances. The finish time table shows constant-pace equivalents for pacing reference.',
      },
    ],
    seoTitle: 'Running Pace Calculator — min/km, min/mile & Race Splits | RajFitBox',
    seoDescription:
      'Calculate running pace per kilometre and per mile, average speed, and 5K, 10K, half marathon, and marathon finish times.',
  },
  {
    id: 'running-speed',
    slug: 'running-speed-calculator',
    route: '/tools/running-speed-calculator',
    title: 'Running Speed Calculator',
    shortTitle: 'Running Speed',
    categoryId: 'running-cardio',
    description:
      'Convert distance and run time into average speed in km/h, mph, and metres per second.',
    intro:
      'Quickly determine your average running or walking speed in kilometres per hour (km/h), miles per hour (mph), and metres per second (m/s)—ideal for treadmill settings and track intervals.',
    keywords: ['running speed', 'km/h calculator', 'mph calculator', 'treadmill speed', 'sprint speed'],
    icon: 'speed',
    formulaTitle: 'Average Speed Formula',
    formulaExpression: 'Speed = Distance ÷ Elapsed Time (hours)',
    formulaExplanation:
      'Distance is normalized into kilometres, miles, and metres, then divided by elapsed time in hours (for km/h and mph) or seconds (for m/s).',
    exampleTitle: 'Example: 5 km run in 25 minutes',
    exampleSteps: [
      'Convert 25 minutes to hours: 25 ÷ 60 = 0.4167 hours.',
      'Speed in km/h: 5 ÷ 0.4167 = 12.00 km/h.',
      'Speed in mph: 12.00 ÷ 1.609344 = 7.46 mph (3.33 m/s).',
    ],
    howToUse: [
      'Enter your distance and select kilometres (km), miles (mi), or metres (m).',
      'Enter your elapsed hours, minutes, and seconds.',
      'Click Calculate Speed to view km/h, mph, m/s, and matching pace.',
    ],
    disclaimerNote:
      'Average speed reflects your overall run and does not capture acceleration, hills, or interval variations within the workout.',
    relatedSlugs: ['pace-calculator', 'workout-calorie-estimator', 'workout-rest-timer'],
    faqs: [
      {
        question: 'How is this useful for treadmill workouts?',
        answer:
          'Most treadmills display belt speed in km/h or mph rather than min/km pace. Entering your target distance and time immediately gives you the exact treadmill speed setting.',
      },
      {
        question: 'Can I calculate short track sprint speed in metres?',
        answer:
          'Yes—select Metres (m) as your distance unit and enter seconds to see your exact speed in m/s, km/h, and mph.',
      },
    ],
    seoTitle: 'Running Speed Calculator — km/h, mph & m/s Converter | RajFitBox',
    seoDescription:
      'Calculate average running speed in km/h, mph, and metres per second from any distance and elapsed time.',
  },
  {
    id: 'one-rep-max',
    slug: 'one-rep-max-calculator',
    route: '/tools/one-rep-max-calculator',
    title: 'One Rep Max Calculator',
    shortTitle: 'One Rep Max (1RM)',
    categoryId: 'workout-strength',
    description:
      'Estimate your 1RM using the Epley formula plus training percentage load charts.',
    intro:
      'Estimate your theoretical one-repetition maximum (1RM) from a submaximal working set using the documented Epley formula—alongside Brzycki and Lombardi comparisons and a percentage-based training table.',
    keywords: ['one rep max', '1rm calculator', 'epley formula', 'strength calculator', 'lifting loads'],
    icon: 'one-rep-max',
    formulaTitle: 'Epley 1RM Formula',
    formulaExpression: 'Estimated 1RM = Weight × (1 + Repetitions ÷ 30)',
    formulaExplanation:
      'For sets above 1 repetition, the Epley equation scales lifted load linearly by (1 + reps / 30). Predictions are generally most consistent in the 2–10 repetition range; higher repetition sets introduce greater fatigue variability.',
    exampleTitle: 'Example: 80 kg lifted for 6 repetitions',
    exampleSteps: [
      'Divide repetitions by 30: 6 ÷ 30 = 0.20.',
      'Add 1: 1 + 0.20 = 1.20.',
      'Multiply by weight lifted: 80 × 1.20 = 96.0 kg estimated 1RM.',
    ],
    howToUse: [
      'Select Kilograms (kg) or Pounds (lb).',
      'Enter the weight you lifted cleanly with controlled form and the number of completed repetitions (1–30).',
      'Click Estimate 1RM to view your estimated max and percentage load table.',
    ],
    disclaimerNote:
      'This figure is a mathematical estimate for programming reference only and is NOT a recommendation to attempt a maximal single-rep lift. Always prioritize technique, proper warm-ups, safety pins, and qualified spotting.',
    relatedSlugs: ['workout-rest-timer', 'protein-calculator', 'workout-calorie-estimator'],
    faqs: [
      {
        question: 'Which rep range gives the most reliable 1RM estimate?',
        answer:
          'Submaximal formulas like Epley and Brzycki are generally most consistent between 2 and 10 repetitions. Above 12–15 reps, muscular endurance affects the estimate more than pure maximal strength.',
      },
      {
        question: 'Do I need to test my true 1RM in the gym?',
        answer:
          'No. Most recreational lifters never need to attempt a true 1RM. Using a 5-rep or 8-rep working set to estimate training percentages is safer and plenty accurate for progressive overload.',
      },
    ],
    seoTitle: 'One Rep Max (1RM) Calculator — Epley Formula & Load Chart | RajFitBox',
    seoDescription:
      'Estimate your one-rep max (1RM) safely using the Epley, Brzycki, and Lombardi formulas with training percentage loads.',
  },
  {
    id: 'rest-timer',
    slug: 'workout-rest-timer',
    route: '/tools/workout-rest-timer',
    title: 'Workout Rest Timer',
    shortTitle: 'Rest Timer',
    categoryId: 'workout-strength',
    description:
      'Countdown rest intervals between sets with presets, custom times, and opt-in audio alerts.',
    intro:
      'Stay consistent between sets with a clean, drift-resistant workout rest timer featuring one-tap presets, custom duration, pause/resume controls, set tracking, and an opt-in completion chime.',
    keywords: ['workout rest timer', 'gym timer', 'set timer', 'interval countdown', 'rest period'],
    icon: 'rest-timer',
    formulaTitle: 'Common Rest Interval Guidelines',
    formulaExpression: 'Endurance: 30–60s  |  Hypertrophy: 60–120s  |  Heavy Strength: 2–5 min',
    formulaExplanation:
      'Rest period duration influences ATP/phosphocreatine recovery and set quality. Shorter rests (30–60s) emphasize conditioning density, moderate rests (60–120s) support hypertrophy volume, and longer rests (2–5 min) help preserve force output on heavy compound lifts.',
    exampleTitle: 'Example: Compound vs. Isolation Rest Setup',
    exampleSteps: [
      'Select 2:00 or 3:00 preset after heavy squats, deadlifts, or bench press sets.',
      'Select 0:60 or 1:30 preset after dumbbell rows, lateral raises, or curls.',
      'Enable the optional chime so you can put your phone down between sets.',
    ],
    howToUse: [
      'Select a preset button (30s to 5m) or enter a custom minutes/seconds duration.',
      'Toggle Completion Sound on if you want a synthesized chime when the timer reaches zero.',
      'Press Start, use Pause/Resume or ±15s adjustments anytime, and track completed sets automatically.',
    ],
    disclaimerNote:
      'Rest needs vary by exercise load, fitness level, and fatigue. Extend your rest whenever needed to maintain safe form and controlled breathing.',
    relatedSlugs: ['one-rep-max-calculator', 'workout-calorie-estimator', 'water-intake-calculator'],
    faqs: [
      {
        question: 'Does this timer require an internet connection once loaded?',
        answer:
          'No. The Workout Rest Timer runs 100% locally in your browser using accurate timestamp checks and Web Audio API sound synthesis—no backend required.',
      },
      {
        question: 'Why is sound disabled until I enable it?',
        answer:
          'Respecting browser audio policies and gym etiquette, audio notifications are strictly opt-in so your device never plays unexpected sound without permission.',
      },
    ],
    seoTitle: 'Workout Rest Timer — Free Online Gym Set Countdown | RajFitBox',
    seoDescription:
      'Time rest intervals between gym sets with presets, custom durations, pause/resume controls, set tracking, and opt-in sound chime.',
  },
  {
    id: 'workout-calories',
    slug: 'workout-calorie-estimator',
    route: '/tools/workout-calorie-estimator',
    title: 'Workout Calorie Estimator',
    shortTitle: 'Workout Calories',
    categoryId: 'workout-strength',
    description:
      'Estimate calories burned across 16+ activities using documented Compendium MET values.',
    intro:
      'Estimate approximate energy expenditure for running, strength training, cycling, HIIT, yoga, swimming, or a custom MET intensity using the standard ACSM metabolic equivalent equation.',
    keywords: ['calories burned', 'workout calories', 'met calculator', 'exercise calories', 'energy burn'],
    icon: 'workout-calories',
    formulaTitle: 'MET-Based Energy Expenditure Equation',
    formulaExpression: 'Calories = (MET × 3.5 × Body Weight in kg ÷ 200) × Duration (min)',
    formulaExplanation:
      'A MET (Metabolic Equivalent of Task) represents the energy cost of an activity relative to quiet rest (1.0 MET ≈ 3.5 ml O₂/kg/min). Multiplying MET by body weight and duration provides a standardized activity estimate.',
    exampleTitle: 'Example: 70 kg person jogging (7.0 MET) for 40 minutes',
    exampleSteps: [
      'Calories per minute: (7.0 × 3.5 × 70) ÷ 200 = 1,715 ÷ 200 = 8.58 kcal/min.',
      'Multiply by 40 minutes: 8.58 × 40 = 343 kcal estimated.',
    ],
    howToUse: [
      'Enter your body weight in kilograms or pounds.',
      'Choose an activity from the MET list (or choose Custom MET to enter your own value).',
      'Enter active workout duration in minutes and click Estimate Calories.',
    ],
    disclaimerNote:
      'Actual workout calorie burn varies considerably based on true effort level, rest time between sets, aerobic efficiency, body composition, and terrain. Treat MET estimates as broad approximations.',
    relatedSlugs: ['tdee-calculator', 'calorie-calculator', 'pace-calculator'],
    faqs: [
      {
        question: 'What is a MET value?',
        answer:
          'MET stands for Metabolic Equivalent of Task. Sitting quietly is roughly 1.0 MET, brisk walking is around 3.8 METs, and vigorous running can exceed 10 METs according to the Compendium of Physical Activities.',
      },
      {
        question: 'Should I count rest periods during strength training?',
        answer:
          'Compendium strength training MET values (3.5 for moderate, 6.0 for vigorous) already reflect typical gym sessions with brief rests, though long rest breaks will lower true average burn.',
      },
    ],
    seoTitle: 'Workout Calorie Estimator — MET Exercise Calorie Calculator | RajFitBox',
    seoDescription:
      'Estimate calories burned during running, lifting, HIIT, cycling, swimming, or yoga using documented MET formulas.',
  },
];

export function getToolBySlug(slug: string): ToolMeta | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getRelatedTools(slugs: string[]): ToolMeta[] {
  return slugs
    .map((s) => TOOLS.find((t) => t.slug === s))
    .filter((t): t is ToolMeta => Boolean(t));
}
