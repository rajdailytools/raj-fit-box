import type { CountryId } from './countries';
import { TOOLS } from './tools';

export const SEARCH_CATEGORIES = [
  'Fitness',
  'Weight Loss',
  'Weight Gain',
  'Nutrition',
  'Workout',
  'Exercise',
  'Running',
  'Bodybuilding',
  'Health and Wellness',
  'Fitness Calculators',
] as const;

export type SearchCategory = (typeof SEARCH_CATEGORIES)[number];

export type ContentType =
  | 'Articles'
  | 'Calculators'
  | 'Guides'
  | 'Workout Plans'
  | 'Web Stories';

export type ContentLanguage =
  | 'English'
  | 'Hindi'
  | 'German'
  | 'French'
  | 'Japanese';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ContentFaq {
  question: string;
  answer: string;
}

export interface ContentItem {
  id: string;
  title: string;
  slug: string;
  route: string;
  countries: CountryId[];
  countryLabel: string;
  categories: SearchCategory[];
  primaryCategory: SearchCategory;
  contentType: ContentType;
  language: ContentLanguage;
  description: string;
  thumbnail: string;
  publishedDate: string; // YYYY-MM-DD
  seoTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  status: 'published' | 'draft';
  keywords: string[];
  readTime?: string;
  sections?: ArticleSection[];
  faqs?: ContentFaq[];
  relatedToolSlugs?: string[];
  relatedArticleSlugs?: string[];
}

const TOOL_CATEGORY_MAP: Record<string, SearchCategory[]> = {
  bmi: ['Fitness Calculators', 'Health and Wellness', 'Fitness'],
  bmr: ['Fitness Calculators', 'Nutrition', 'Weight Loss', 'Weight Gain'],
  tdee: ['Fitness Calculators', 'Nutrition', 'Weight Loss', 'Weight Gain'],
  calorie: ['Fitness Calculators', 'Weight Loss', 'Weight Gain', 'Nutrition'],
  protein: ['Fitness Calculators', 'Nutrition', 'Bodybuilding', 'Workout'],
  'ideal-weight': ['Fitness Calculators', 'Weight Loss', 'Health and Wellness'],
  'body-fat': ['Fitness Calculators', 'Fitness', 'Bodybuilding'],
  'water-intake': ['Fitness Calculators', 'Health and Wellness', 'Nutrition'],
  macro: ['Fitness Calculators', 'Nutrition', 'Weight Loss', 'Bodybuilding'],
  'waist-height': ['Fitness Calculators', 'Health and Wellness', 'Fitness'],
  pace: ['Fitness Calculators', 'Running', 'Exercise'],
  'running-speed': ['Fitness Calculators', 'Running', 'Exercise'],
  'one-rep-max': ['Fitness Calculators', 'Bodybuilding', 'Workout'],
  'rest-timer': ['Fitness Calculators', 'Workout', 'Exercise', 'Bodybuilding'],
  'workout-calories': ['Fitness Calculators', 'Exercise', 'Weight Loss', 'Workout'],
};

const ALL_TEN_COUNTRIES: CountryId[] = [
  'india',
  'usa',
  'uk',
  'canada',
  'australia',
  'germany',
  'france',
  'uae',
  'singapore',
  'japan',
];

const CALCULATOR_ITEMS: ContentItem[] = TOOLS.map((tool) => ({
  id: `calc-${tool.id}`,
  title: tool.title,
  slug: tool.slug,
  route: tool.route,
  countries: ALL_TEN_COUNTRIES,
  countryLabel: 'Global · All 10 Countries',
  categories: TOOL_CATEGORY_MAP[tool.id] ?? ['Fitness Calculators', 'Fitness'],
  primaryCategory: 'Fitness Calculators',
  contentType: 'Calculators',
  language: 'English',
  description: tool.description,
  thumbnail: '/src/assets/images/hero_fitness_athlete_1796529589103.jpg',
  publishedDate: '2026-12-05',
  seoTitle: tool.seoTitle,
  metaDescription: tool.seoDescription,
  canonicalUrl: `https://rajfitbox.online${tool.route}`,
  status: 'published',
  keywords: tool.keywords,
}));

