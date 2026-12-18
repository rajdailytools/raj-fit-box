export type CountryId =
  | 'india'
  | 'usa'
  | 'uk'
  | 'canada'
  | 'australia'
  | 'germany'
  | 'france'
  | 'uae'
  | 'singapore'
  | 'japan';

export interface CountryFaq {
  question: string;
  answer: string;
}

export interface CountryMeta {
  id: CountryId;
  slug: CountryId;
  name: string;
  shortName: string;
  flag: string;
  route: `/country/${CountryId}`;
  primaryLanguage: string;
  unitConvention: string;
  energyLabelNote: string;
  intro: string;
  fitnessTrends: { title: string; summary: string }[];
  recommendedToolSlugs: string[];
  seoTitle: string;
  seoDescription: string;
  faqs: CountryFaq[];
}

export const COUNTRIES: CountryMeta[] = [
  {
    id: 'india',
    slug: 'india',
    name: 'India',
    shortName: 'India',
    flag: '🇮🇳',
    route: '/country/india',
    primaryLanguage: 'English & Hindi',
    unitConvention: 'Metric (kg, cm, km) with feet/inches height often used informally',
    energyLabelNote: 'Nutrition labels in India display energy in kcal alongside protein, carbs, and fats per 100 g.',
    intro:
      'Discover practical fitness calculators, protein planning guides for vegetarian and mixed Indian diets, running pace utilities, and home-workout resources tailored to Indian measurement habits and lifestyle routines.',
    fitnessTrends: [
      {
        title: 'Home Strength & Bodyweight Training',
        summary: 'Short 30–45 minute dumbbell, resistance-band, and mat workouts remain popular for busy urban schedules.',
      },
      {
        title: 'Protein-Aware Vegetarian & Mixed Meal Planning',
        summary: 'Growing focus on pairing dal, paneer, curd, soy, eggs, and lean meats to meet daily protein targets.',
      },
      {
        title: 'Morning Walking & Community 5K/10K Running',
        summary: 'Early-morning park walks and city 5K/10K events are major drivers of daily cardio consistency.',
      },
    ],
    recommendedToolSlugs: [
      'bmi-calculator',
      'protein-calculator',
      'calorie-calculator',
      'waist-to-height-ratio',
      'pace-calculator',
      'water-intake-calculator',
    ],
    seoTitle: 'Fitness Tools, Nutrition Guides and Workout Resources in India | RajFitBox',
    seoDescription:
      'Explore free BMI, calorie, protein, and running pace calculators plus India-focused nutrition guides and workout plans on RajFitBox.',
    faqs: [
      {
        question: 'Which units should I use on RajFitBox calculators in India?',
        answer:
          'You can enter weight in kilograms (kg) and height in either centimetres (cm) or feet and inches—every measurement calculator supports quick switching between metric and imperial.',
      },
      {
        question: 'How can vegetarian diets in India estimate daily protein accurately?',
        answer:
          'Start with the Protein Calculator using a realistic 1.0–1.6 g/kg factor depending on activity level, then combine lentils, chickpeas, dairy (paneer, milk, curd), soy chunks, and nuts across meals.',
      },
      {
        question: 'Why does hydration vary across Indian seasons?',
        answer:
          'Hot and humid summer or monsoon weather increases sweat loss. Our Water Intake Calculator includes a Warm and Hot/Humid climate selector for seasonal planning.',
      },
    ],
  },
  {
    id: 'usa',
    slug: 'usa',
    name: 'United States',
    shortName: 'USA',
    flag: '🇺🇸',
    route: '/country/usa',
    primaryLanguage: 'English',
    unitConvention: 'Imperial (lb, ft/in, miles, fl oz) alongside metric for gym plates',
    energyLabelNote: 'U.S. Nutrition Facts panels list Calories (kcal) per serving and Daily Value percentages.',
    intro:
      'Access imperial-ready fitness calculators in pounds, feet/inches, miles, and fluid ounces alongside macro planning, resistance-training load charts, and nutrition guides aligned with U.S. food labels.',
    fitnessTrends: [
      {
        title: 'Progressive Overload & Barbell Strength',
        summary: 'Tracking 1RM percentages and structured rest intervals remains central to commercial and garage gym training.',
      },
      {
        title: 'Macro-Based Nutrition Tracking',
        summary: 'Balancing protein, carbohydrate, and fat grams around calorie targets for sustainable body recomposition.',
      },
      {
        title: 'Half-Marathon & 5K Road Racing',
        summary: 'Structured pace-per-mile splits and hydration planning support recreational distance runners year-round.',
      },
    ],
    recommendedToolSlugs: [
      'calorie-calculator',
      'macro-calculator',
      'one-rep-max-calculator',
      'body-fat-calculator',
      'pace-calculator',
      'tdee-calculator',
    ],
    seoTitle: 'Fitness Calculators, Nutrition and Workout Guides in USA | RajFitBox',
    seoDescription:
      'Calculate BMI, TDEE, macros, 1RM, and mile pace in U.S. imperial or metric units with practical nutrition and strength guides on RajFitBox.',
    faqs: [
      {
        question: 'Do RajFitBox calculators support pounds, feet/inches, and miles?',
        answer:
          'Yes. Switch any calculator to Imperial mode to input pounds (lb), feet and inches, miles, or U.S. fluid ounces.',
      },
      {
        question: 'How does the Macro Calculator match U.S. Nutrition Facts labels?',
        answer:
          'The Macro Calculator uses standard 4 kcal/g for protein and carbohydrates and 9 kcal/g for dietary fat, matching standard U.S. calorie labeling.',
      },
      {
        question: 'Can I plan rest times between heavy barbell sets?',
        answer:
          'Yes—the Workout Rest Timer includes 2-minute, 3-minute, and 5-minute presets plus custom countdowns directly in your browser.',
      },
    ],
  },
  {
    id: 'uk',
    slug: 'uk',
    name: 'United Kingdom',
    shortName: 'UK',
    flag: '🇬🇧',
    route: '/country/uk',
    primaryLanguage: 'English',
    unitConvention: 'Mixed metric (kg, cm, km) and imperial (miles, ft/in)',
    energyLabelNote: 'UK food labels display energy in both kilojoules (kJ) and kilocalories (kcal) per 100 g and per portion.',
    intro:
      'Explore metric and mile-ready fitness calculators, 5K park-run pacing utilities, waist-to-height screening tools, and balanced nutrition guides suited to UK health guidelines and active lifestyles.',
    fitnessTrends: [
      {
        title: 'Weekly 5K & 10K Community Running',
        summary: 'Saturday 5K community runs and couch-to-5K programs keep running pace and speed calculators in daily use.',
      },
      {
        title: 'Waist-to-Height Awareness',
        summary: 'Keeping waist circumference below half of height is a widely recognized public-health screening rule of thumb in the UK.',
      },
      {
        title: 'Functional Conditioning & Hybrid Training',
        summary: 'Combining steady-state cardio, rowing, and strength circuits for all-around endurance.',
      },
    ],
    recommendedToolSlugs: [
      'waist-to-height-ratio',
      'pace-calculator',
      'running-speed-calculator',
      'bmi-calculator',
      'tdee-calculator',
      'workout-calorie-estimator',
    ],
    seoTitle: 'Fitness Tools, Running Pace and Nutrition Guides in UK | RajFitBox',
    seoDescription:
      'Free UK-friendly fitness calculators including Waist-to-Height Ratio, 5K/10K Pace Calculator, BMI, and calorie guides on RajFitBox.',
    faqs: [
      {
        question: 'Can I view running pace in both min/km and min/mile?',
        answer:
          'Yes. Our Pace Calculator automatically outputs both minutes per kilometre and minutes per mile along with 5K, 10K, Half Marathon, and Marathon projections.',
      },
      {
        question: 'Why is Waist-to-Height Ratio emphasized alongside BMI?',
        answer:
          'UK public health guidance highlights keeping your waist under half your height (WHtR < 0.50) as a simple complement to BMI because it reflects central proportion.',
      },
    ],
  },
  {
    id: 'canada',
    slug: 'canada',
    name: 'Canada',
    shortName: 'Canada',
    flag: '🇨🇦',
    route: '/country/canada',
    primaryLanguage: 'English & French',
    unitConvention: 'Metric (kg, cm, km) officially; pounds/feet often used in gyms',
    energyLabelNote: 'Canadian Nutrition Facts tables display Calories (kcal) per standardized serving size.',
    intro:
      'Plan year-round indoor strength training, seasonal outdoor running, daily protein targets, and balanced calorie goals with bilingual-friendly metric and imperial calculators built for Canadian users.',
    fitnessTrends: [
      {
        title: 'Seasonal Indoor-to-Outdoor Training Transitions',
        summary: 'Shifting between winter treadmill/strength blocks and warmer-weather trail running or cycling.',
      },
      {
        title: 'Whole-Food Protein & Fibre Focus',
        summary: 'Practical daily meal planning balancing lean proteins, legumes, whole grains, and healthy fats.',
      },
      {
        title: 'Treadmill & Pace Conversion',
        summary: 'Translating outdoor min/km paces into km/h and mph treadmill belt settings during winter months.',
      },
    ],
    recommendedToolSlugs: [
      'running-speed-calculator',
      'bmr-calculator',
      'protein-calculator',
      'calorie-calculator',
      'one-rep-max-calculator',
      'ideal-weight-calculator',
    ],
    seoTitle: 'Fitness Calculators, Running Speed and Nutrition Guides in Canada | RajFitBox',
    seoDescription:
      'Calculate BMR, daily calories, protein, 1RM, and treadmill speeds in metric or imperial units with Canadian-friendly fitness guides.',
    faqs: [
      {
        question: 'How do I convert outdoor running pace to winter treadmill speed?',
        answer:
          'Enter your distance and time into our Running Speed Calculator to get exact km/h and mph settings for any treadmill.',
      },
      {
        question: 'Can I switch between kilograms and pounds for gym lifts?',
        answer:
          'Yes. The One Rep Max Calculator supports both kg and lb plates seamlessly.',
      },
    ],
  },
  {
    id: 'australia',
    slug: 'australia',
    name: 'Australia',
    shortName: 'Australia',
    flag: '🇦🇺',
    route: '/country/australia',
    primaryLanguage: 'English',
    unitConvention: 'Metric (kg, cm, km, litres)',
    energyLabelNote: 'Australian food labels list energy in kilojoules (kJ) — divide kJ by 4.184 to convert to kcal.',
    intro:
      'Use metric-native hydration, running pace, MET workout burn, and strength calculators alongside practical guides for outdoor training, sun-smart hydration, and energy planning in Australia.',
    fitnessTrends: [
      {
        title: 'Outdoor Coastal Running & Group Conditioning',
        summary: 'Early-morning outdoor bootcamps, surf-club conditioning, and harbour runs prioritize hydration and pacing.',
      },
      {
        title: 'Strength & Hypertrophy Programming',
        summary: 'Structured compound lifting paired with evidence-informed protein and rest-interval management.',
      },
      {
        title: 'Metric Energy & Hydration Tracking',
        summary: 'Tracking litres of daily fluids in warm weather and converting food-label kilojoules to kilocalories.',
      },
    ],
    recommendedToolSlugs: [
      'water-intake-calculator',
      'workout-calorie-estimator',
      'pace-calculator',
      'protein-calculator',
      'tdee-calculator',
      'workout-rest-timer',
    ],
    seoTitle: 'Fitness Calculators, Hydration and Workout Guides in Australia | RajFitBox',
    seoDescription:
      'Metric-first fitness calculators for hydration, running pace, MET calorie burn, and nutrition guides tailored for Australia.',
    faqs: [
      {
        question: 'How do I convert Australian food-label kilojoules (kJ) to calories (kcal)?',
        answer:
          'Divide kilojoules by 4.184 to get kilocalories (kcal). For example, 8,400 kJ equals roughly 2,008 kcal, which you can enter directly into our Macro Calculator.',
      },
      {
        question: 'Does the Water Intake Calculator adjust for warm Australian summers?',
        answer:
          'Yes—select Warm or Hot / Humid climate adjustments along with your activity level to estimate a practical daily fluid range in litres.',
      },
    ],
  },
  {
    id: 'germany',
    slug: 'germany',
    name: 'Germany',
    shortName: 'Germany',
    flag: '🇩🇪',
    route: '/country/germany',
    primaryLanguage: 'German & English',
    unitConvention: 'Metric (kg, cm, km, litres)',
    energyLabelNote: 'German nutrition tables display both kJ and kcal per 100 g/100 ml.',
    intro:
      'Access precision metric calculators for BMR, TDEE, macronutrients, running speed, and strength percentages alongside German-language and English fitness guides built for everyday training.',
    fitnessTrends: [
      {
        title: 'Endurance Cycling, Running & Walking',
        summary: 'Club running (Lauftreff), cycling commutes, and Nordic walking emphasize steady aerobic pacing and MET tracking.',
      },
      {
        title: 'Structured Gym & Strength Progression',
        summary: 'Data-driven training splits using 1RM percentages and timed rest intervals.',
      },
      {
        title: 'Everyday Metabolic Health & Mobility',
        summary: 'Balancing desk-work lifestyles with daily step counts, core stability, and balanced nutrition.',
      },
    ],
    recommendedToolSlugs: [
      'bmr-calculator',
      'tdee-calculator',
      'running-speed-calculator',
      'one-rep-max-calculator',
      'macro-calculator',
      'bmi-calculator',
    ],
    seoTitle: 'Fitness Calculators, Nutrition and Training Guides in Germany | RajFitBox',
    seoDescription:
      'Explore metric BMI, BMR, TDEE, 1RM, and running calculators plus German and English fitness resources on RajFitBox.',
    faqs: [
      {
        question: 'Are all RajFitBox calculators compatible with standard German metric units?',
        answer:
          'Yes. Kilograms, centimetres, kilometres, km/h, and litres are the default metric settings across all RajFitBox tools.',
      },
      {
        question: 'Which equation does the BMR Calculator use?',
        answer:
          'It uses the widely validated Mifflin-St Jeor equation in kilograms and centimetres to estimate resting energy expenditure.',
      },
    ],
  },
  {
    id: 'france',
    slug: 'france',
    name: 'France',
    shortName: 'France',
    flag: '🇫🇷',
    route: '/country/france',
    primaryLanguage: 'French & English',
    unitConvention: 'Metric (kg, cm, km, litres)',
    energyLabelNote: 'French food labels show kJ and kcal per 100 g alongside Nutri-Score indicators on many packaged foods.',
    intro:
      'Find metric fitness tools, balanced macronutrient planning, running pace calculators, and French-language and English wellness guides designed around sustainable daily nutrition and movement.',
    fitnessTrends: [
      {
        title: 'Balanced Whole-Food Nutrition',
        summary: 'Emphasis on regular meals, adequate protein, and moderate portions rather than extreme short-term dieting.',
      },
      {
        title: 'Urban Running & Half-Marathon Preparation',
        summary: 'Structured min/km pacing and gradual mileage increases across city parks and river paths.',
      },
      {
        title: 'Functional Strength & Mobility',
        summary: 'Combining resistance training, posture work, and active recovery sessions.',
      },
    ],
    recommendedToolSlugs: [
      'macro-calculator',
      'calorie-calculator',
      'pace-calculator',
      'waist-to-height-ratio',
      'bmi-calculator',
      'water-intake-calculator',
    ],
    seoTitle: 'Fitness Tools, Nutrition Guides and Running Calculators in France | RajFitBox',
    seoDescription:
      'Calculate daily macros, calories, running pace, and body measurements in metric units with French and English resources on RajFitBox.',
    faqs: [
      {
        question: 'Are French-language fitness guides available on RajFitBox?',
        answer:
          'Yes—explore our French nutrition and daily energy balance guide alongside all 15 metric calculators.',
      },
      {
        question: 'Can I customize carbohydrate, protein, and fat percentages?',
        answer:
          'Yes. The Macro Calculator lets you pick preset splits or enter custom percentages validated to sum to 100%.',
      },
    ],
  },
  {
    id: 'uae',
    slug: 'uae',
    name: 'United Arab Emirates',
    shortName: 'UAE',
    flag: '🇦🇪',
    route: '/country/uae',
    primaryLanguage: 'English',
    unitConvention: 'Metric (kg, cm, km, litres)',
    energyLabelNote: 'UAE food packaging typically displays Calories (kcal) per serving and per 100 g.',
    intro:
      'Explore climate-aware hydration tools, indoor gym strength timers, body composition estimators, and nutrition calculators tailored for year-round indoor and seasonal outdoor fitness in the UAE.',
    fitnessTrends: [
      {
        title: 'Climate-Aware Hydration & Evening Training',
        summary: 'Managing fluid intake in warm desert climates and scheduling outdoor runs during cooler evening or winter hours.',
      },
      {
        title: 'Modern Gym Strength & Hypertrophy',
        summary: 'High adoption of structured resistance training, 1RM tracking, and precision rest timers.',
      },
      {
        title: 'Workplace Wellness & Body Composition',
        summary: 'Monitoring waist-to-height ratio, estimated body fat percentage, and balanced protein intake.',
      },
    ],
    recommendedToolSlugs: [
      'water-intake-calculator',
      'body-fat-calculator',
      'workout-rest-timer',
      'one-rep-max-calculator',
      'protein-calculator',
      'tdee-calculator',
    ],
    seoTitle: 'Fitness Tools, Hydration and Gym Calculators in UAE | RajFitBox',
    seoDescription:
      'Climate-aware hydration, body fat, 1RM, rest timer, and nutrition calculators with UAE-focused wellness guides on RajFitBox.',
    faqs: [
      {
        question: 'Does the Water Intake Calculator account for hot climates in the UAE?',
        answer:
          'Yes. Choose the Warm or Hot / Humid climate option to reflect higher baseline fluid needs alongside your exercise intensity.',
      },
      {
        question: 'Can I use the Workout Rest Timer on my phone in the gym?',
        answer:
          'Yes—it runs locally in your mobile browser with one-tap presets and an optional completion chime.',
      },
    ],
  },
  {
    id: 'singapore',
    slug: 'singapore',
    name: 'Singapore',
    shortName: 'Singapore',
    flag: '🇸🇬',
    route: '/country/singapore',
    primaryLanguage: 'English',
    unitConvention: 'Metric (kg, cm, km, litres)',
    energyLabelNote: 'Singapore food labels display energy in kcal per 100 g and per serving.',
    intro:
      'Discover humid-climate hydration planning, 2.4 km and 5K/10K running pace tools, waist-to-height checks, and practical hawker-friendly macro guides built for Singapore.',
    fitnessTrends: [
      {
        title: 'Timed Run Pacing (2.4 km, 5K & 10K)',
        summary: 'Precision min/km pace and km/h treadmill speed calculations for park connector runs and fitness tests.',
      },
      {
        title: 'Humid-Weather Hydration Management',
        summary: 'Maintaining consistent fluid intake during high-humidity outdoor training.',
      },
      {
        title: 'Practical Calorie & Macro Balance',
        summary: 'Fitting everyday local meals into clear daily calorie and protein targets.',
      },
    ],
    recommendedToolSlugs: [
      'pace-calculator',
      'running-speed-calculator',
      'water-intake-calculator',
      'calorie-calculator',
      'waist-to-height-ratio',
      'bmi-calculator',
    ],
    seoTitle: 'Fitness Calculators, Running Pace and Health Guides in Singapore | RajFitBox',
    seoDescription:
      'Calculate running pace, speed, daily calories, and humid-climate hydration with Singapore-focused fitness guides on RajFitBox.',
    faqs: [
      {
        question: 'Can I calculate exact pace for a 2.4 km or 5 km run?',
        answer:
          'Yes. Enter 2.4 km (or any custom distance) and your target finish time in the Pace Calculator to see your exact min/km pace and km/h speed.',
      },
      {
        question: 'How should I adjust hydration for Singapore’s humidity?',
        answer:
          'Select Hot / Humid in the Water Intake Calculator to view an adjusted daily fluid range, and sip regularly around outdoor workouts.',
      },
    ],
  },
  {
    id: 'japan',
    slug: 'japan',
    name: 'Japan',
    shortName: 'Japan',
    flag: '🇯🇵',
    route: '/country/japan',
    primaryLanguage: 'Japanese & English',
    unitConvention: 'Metric (kg, cm, km, ml)',
    energyLabelNote: 'Japanese nutrition labels list energy in kcal alongside protein, fat, and carbohydrates per 100 g or serving.',
    intro:
      'Explore metric BMI, waist-to-height proportion checks, daily walking/running MET calculators, and Japanese- and English-language wellness guides centered on steady daily movement and balanced nutrition.',
    fitnessTrends: [
      {
        title: 'Daily Walking & Active Commuting',
        summary: 'Consistent daily step volume and brisk walking tracked via MET energy expenditure.',
      },
      {
        title: 'Waist Circumference & Metabolic Screening',
        summary: 'Regular attention to waist-to-height ratio alongside BMI for preventive wellness.',
      },
      {
        title: 'Distance Running & Marathon Culture',
        summary: 'Detailed pace-per-kilometre planning for 10K, half-marathon, and full marathon goals.',
      },
    ],
    recommendedToolSlugs: [
      'waist-to-height-ratio',
      'bmi-calculator',
      'workout-calorie-estimator',
      'pace-calculator',
      'bmr-calculator',
      'protein-calculator',
    ],
    seoTitle: 'Fitness Calculators, Wellness and Running Guides in Japan | RajFitBox',
    seoDescription:
      'Metric BMI, Waist-to-Height Ratio, MET workout calories, and running pace tools with Japanese and English wellness guides on RajFitBox.',
    faqs: [
      {
        question: 'Are Japanese-language wellness resources included?',
        answer:
          'Yes—we include a Japanese daily walking and nutrition balance guide alongside our metric fitness calculators.',
      },
      {
        question: 'How can I estimate calories burned during brisk daily walking?',
        answer:
          'Open the Workout Calorie Estimator, select Brisk Walking (3.8 METs), and enter your weight in kg and walking minutes.',
      },
    ],
  },
];

export const ALL_COUNTRIES = COUNTRIES;

export function getCountryBySlug(slug: string): CountryMeta | undefined {
  return COUNTRIES.find((c) => c.slug === slug);
}