const EDITORIAL_ITEMS: ContentItem[] = [
  {
    id: 'art-protein-india',
    title: 'Everyday Protein Planning for Vegetarian and Mixed Diets in India',
    slug: 'protein-planning-india-diets',
    route: '/articles/protein-planning-india-diets',
    countries: ['india'],
    countryLabel: 'India',
    categories: ['Nutrition', 'Fitness', 'Weight Loss', 'Bodybuilding'],
    primaryCategory: 'Nutrition',
    contentType: 'Articles',
    language: 'English',
    description:
      'Practical strategies to hit daily protein goals using dal, paneer, curd, soy, eggs, and lean poultry without complicated meal prep.',
    thumbnail: '/src/assets/images/about_fitness_workspace_1796529589082.jpg',
    publishedDate: '2026-12-16',
    seoTitle: 'Protein Planning for Indian Vegetarian & Mixed Diets | RajFitBox',
    metaDescription:
      'Learn how to balance dal, paneer, dairy, soy, and lean protein across daily meals in India using practical g/kg protein targets.',
    canonicalUrl: 'https://rajfitbox.online/articles/protein-planning-india-diets',
    status: 'published',
    keywords: ['india', 'protein', 'vegetarian', 'paneer', 'dal', 'nutrition', 'diet'],
    readTime: '5 min read',
    sections: [
      {
        heading: 'Why Many Indian Meals Fall Short on Protein',
        paragraphs: [
          'Traditional home-cooked Indian meals are often rich in flavour, spices, and comforting carbohydrates like rice or chapati, while protein sources occupy a smaller share of the plate. When you begin regular strength training or aim for sustainable weight loss, raising your daily protein modestly helps support muscle recovery and meal fullness.',
          'Rather than overhauling your entire kitchen, small upgrades to breakfast, lunch, and evening snacks make hitting a 1.0–1.6 g/kg target realistic.',
        ],
      },
      {
        heading: 'Practical Daily Upgrades Across Meals',
        paragraphs: [
          'Combining complementary plant foods (such as lentils with grains) and adding concentrated dairy or soy options keeps total calories balanced.',
        ],
        bullets: [
          'Breakfast: Pair besan chilla, moong dal chilla, or eggs with a bowl of plain curd or Greek-style strained dahi.',
          'Lunch & Dinner: Increase dal thickness, add 75–100 g paneer, tofu, or soy chunks, or include grilled chicken or fish.',
          'Snacks: Roasted chana, boiled eggs, buttermilk, or unsweetened milk instead of fried tea-time biscuits.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can vegetarians meet athletic protein targets without supplements?',
        answer:
          'Yes—combining dairy (paneer, milk, curd), soy foods (tofu, soy chunks), pulses, and nuts can meet moderate-to-high daily protein targets when portioned intentionally.',
      },
    ],
    relatedToolSlugs: ['protein-calculator', 'calorie-calculator', 'macro-calculator'],
    relatedArticleSlugs: ['hindi-daily-fitness-bmi-guide', 'sustainable-calorie-deficit-guide'],
  },
  {
    id: 'guide-hindi-india',
    title: 'दैनिक फिटनेस, BMI और संतुलित कैलोरी गाइड (Hindi Fitness Guide)',
    slug: 'hindi-daily-fitness-bmi-guide',
    route: '/articles/hindi-daily-fitness-bmi-guide',
    countries: ['india'],
    countryLabel: 'India',
    categories: ['Fitness', 'Health and Wellness', 'Weight Loss'],
    primaryCategory: 'Health and Wellness',
    contentType: 'Guides',
    language: 'Hindi',
    description:
      'भारत में दैनिक फिटनेस, BMI, कैलोरी संतुलन, पानी की मात्रा और घर पर व्यायाम की सरल हिंदी मार्गदर्शिका।',
    thumbnail: '/src/assets/images/about_fitness_workspace_1796529589082.jpg',
    publishedDate: '2026-12-15',
    seoTitle: 'दैनिक फिटनेस, BMI और कैलोरी गाइड (Hindi) | RajFitBox India',
    metaDescription:
      'सरल हिंदी में BMI, दैनिक कैलोरी, प्रोटीन और पानी की सही मात्रा समझने की व्यावहारिक गाइड।',
    canonicalUrl: 'https://rajfitbox.online/articles/hindi-daily-fitness-bmi-guide',
    status: 'published',
    keywords: ['hindi', 'india', 'bmi', 'fitness guide', 'calories', 'health'],
    readTime: '4 min read',
    sections: [
      {
        heading: 'फिटनेस की शुरुआत सरल माप से करें',
        paragraphs: [
          'सही फिटनेस योजना बनाने के लिए सबसे पहले अपनी ऊँचाई, वजन और कमर के माप को समझना उपयोगी होता है। RajFitBox का BMI Calculator और Waist-to-Height Ratio टूल आपको कुछ ही सेकंड में प्रारंभिक संदर्भ देते हैं।',
          'याद रखें कि BMI केवल एक सामान्य स्क्रीनिंग माप है और यह किसी बीमारी का निदान नहीं करता।',
        ],
      },
      {
        heading: 'संतुलित कैलोरी, प्रोटीन और जल सेवन के 3 नियम',
        paragraphs: [
          'किसी भी अत्यधिक क्रैश डाइट के बजाय धीरे-धीरे और नियमित बदलाव अपनाना अधिक सुरक्षित और टिकाऊ होता है।',
        ],
        bullets: [
          'दैनिक कैलोरी: पहले BMR और TDEE कैलकुलेटर से रखरखाव कैलोरी जानें, फिर लक्ष्य के अनुसार 250–500 kcal का हल्का बदलाव चुनें।',
          'प्रोटीन और फाइबर: हर मुख्य भोजन में दाल, पनीर, दही, सोया, अंडे या अन्य प्रोटीन स्रोत के साथ हरी सब्जियाँ शामिल करें।',
          'नियमित गतिविधि: सप्ताह में कम से कम 150 मिनट तेज चलना, दौड़ना या घर पर स्ट्रेंथ ट्रेनिंग करने का लक्ष्य रखें।',
        ],
      },
    ],
    faqs: [
      {
        question: 'क्या RajFitBox टूल्स में किलोग्राम और सेंटीमीटर दोनों का उपयोग कर सकते हैं?',
        answer:
          'हाँ, सभी कैलकुलेटर मीट्रिक (kg, cm, km) और इंपीरियल (lb, ft/in, miles) दोनों इकाइयों का समर्थन करते हैं।',
      },
    ],
    relatedToolSlugs: ['bmi-calculator', 'calorie-calculator', 'water-intake-calculator'],
    relatedArticleSlugs: ['protein-planning-india-diets', 'home-strength-workout-plan'],
  },
  {
    id: 'art-macros-usa',
    title: 'How to Read U.S. Nutrition Labels and Set Realistic Macro Targets',
    slug: 'usa-nutrition-labels-macro-guide',
    route: '/articles/usa-nutrition-labels-macro-guide',
    countries: ['usa'],
    countryLabel: 'United States',
    categories: ['Nutrition', 'Weight Loss', 'Weight Gain', 'Bodybuilding'],
    primaryCategory: 'Nutrition',
    contentType: 'Articles',
    language: 'English',
    description:
      'Turn U.S. Nutrition Facts serving sizes, calories, and gram totals into practical daily protein, carbohydrate, and fat targets.',
    thumbnail: '/src/assets/images/hero_fitness_athlete_1796529589103.jpg',
    publishedDate: '2026-12-17',
    seoTitle: 'Reading U.S. Nutrition Labels & Setting Macro Targets | RajFitBox',
    metaDescription:
      'Learn how U.S. Nutrition Facts panels align with daily macro splits for fat loss, maintenance, and lean muscle gain.',
    canonicalUrl: 'https://rajfitbox.online/articles/usa-nutrition-labels-macro-guide',
    status: 'published',
    keywords: ['usa', 'nutrition facts', 'macros', 'calories', 'weight loss', 'bodybuilding'],
    readTime: '5 min read',
    sections: [
      {
        heading: 'Serving Size First, Total Macros Second',
        paragraphs: [
          'Every U.S. Nutrition Facts label anchors its numbers to a single serving size rather than the entire package. Checking servings per container prevents accidental undercounting on snacks, dressings, and cereals.',
          'Once you know your estimated TDEE, use the Macro Calculator to translate daily calories into protein (4 kcal/g), carbohydrates (4 kcal/g), and fat (9 kcal/g).',
        ],
      },
      {
        heading: 'Choosing a Sustainable Macro Split',
        paragraphs: [
          'A balanced 30% protein / 40% carbs / 30% fat split works well for many active adults, while lifters in a calorie deficit often push protein slightly higher to support lean mass retention.',
        ],
        bullets: [
          'Check added sugars vs. dietary fiber on carbohydrate-heavy staples.',
          'Keep saturated fat modest while prioritizing olive oil, nuts, avocados, and fatty fish.',
          'Track weekly average body weight rather than reacting to single-day water shifts.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do U.S. food labels round calorie values?',
        answer:
          'Yes—FDA rounding rules allow small rounding tolerances, which is why grams of protein, carbs, and fats multiplied by 4/4/9 occasionally differ by a few calories from the headline number.',
      },
    ],
    relatedToolSlugs: ['macro-calculator', 'calorie-calculator', 'tdee-calculator'],
    relatedArticleSlugs: ['strength-progression-1rm-guide', 'sustainable-calorie-deficit-guide'],
  },
  {
    id: 'plan-strength-usa-global',
    title: '4-Day Progressive Overload Strength Plan Using 1RM Percentages',
    slug: 'strength-progression-1rm-guide',
    route: '/articles/strength-progression-1rm-guide',
    countries: ['usa', 'canada', 'uk', 'australia', 'uae'],
    countryLabel: 'USA, UK, Canada, Australia & UAE',
    categories: ['Workout', 'Bodybuilding', 'Exercise', 'Weight Gain'],
    primaryCategory: 'Bodybuilding',
    contentType: 'Workout Plans',
    language: 'English',
    description:
      'Structure upper/lower barbell and dumbbell training days using submaximal 70–85% 1RM estimates and timed rest intervals.',
    thumbnail: '/src/assets/images/hero_fitness_athlete_1796529589103.jpg',
    publishedDate: '2026-12-16',
    seoTitle: '4-Day Strength Workout Plan Using 1RM Percentages | RajFitBox',
    metaDescription:
      'Follow a structured 4-day upper/lower strength training plan built around safe submaximal 1RM percentages and rest timers.',
    canonicalUrl: 'https://rajfitbox.online/articles/strength-progression-1rm-guide',
    status: 'published',
    keywords: ['workout plan', '1rm', 'strength', 'bodybuilding', 'upper lower', 'weight gain'],
    readTime: '6 min read',
    sections: [
      {
        heading: 'Why Submaximal Percentages Beat Ego Lifting',
        paragraphs: [
          'Instead of testing a risky true one-rep max, plug a clean 5-to-8 rep set into our One Rep Max Calculator. Working mostly in the 70%–85% range builds muscle and technical consistency with lower joint stress.',
        ],
      },
      {
        heading: 'Weekly Upper / Lower Split Outline',
        paragraphs: [
          'Schedule two non-consecutive upper-body sessions and two lower-body sessions each week, resting 2–3 minutes on primary compound lifts and 60–90 seconds on accessories.',
        ],
        bullets: [
          'Day 1 (Upper A): Bench press or dumbbell press (4×6 @ ~80%), barbell or cable row (4×8), overhead press (3×8), lateral raises & curls.',
          'Day 2 (Lower A): Back squat or goblet squat (4×6 @ ~80%), Romanian deadlift (3×8), walking lunges (3×10/leg), standing calf raises.',
          'Day 3 (Upper B): Incline press (4×8 @ ~75%), pull-ups or lat pulldown (4×8), face pulls, triceps extensions.',
          'Day 4 (Lower B): Deadlift or trap-bar deadlift (3×5 @ ~80%), leg press or split squat (3×10), hamstring curls, plank holds.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long should I rest between heavy compound sets?',
        answer:
          'Resting 2 to 3 minutes helps restore force output for compound squats, presses, and pulls. Use the RajFitBox Workout Rest Timer to stay consistent.',
      },
    ],
    relatedToolSlugs: ['one-rep-max-calculator', 'workout-rest-timer', 'protein-calculator'],
    relatedArticleSlugs: ['usa-nutrition-labels-macro-guide', 'home-strength-workout-plan'],
  },
  {
    id: 'art-uk-5k-running',
    title: 'How to Pace Your First 5K and 10K Consistently Without Burning Out',
    slug: 'uk-5k-10k-running-pace-guide',
    route: '/articles/uk-5k-10k-running-pace-guide',
    countries: ['uk', 'singapore', 'australia', 'canada'],
    countryLabel: 'UK, Singapore, Australia & Canada',
    categories: ['Running', 'Exercise', 'Fitness'],
    primaryCategory: 'Running',
    contentType: 'Articles',
    language: 'English',
    description:
      'Learn negative-split pacing, conversational easy-run effort, and how to translate 5K times into realistic 10K targets.',
    thumbnail: '/src/assets/images/about_fitness_workspace_1796529589082.jpg',
    publishedDate: '2026-12-15',
    seoTitle: '5K and 10K Running Pace Guide: Even Splits & Training | RajFitBox',
    metaDescription:
      'Master even-split pacing for 5K and 10K runs using min/km and min/mile calculators, easy aerobic runs, and smart recovery.',
    canonicalUrl: 'https://rajfitbox.online/articles/uk-5k-10k-running-pace-guide',
    status: 'published',
    keywords: ['running', '5k', '10k', 'pace', 'uk', 'parkrun', 'cardio'],
    readTime: '5 min read',
    sections: [
      {
        heading: 'The #1 Beginner Pacing Mistake',
        paragraphs: [
          'Most recreational runners start their first kilometre 15–25 seconds faster than their sustainable average because fresh legs and event excitement mask early effort. That early surge often leads to heavy fatigue in the final third.',
          'Using our Pace Calculator beforehand lets you write down clear kilometre or mile checkpoints before you lace up.',
        ],
      },
      {
        heading: 'Three Weekly Building Blocks for Better Endurance',
        paragraphs: [
          'Steady aerobic volume builds endurance far more safely than racing every training run.',
        ],
        bullets: [
          'Easy Conversational Runs (2×/week): Run slowly enough to speak full sentences comfortably.',
          'Controlled Tempo or Strides (1×/week): Include short 20-second crisp accelerations or 15 minutes at comfortably hard effort.',
          'Hydration & Recovery: Replace fluids after humid or brisk sessions and allow rest days between harder efforts.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I sustain my 5K pace for a 10K race?',
        answer:
          'Typically a 10K pace is roughly 10–20 seconds per kilometre slower than an all-out 5K pace for recreational runners.',
      },
    ],
    relatedToolSlugs: ['pace-calculator', 'running-speed-calculator', 'workout-calorie-estimator'],
    relatedArticleSlugs: ['treadmill-speed-conversion-canada', 'humid-climate-hydration-guide'],
  },
  {
    id: 'guide-uk-waist-height',
    title: 'Waist-to-Height Ratio Explained: Why Simple Tape Checks Complement BMI',
    slug: 'waist-to-height-ratio-guide',
    route: '/articles/waist-to-height-ratio-guide',
    countries: ['uk', 'japan', 'india', 'usa'],
    countryLabel: 'UK, Japan, India & USA',
    categories: ['Health and Wellness', 'Fitness', 'Weight Loss'],
    primaryCategory: 'Health and Wellness',
    contentType: 'Guides',
    language: 'English',
    description:
      'Understand how to measure waist circumference properly, what a 0.50 ratio means as a general benchmark, and why BMI alone has limits.',
    thumbnail: '/src/assets/images/about_fitness_workspace_1796529589082.jpg',
    publishedDate: '2026-12-14',
    seoTitle: 'Waist-to-Height Ratio Guide vs BMI Explained | RajFitBox',
    metaDescription:
      'Learn proper tape placement for Waist-to-Height Ratio, how it compares to BMI, and how to interpret results responsibly.',
    canonicalUrl: 'https://rajfitbox.online/articles/waist-to-height-ratio-guide',
    status: 'published',
    keywords: ['waist to height', 'bmi', 'body measurement', 'uk', 'japan', 'wellness'],
    readTime: '4 min read',
    sections: [
      {
        heading: 'Why Height-Adjusted Waist Measures Are Helpful',
        paragraphs: [
          'BMI looks only at total body weight relative to height, so it cannot tell whether weight sits as skeletal muscle or central abdominal fat. Waist-to-Height Ratio (WHtR) adds context by comparing waist circumference directly to stature.',
        ],
      },
      {
        heading: 'How to Take a Consistent Tape Measurement',
        paragraphs: [
          'Small changes in posture or breathing can alter tape readings by 1–2 cm, so consistency matters.',
        ],
        bullets: [
          'Stand upright and relaxed without sucking in your stomach.',
          'Place a flexible measuring tape horizontally midway between your lowest rib and the top of your hip bone.',
          'Take the reading right after a gentle, normal exhale.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does a Waist-to-Height Ratio above 0.50 diagnose a medical issue?',
        answer:
          'No. Like BMI, WHtR is an educational screening ratio, not a medical diagnosis. Share any personal health concerns with a qualified doctor.',
      },
    ],
    relatedToolSlugs: ['waist-to-height-ratio', 'bmi-calculator', 'body-fat-calculator'],
    relatedArticleSlugs: ['sustainable-calorie-deficit-guide', 'japan-walking-wellness-guide'],
  },
  {
    id: 'guide-canada-treadmill',
    title: 'Winter Indoor Cardio: Matching Outdoor Running Pace to Treadmill Speeds',
    slug: 'treadmill-speed-conversion-canada',
    route: '/articles/treadmill-speed-conversion-canada',
    countries: ['canada', 'germany', 'usa'],
    countryLabel: 'Canada, Germany & USA',
    categories: ['Running', 'Exercise', 'Workout'],
    primaryCategory: 'Running',
    contentType: 'Guides',
    language: 'English',
    description:
      'Convert outdoor min/km and min/mile running splits into exact treadmill km/h and mph belt speeds for cold-weather training.',
    thumbnail: '/src/assets/images/hero_fitness_athlete_1796529589103.jpg',
    publishedDate: '2026-12-14',
    seoTitle: 'Converting Running Pace to Treadmill Speed (km/h & mph) | RajFitBox',
    metaDescription:
      'Easily translate outdoor running pace into treadmill km/h and mph settings for winter and indoor cardio workouts.',
    canonicalUrl: 'https://rajfitbox.online/articles/treadmill-speed-conversion-canada',
    status: 'published',
    keywords: ['canada', 'treadmill', 'running speed', 'km/h', 'mph', 'winter running'],
    readTime: '4 min read',
    sections: [
      {
        heading: 'Why Treadmills Use Speed While Runners Think in Pace',
        paragraphs: [
          'Outdoors, GPS watches report pace (such as 5:30 min/km). Indoors, treadmills control belt speed in km/h or mph. For instance, a 6:00 min/km jog equals 10.0 km/h (6.21 mph), while a 5:00 min/km pace equals 12.0 km/h (7.46 mph).',
        ],
      },
      {
        heading: 'Keeping Indoor Runs Engaging & Comfortable',
        paragraphs: [
          'Use a 0.5% to 1.0% incline when comfortable to approximate mild outdoor air resistance, keep a water bottle handy in heated gyms, and use the Running Speed Calculator anytime you adjust interval targets.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What treadmill speed equals a 30-minute 5K?',
        answer:
          'Running 5 km in 30 minutes equals 10.0 km/h (6.21 mph), or a 6:00 min/km pace.',
      },
    ],
    relatedToolSlugs: ['running-speed-calculator', 'pace-calculator', 'workout-calorie-estimator'],
    relatedArticleSlugs: ['uk-5k-10k-running-pace-guide', 'home-strength-workout-plan'],
  },
  {
    id: 'art-australia-kj-calories',
    title: 'Kilojoules (kJ) to Calories (kcal) and Summer Hydration in Australia',
    slug: 'australia-kilojoules-hydration-guide',
    route: '/articles/australia-kilojoules-hydration-guide',
    countries: ['australia'],
    countryLabel: 'Australia',
    categories: ['Nutrition', 'Health and Wellness', 'Running'],
    primaryCategory: 'Nutrition',
    contentType: 'Articles',
    language: 'English',
    description:
      'Convert Australian nutrition-label kilojoules into kilocalories quickly and plan fluid intake for sunny coastal training.',
    thumbnail: '/src/assets/images/about_fitness_workspace_1796529589082.jpg',
    publishedDate: '2026-12-13',
    seoTitle: 'Kilojoules to Calories & Outdoor Hydration Guide (Australia) | RajFitBox',
    metaDescription:
      'Convert kJ to kcal on Australian food labels and plan daily hydration ranges for warm-weather outdoor workouts.',
    canonicalUrl: 'https://rajfitbox.online/articles/australia-kilojoules-hydration-guide',
    status: 'published',
    keywords: ['australia', 'kilojoules', 'kj to kcal', 'hydration', 'water intake', 'nutrition'],
    readTime: '4 min read',
    sections: [
      {
        heading: 'Simple kJ to kcal Conversion Formula',
        paragraphs: [
          'Australian food labels and menu boards commonly list energy in kilojoules (kJ). Because 1 kilocalorie equals 4.184 kilojoules, dividing any kJ figure by 4.184 gives the exact kcal equivalent used in RajFitBox calorie and macro calculators.',
          'For quick mental math at the supermarket, dividing kJ by 4 gives a close ballpark estimate.',
        ],
      },
      {
        heading: 'Hydrating for Sunny Outdoor Sessions',
        paragraphs: [
          'Early-morning coastal runs, team sports, and outdoor bootcamps increase sweat losses. Pair our Water Intake Calculator’s Warm or Hot setting with electrolyte-containing meals after long sweaty workouts.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many kilojoules is a 2,000 kcal maintenance target?',
        answer:
          'Multiply 2,000 kcal by 4.184 to get approximately 8,368 kJ—close to the 8,700 kJ average adult reference seen on Australian packaging.',
      },
    ],
    relatedToolSlugs: ['water-intake-calculator', 'calorie-calculator', 'macro-calculator'],
    relatedArticleSlugs: ['humid-climate-hydration-guide', 'uk-5k-10k-running-pace-guide'],
  },
  {
    id: 'guide-germany-de',
    title: 'Grundumsatz (BMR) und Leistungsumsatz (TDEE) einfach erklärt (Deutsch)',
    slug: 'german-bmr-tdee-guide',
    route: '/articles/german-bmr-tdee-guide',
    countries: ['germany'],
    countryLabel: 'Germany',
    categories: ['Nutrition', 'Fitness', 'Weight Loss', 'Weight Gain'],
    primaryCategory: 'Nutrition',
    contentType: 'Guides',
    language: 'German',
    description:
      'Wie Sie Ihren Grundumsatz mit der Mifflin-St-Jeor-Formel berechnen und den täglichen Kalorienbedarf realistisch einschätzen.',
    thumbnail: '/src/assets/images/about_fitness_workspace_1796529589082.jpg',
    publishedDate: '2026-12-13',
    seoTitle: 'Grundumsatz (BMR) & TDEE Kalorienbedarf erklärt (Deutsch) | RajFitBox',
    metaDescription:
      'Praxisnahe Erklärung zu Grundumsatz (BMR), Aktivitätsfaktoren (PAL/TDEE) und gesunder Kalorienplanung in Kilogramm und Zentimetern.',
    canonicalUrl: 'https://rajfitbox.online/articles/german-bmr-tdee-guide',
    status: 'published',
    keywords: ['german', 'deutsch', 'grundumsatz', 'bmr', 'tdee', 'kalorienbedarf'],
    readTime: '4 min read',
    sections: [
      {
        heading: 'Was ist der Unterschied zwischen BMR und TDEE?',
        paragraphs: [
          'Der Grundumsatz (Basal Metabolic Rate, BMR) beschreibt die geschätzte Energiemenge, die der Körper in völliger Ruhe für lebenswichtige Funktionen benötigt. Mit dem BMR-Rechner auf RajFitBox wird dafür die bewährte Mifflin-St-Jeor-Formel genutzt.',
          'Der Gesamtumsatz (Total Daily Energy Expenditure, TDEE) multipliziert diesen Grundumsatz mit einem Aktivitätsfaktor zwischen 1,2 (überwiegend sitzend) und 1,9 (sehr hohe tägliche Belastung).',
        ],
      },
      {
        heading: 'Nachhaltige Anpassung für Abnehmen oder Muskelaufbau',
        paragraphs: [
          'Vermeiden Sie dauerhaft unter Ihrem Grundumsatz zu essen. Für ein moderates Ziel reicht oft ein Unterschied von etwa 250 bis 500 kcal pro Tag bezogen auf Ihren geschätzten TDEE.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Welche Einheiten nutzt der RajFitBox Rechner für Deutschland?',
        answer:
          'Alle Rechner unterstützen direkt metrische Angaben in Kilogramm (kg), Zentimetern (cm), Kilometern (km) und Litern.',
      },
    ],
    relatedToolSlugs: ['bmr-calculator', 'tdee-calculator', 'macro-calculator'],
    relatedArticleSlugs: ['sustainable-calorie-deficit-guide', 'treadmill-speed-conversion-canada'],
  },
  {
    id: 'guide-france-fr',
    title: 'Équilibre Nutritionnel, Macros et Dépense Énergétique (Français)',
    slug: 'french-nutrition-macros-guide',
    route: '/articles/french-nutrition-macros-guide',
    countries: ['france', 'canada'],
    countryLabel: 'France & Canada',
    categories: ['Nutrition', 'Health and Wellness', 'Fitness'],
    primaryCategory: 'Nutrition',
    contentType: 'Guides',
    language: 'French',
    description:
      'Comprendre les besoins quotidiens en calories, protéines, glucides et lipides avec des repères métriques simples et durables.',
    thumbnail: '/src/assets/images/about_fitness_workspace_1796529589082.jpg',
    publishedDate: '2026-12-12',
    seoTitle: 'Guide Calories, Protéines et Macronutriments (Français) | RajFitBox',
    metaDescription:
      'Estimez vos besoins caloriques quotidiens et répartissez vos protéines, glucides et lipides en grammes avec les outils RajFitBox.',
    canonicalUrl: 'https://rajfitbox.online/articles/french-nutrition-macros-guide',
    status: 'published',
    keywords: ['french', 'français', 'france', 'calories', 'macros', 'protéines', 'nutrition'],
    readTime: '4 min read',
    sections: [
      {
        heading: 'Calculer ses besoins énergétiques sans complexité',
        paragraphs: [
          'La planification alimentaire commence par une estimation réaliste de votre dépense énergétique totale (TDEE). Les calculateurs BMR et Calories de RajFitBox utilisent l’équation de Mifflin-St Jeor en kilogrammes et centimètres.',
        ],
      },
      {
        heading: 'Répartir protéines, glucides et lipides (4 / 4 / 9 kcal)',
        paragraphs: [
          'Les protéines et les glucides apportent environ 4 kcal par gramme, tandis que les lipides apportent 9 kcal par gramme. Le Calculateur de Macros vérifie automatiquement que vos pourcentages totalisent 100 %.',
        ],
        bullets: [
          'Privilégiez des aliments peu transformés, riches en fibres et en micronutriments.',
          'Ajustez les apports progressivement selon votre énergie et votre régularité d’entraînement.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Les résultats remplacent-ils un avis médical ou diététique ?',
        answer:
          'Non. Ces outils fournissent des estimations éducatives générales et ne remplacent pas le suivi d’un médecin ou d’un diététicien.',
      },
    ],
    relatedToolSlugs: ['macro-calculator', 'calorie-calculator', 'pace-calculator'],
    relatedArticleSlugs: ['sustainable-calorie-deficit-guide', 'waist-to-height-ratio-guide'],
  },
  {
    id: 'art-uae-singapore-hydration',
    title: 'Smart Hydration & Indoor-Outdoor Workout Planning in Warm Climates',
    slug: 'humid-climate-hydration-guide',
    route: '/articles/humid-climate-hydration-guide',
    countries: ['uae', 'singapore', 'india', 'australia'],
    countryLabel: 'UAE, Singapore, India & Australia',
    categories: ['Health and Wellness', 'Exercise', 'Running', 'Workout'],
    primaryCategory: 'Health and Wellness',
    contentType: 'Articles',
    language: 'English',
    description:
      'Practical hydration timing, heat-smart scheduling, and realistic fluid targets for workouts in warm or humid regions.',
    thumbnail: '/src/assets/images/hero_fitness_athlete_1796529589103.jpg',
    publishedDate: '2026-12-12',
    seoTitle: 'Hydration & Warm-Climate Workout Guide (UAE & Singapore) | RajFitBox',
    metaDescription:
      'Learn how to estimate daily water ranges and time outdoor cardio safely in hot or humid climates like UAE and Singapore.',
    canonicalUrl: 'https://rajfitbox.online/articles/humid-climate-hydration-guide',
    status: 'published',
    keywords: ['uae', 'singapore', 'hydration', 'water intake', 'humidity', 'heat fitness'],
    readTime: '4 min read',
    sections: [
      {
        heading: 'Why Heat and Humidity Change Effort and Sweat Loss',
        paragraphs: [
          'In humid coastal cities like Singapore or warm climates like the UAE, evaporative cooling is less efficient or sweat rates climb rapidly. Even at the same running pace, heart rate and perceived exertion rise noticeably.',
        ],
      },
      {
        heading: 'Practical Hydration Habits Around Training',
        paragraphs: [
          'Rather than chugging large amounts all at once, spread fluids steadily from morning through evening.',
        ],
        bullets: [
          'Use the Water Intake Calculator with Warm or Hot/Humid climate settings for a practical baseline range.',
          'Schedule demanding outdoor runs early in the morning or after sunset.',
          'Pair fluids with balanced meals containing sodium and potassium after heavy sweat sessions.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should everyone drink 4 litres of water every day?',
        answer:
          'No—hydration depends on body size, sweat rate, diet, and health conditions. Always follow personalized medical guidance if you have kidney or cardiovascular conditions.',
      },
    ],
    relatedToolSlugs: ['water-intake-calculator', 'workout-calorie-estimator', 'pace-calculator'],
    relatedArticleSlugs: ['australia-kilojoules-hydration-guide', 'uk-5k-10k-running-pace-guide'],
  },
  {
    id: 'guide-japan-jp',
    title: '毎日のウォーキングとBMI・腹囲バランス管理ガイド (日本語)',
    slug: 'japan-walking-wellness-guide',
    route: '/articles/japan-walking-wellness-guide',
    countries: ['japan'],
    countryLabel: 'Japan',
    categories: ['Health and Wellness', 'Fitness', 'Exercise'],
    primaryCategory: 'Health and Wellness',
    contentType: 'Guides',
    language: 'Japanese',
    description:
      '日本のライフスタイルに合わせた毎日の速歩（MET値活用）、BMI、ウエスト身長比のわかりやすい健康管理ガイド。',
    thumbnail: '/src/assets/images/about_fitness_workspace_1796529589082.jpg',
    publishedDate: '2026-12-11',
    seoTitle: '毎日のウォーキングとBMI・健康管理ガイド (日本語) | RajFitBox Japan',
    metaDescription:
      'BMI、ウエスト身長比、MET値を使った運動消費カロリー計算を日本語でわかりやすく解説。',
    canonicalUrl: 'https://rajfitbox.online/articles/japan-walking-wellness-guide',
    status: 'published',
    keywords: ['japanese', 'japan', 'walking', 'met', 'bmi', 'waist to height'],
    readTime: '4 min read',
    sections: [
      {
        heading: '日常の歩行量とMET値での消費エネルギー目安',
        paragraphs: [
          '激しいトレーニングだけでなく、毎日の通勤ウォーキングや速歩の積み重ねが基礎的な体力維持につながります。RajFitBoxの「Workout Calorie Estimator」では、体重（kg）と時間から速歩（3.8 MET）などの消費カロリー目安を計算できます。',
        ],
      },
      {
        heading: 'BMIとウエスト身長比をあわせて確認する',
        paragraphs: [
          '身長と体重から算出するBMIに加えて、ウエスト周囲径を身長で割る「Waist-to-Height Ratio」を確認することで、体型のバランスをより多角的に把握できます。いずれも一般的な参考指標であり、医療診断ではありません。',
        ],
      },
    ],
    faqs: [
      {
        question: '計算結果はどこかに保存されますか？',
        answer:
          'いいえ。すべての計算はお使いのブラウザ内で完結し、体重や身長などの個人測定値はサーバーに送信・保存されません。',
      },
    ],
    relatedToolSlugs: ['workout-calorie-estimator', 'waist-to-height-ratio', 'bmi-calculator'],
    relatedArticleSlugs: ['waist-to-height-ratio-guide', 'sustainable-calorie-deficit-guide'],
  },
  {
    id: 'art-calorie-deficit-global',
    title: 'Sustainable Weight Loss: Building a Moderate Calorie Deficit Without Burnout',
    slug: 'sustainable-calorie-deficit-guide',
    route: '/articles/sustainable-calorie-deficit-guide',
    countries: ['india', 'usa', 'uk', 'canada', 'australia', 'germany', 'france', 'uae', 'singapore', 'japan'],
    countryLabel: 'Global · All 10 Countries',
    categories: ['Weight Loss', 'Nutrition', 'Health and Wellness'],
    primaryCategory: 'Weight Loss',
    contentType: 'Articles',
    language: 'English',
    description:
      'Why modest 250–500 kcal daily adjustments paired with adequate protein and walking outperform crash diets over time.',
    thumbnail: '/src/assets/images/about_fitness_workspace_1796529589082.jpg',
    publishedDate: '2026-12-10',
    seoTitle: 'Sustainable Calorie Deficit Guide for Healthy Weight Loss | RajFitBox',
    metaDescription:
      'Learn how to choose a realistic 250–500 kcal deficit from TDEE, protect muscle with protein, and track progress calmly.',
    canonicalUrl: 'https://rajfitbox.online/articles/sustainable-calorie-deficit-guide',
    status: 'published',
    keywords: ['weight loss', 'calorie deficit', 'tdee', 'nutrition', 'fat loss'],
    readTime: '5 min read',
    sections: [
      {
        heading: 'Start From Maintenance (TDEE), Not Arbitrary Starvation',
        paragraphs: [
          'Extreme low-calorie plans create rapid fatigue, hunger, and rebound weight regain. A steadier approach begins by estimating your TDEE with our Calorie Calculator and subtracting a moderate 250–500 kcal.',
        ],
      },
      {
        heading: 'Habits That Protect Energy and Lean Mass',
        paragraphs: [
          'Pairing a moderate food deficit with resistance exercise, daily walking, sleep, and adequate protein keeps energy predictable.',
        ],
        bullets: [
          'Keep daily protein steady using the Protein Calculator.',
          'Include high-volume vegetables, fruits, and whole grains for fullness.',
          'Use weekly average scale weights rather than stressing over daily fluctuations.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What if the scale stalls for a few days?',
        answer:
          'Short-term water retention from salty meals, sore muscles, or poor sleep commonly masks fat loss for several days. Look at 2–3 week trends before adjusting calories.',
      },
    ],
    relatedToolSlugs: ['calorie-calculator', 'tdee-calculator', 'protein-calculator'],
    relatedArticleSlugs: ['protein-planning-india-diets', 'usa-nutrition-labels-macro-guide'],
  },
  {
    id: 'plan-home-workout-global',
    title: '3-Day Home Dumbbell & Bodyweight Workout Plan for Beginners',
    slug: 'home-strength-workout-plan',
    route: '/articles/home-strength-workout-plan',
    countries: ['india', 'usa', 'uk', 'canada', 'australia', 'germany', 'france', 'uae', 'singapore', 'japan'],
    countryLabel: 'Global · All 10 Countries',
    categories: ['Workout', 'Exercise', 'Fitness', 'Weight Gain'],
    primaryCategory: 'Workout',
    contentType: 'Workout Plans',
    language: 'English',
    description:
      'A practical 35-minute full-body routine you can complete on a mat with a pair of dumbbells and our built-in rest timer.',
    thumbnail: '/src/assets/images/hero_fitness_athlete_1796529589103.jpg',
    publishedDate: '2026-12-09',
    seoTitle: '3-Day Home Dumbbell & Bodyweight Workout Plan | RajFitBox',
    metaDescription:
      'Follow a beginner-friendly 3-day full-body home workout using dumbbells, bodyweight exercises, and 60–90 second rest intervals.',
    canonicalUrl: 'https://rajfitbox.online/articles/home-strength-workout-plan',
    status: 'published',
    keywords: ['home workout', 'dumbbell workout', 'beginner workout plan', 'exercise', 'fitness'],
    readTime: '5 min read',
    sections: [
      {
        heading: 'Full-Body Consistency in Three Sessions a Week',
        paragraphs: [
          'You do not need an entire commercial gym to build foundational strength. Training Monday, Wednesday, and Friday for 35 minutes gives every major muscle group regular stimulus plus full recovery days in between.',
        ],
      },
      {
        heading: 'The 5-Movement Circuit (3 Rounds)',
        paragraphs: [
          'Warm up for 5 minutes with arm circles, hip hinges, and bodyweight squats, then perform 8–12 controlled repetitions per movement with 60–90 seconds rest.',
        ],
        bullets: [
          'Goblet Squats (quads, glutes, core).',
          'Incline or Floor Push-Ups (chest, shoulders, triceps).',
          'One-Arm Dumbbell Rows (upper back, biceps).',
          'Dumbbell Shoulder Press (shoulders, upper stability).',
          'Glute Bridges or Reverse Lunges + Forearm Plank (30–45 seconds).',
        ],
      },
    ],
    faqs: [
      {
        question: 'When should I increase dumbbell weight or reps?',
        answer:
          'When you can complete 12 clean repetitions on all 3 sets with steady form, increase reps slightly or step up to the next pair of dumbbells.',
      },
    ],
    relatedToolSlugs: ['workout-rest-timer', 'workout-calorie-estimator', 'one-rep-max-calculator'],
    relatedArticleSlugs: ['strength-progression-1rm-guide', 'lean-weight-gain-basics'],
  },
  {
    id: 'art-lean-weight-gain',
    title: 'Healthy Weight Gain Basics: Gradual Surplus, Protein & Strength Training',
    slug: 'lean-weight-gain-basics',
    route: '/articles/lean-weight-gain-basics',
    countries: ['india', 'usa', 'uk', 'canada', 'uae', 'singapore'],
    countryLabel: 'India, USA, UK, Canada, UAE & Singapore',
    categories: ['Weight Gain', 'Bodybuilding', 'Nutrition'],
    primaryCategory: 'Weight Gain',
    contentType: 'Guides',
    language: 'English',
    description:
      'How to pair a controlled 250–350 kcal daily surplus with progressive resistance training to support steady, lean weight gain.',
    thumbnail: '/src/assets/images/hero_fitness_athlete_1796529589103.jpg',
    publishedDate: '2026-12-08',
    seoTitle: 'Healthy Weight Gain Guide: Calories, Protein & Training | RajFitBox',
    metaDescription:
      'Learn how to calculate a gradual calorie surplus, balance macros, and pair weight gain with strength training on RajFitBox.',
    canonicalUrl: 'https://rajfitbox.online/articles/lean-weight-gain-basics',
    status: 'published',
    keywords: ['weight gain', 'lean bulk', 'calorie surplus', 'bodybuilding', 'protein'],
    readTime: '4 min read',
    sections: [
      {
        heading: 'Why Modest Surpluses Work Better Than Force-Feeding',
        paragraphs: [
          'Eating thousands of extra calories above maintenance mostly increases unwanted fat gain and sluggishness. A steady 250–350 kcal surplus above your TDEE provides enough extra energy to support recovery and gradual strength progression.',
        ],
      },
      {
        heading: 'Simple Calorie-Dense Whole Food Additions',
        paragraphs: [
          'If appetite fills up fast, choose nutrient-rich additions that fit easily into regular meals.',
        ],
        bullets: [
          'Add nut butters, oats, bananas, or milk to smoothies.',
          'Cook with measured olive oil, ghee, or avocado alongside balanced protein portions.',
          'Pair extra food intake with 3–4 weekly resistance workouts.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which RajFitBox calculator estimates weight gain calories?',
        answer:
          'Open the Calorie Calculator, select Gain Weight, and choose Gradual (+250 kcal) or Moderate (+500 kcal) based on your pace preference.',
      },
    ],
    relatedToolSlugs: ['calorie-calculator', 'protein-calculator', 'one-rep-max-calculator'],
    relatedArticleSlugs: ['strength-progression-1rm-guide', 'home-strength-workout-plan'],
  },
];

export const CONTENT_ITEMS: ContentItem[] = [...EDITORIAL_ITEMS, ...CALCULATOR_ITEMS];

export function getPublishedContent(): ContentItem[] {
  return CONTENT_ITEMS.filter((item) => item.status === 'published');
}

export function getEditorialBySlug(slug: string): ContentItem | undefined {
  return EDITORIAL_ITEMS.find((item) => item.slug === slug && item.status === 'published');
}

export function getAvailableLanguages(): ContentLanguage[] {
  const published = getPublishedContent();
  const order: ContentLanguage[] = ['English', 'Hindi', 'German', 'French', 'Japanese'];
  return order.filter((lang) => published.some((item) => item.language === lang));
}

export function getAvailableContentTypes(): ContentType[] {
  const published = getPublishedContent();
  const order: ContentType[] = ['Articles', 'Calculators', 'Guides', 'Workout Plans', 'Web Stories'];
  return order.filter((ct) => published.some((item) => item.contentType === ct));
}
