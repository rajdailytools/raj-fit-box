import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Beef,
  Calculator,
  Dumbbell,
  Flame,
  Scale,
  Watch,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { CATEGORIES, getCategoryById } from '../data/categories';
import { TOOLS } from '../data/tools';
import { getPublishedContent } from '../data/contentItems';
import { COUNTRIES } from '../data/countries';
import { HOME_FAQS } from '../data/homeFaqs';
import { useSEO } from '../hooks/useSEO';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { SearchBar } from '../components/SearchBar';
import { CategoryFilter, type CategoryFilterValue } from '../components/CategoryFilter';
import { ToolCard } from '../components/ToolCard';
import { FeaturedBmiWidget } from '../components/FeaturedBmiWidget';
import { FAQ } from '../components/FAQ';
import { HealthDisclaimer } from '../components/HealthDisclaimer';
import { AdsterraBanner300x250, AdsterraMobileBanner320x50 } from '../components/AdsterraAd';
import { GlobalSearchSection } from '../components/GlobalSearchSection';
import { CountrySelectionSection } from '../components/CountrySelectionSection';
import { ContentResourceCard } from '../components/ContentResourceCard';

const OVERVIEW_SLUGS = [
  'bmi-calculator',
  'calorie-calculator',
  'protein-calculator',
  'bmr-calculator',
];

const WHY_ITEMS = [
  {
    index: '01',
    title: 'Free online tools',
    description: 'Access all 15 fitness, nutrition, strength, and running calculators with zero subscriptions or paywalls.',
  },
  {
    index: '02',
    title: 'Easy calculations',
    description: 'Transparent formulas with metric and imperial unit toggles, clear labels, and worked examples.',
  },
  {
    index: '03',
    title: 'Mobile-friendly experience',
    description: 'Designed cleanly for gym floors, track sessions, tablets, and desktop planning without overflow.',
  },
  {
    index: '04',
    title: 'No installation required',
    description: 'Open any calculator directly in your browser—nothing to download, update, or register.',
  },
  {
    index: '05',
    title: 'Fast results',
    description: 'Instant browser-side math with copyable summaries and zero waiting on external servers.',
  },
  {
    index: '06',
    title: 'Privacy-conscious tools',
    description: 'Your height, weight, age, and workout figures stay on your device and are never saved in an account.',
  },
  {
    index: '07',
    title: 'Simple fitness guidance',
    description: 'Honest formula explanations, realistic ranges, and responsible health context on every page.',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Choose your fitness tool',
    description:
      'Pick from 15 specialized calculators across body measurements, nutrition, weight management, strength, and running.',
  },
  {
    step: '02',
    title: 'Enter your measurements',
    description:
      'Switch effortlessly between metric (kg, cm, km) and imperial (lb, ft/in, mi) units with built-in input validation.',
  },
  {
    step: '03',
    title: 'Get your calculated results',
    description:
      'Review clear tabular numbers, reference ranges, formula explanations, and copy your summary in one tap.',
  },
];

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilterValue>('all');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const {
    preferredCountry,
    setPreferredCountry,
    rememberCountry,
    toggleRememberCountry,
  } = useCountryPreference();

  useSEO({
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.defaultDescription,
    path: '/',
  });

  const overviewTools = useMemo(
    () =>
      OVERVIEW_SLUGS.map((slug) => TOOLS.find((t) => t.slug === slug)).filter(
        (t): t is (typeof TOOLS)[number] => Boolean(t)
      ),
    []
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: TOOLS.length };
    CATEGORIES.forEach((cat) => {
      counts[cat.id] = TOOLS.filter((t) => t.categoryId === cat.id).length;
    });
    return counts;
  }, []);

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const matchesCat = selectedCategory === 'all' || tool.categoryId === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const cat = getCategoryById(tool.categoryId);
      return (
        tool.title.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        cat.name.toLowerCase().includes(q) ||
        tool.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory]);

  const publishedContent = useMemo(() => getPublishedContent(), []);

  const trendingArticles = useMemo(() => {
    const articles = publishedContent.filter((item) => item.contentType === 'Articles');
    const matched =
      preferredCountry === 'all'
        ? articles
        : articles.filter((a) => a.countries.includes(preferredCountry));
    return (matched.length > 0 ? matched : articles).slice(0, 3);
  }, [publishedContent, preferredCountry]);

  const evergreenGuides = useMemo(() => {
    const guides = publishedContent.filter((item) => item.contentType === 'Guides');
    const matched =
      preferredCountry === 'all'
        ? guides
        : guides.filter((g) => g.countries.includes(preferredCountry));
    return (matched.length > 0 ? matched : guides).slice(0, 3);
  }, [publishedContent, preferredCountry]);

  const workoutAndNutritionResources = useMemo(() => {
    const items = publishedContent.filter(
      (item) =>
        item.contentType === 'Workout Plans' ||
        (item.contentType !== 'Calculators' && item.categories.includes('Nutrition'))
    );
    const matched =
      preferredCountry === 'all'
        ? items
        : items.filter((r) => r.countries.includes(preferredCountry));
    return (matched.length > 0 ? matched : items).slice(0, 3);
  }, [publishedContent, preferredCountry]);

  const publishedWebStories = useMemo(
    () => publishedContent.filter((item) => item.contentType === 'Web Stories'),
    [publishedContent]
  );

  const preferredCountryMeta = useMemo(
    () =>
      preferredCountry === 'all'
        ? null
        : COUNTRIES.find((c) => c.id === preferredCountry) ?? null,
    [preferredCountry]
  );

  const scrollToTools = () => {
    const el = document.getElementById('all-tools');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCategories = () => {
    const el = document.getElementById('browse-categories');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* 1 & 2. EXISTING HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#E4EDE6] bg-gradient-to-b from-[#F3FAF5] via-[#F8FCF9] to-white dark:border-[#22352A] dark:from-[#0E1812] dark:via-[#0C1410] dark:to-[#0B120E]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#16834A] dark:text-[#36B879]">
                RajFitBox — Fitness Tools for Everyone
              </p>

              <h1 className="mt-3 text-[clamp(2.25rem,4.2vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
                Your Fitness Journey. Made Smarter.
              </h1>

              {/* Mobile Illustration Placement */}
              <div className="mt-6 lg:hidden">
                <div className="relative overflow-hidden rounded-3xl border border-[#D8EADE] bg-[#F3FAF5] p-3 dark:border-[#22352A] dark:bg-[#121C16]">
                  {!heroImgFailed ? (
                    <img
                      src={SITE_CONFIG.assets.heroIllustration}
                      alt="Athletic person exercising with dumbbells on an exercise mat alongside kettlebell, water bottle, and fitness icons"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="aspect-[4/3] w-full rounded-2xl object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl bg-[#E9F6EE] text-[#16834A] dark:bg-[#19261E] dark:text-[#36B879]">
                      <Dumbbell className="h-14 w-14" aria-hidden="true" />
                      <p className="mt-3 text-sm font-bold">RajFitBox Fitness Suite</p>
                    </div>
                  )}
                </div>
              </div>

              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
                Calculate your BMI, daily calories, protein needs, body measurements and workout
                metrics with free online fitness tools. Simple, practical and easy to use.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={scrollToTools}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#16834A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#126B3C] dark:bg-[#1D9A58] dark:hover:bg-[#16834A] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Explore All Tools</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={scrollToCategories}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#CBE3D2] bg-white px-6 py-3 text-sm font-semibold text-[#202B25] hover:border-[#16834A] hover:text-[#16834A] dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0] dark:hover:border-[#36B879] dark:hover:text-[#36B879] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Browse Categories
                </button>
              </div>

              <p className="mt-7 text-xs font-medium text-[#68776D] dark:text-[#9CB0A4]">
                15 Free Calculators · 10 Country Hubs · Metric &amp; Imperial · Runs Locally
              </p>
            </div>

            {/* Right Illustration Showcase (Desktop) */}
            <div className="relative hidden lg:col-span-6 lg:block">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-6 h-56 w-56 rounded-full bg-[#B8E9CA]/45 blur-3xl dark:bg-[#16834A]/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 -left-6 h-48 w-48 rounded-full bg-[#36B879]/20 blur-3xl dark:bg-[#36B879]/10"
              />

              <div className="relative rounded-3xl border border-[#D8EADE] bg-[#F3FAF5] p-3.5 dark:border-[#22352A] dark:bg-[#121C16]">
                {!heroImgFailed ? (
                  <img
                    src={SITE_CONFIG.assets.heroIllustration}
                    alt="Athletic person performing a dumbbell exercise on a mat beside hex dumbbells, water bottle, kettlebell, and fitness icons"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl bg-[#E9F6EE] text-[#16834A] dark:bg-[#19261E] dark:text-[#36B879]">
                    <Dumbbell className="h-16 w-16" aria-hidden="true" />
                    <p className="mt-3 text-base font-bold">Smart Fitness Tools</p>
                  </div>
                )}

                <Link
                  to="/tools/bmi-calculator"
                  className="group absolute -left-5 top-6 flex items-center gap-3 rounded-2xl border border-[#E4EDE6] bg-white/95 px-4 py-3 shadow-sm backdrop-blur-sm hover:border-[#16834A] dark:border-[#22352A] dark:bg-[#101914]/95 transition-colors"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3FAF5] text-[#16834A] dark:bg-[#19261E] dark:text-[#36B879]">
                    <Scale className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-[#68776D] dark:text-[#9CB0A4]">
                      BMI Reference
                    </p>
                    <p className="font-numeric text-sm font-bold text-[#202B25] dark:text-[#ECF5F0]">
                      22.9 <span className="font-sans text-xs font-semibold text-[#16834A] dark:text-[#36B879]">Normal</span>
                    </p>
                  </div>
                </Link>

                <Link
                  to="/tools/protein-calculator"
                  className="group absolute -bottom-4 left-8 flex items-center gap-3 rounded-2xl border border-[#E4EDE6] bg-white/95 px-4 py-3 shadow-sm backdrop-blur-sm hover:border-[#16834A] dark:border-[#22352A] dark:bg-[#101914]/95 transition-colors"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3FAF5] text-[#16834A] dark:bg-[#19261E] dark:text-[#36B879]">
                    <Beef className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-[#68776D] dark:text-[#9CB0A4]">
                      Daily Protein
                    </p>
                    <p className="font-numeric text-sm font-bold text-[#202B25] dark:text-[#ECF5F0]">
                      130 g <span className="font-sans text-xs font-normal text-[#68776D] dark:text-[#9CB0A4]">· 1.8 g/kg</span>
                    </p>
                  </div>
                </Link>

                <Link
                  to="/tools/pace-calculator"
                  className="group absolute -right-4 bottom-8 flex items-center gap-3 rounded-2xl border border-[#E4EDE6] bg-white/95 px-4 py-3 shadow-sm backdrop-blur-sm hover:border-[#16834A] dark:border-[#22352A] dark:bg-[#101914]/95 transition-colors"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3FAF5] text-[#16834A] dark:bg-[#19261E] dark:text-[#36B879]">
                    <Watch className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-[#68776D] dark:text-[#9CB0A4]">
                      10K Pace
                    </p>
                    <p className="font-numeric text-sm font-bold text-[#202B25] dark:text-[#ECF5F0]">
                      5:00 <span className="font-sans text-xs font-normal text-[#68776D] dark:text-[#9CB0A4]">/km</span>
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ADVANCED GLOBAL SEARCH & FILTERS */}
      <GlobalSearchSection
        preferredCountry={preferredCountry}
        onChangeCountry={setPreferredCountry}
      />

      {/* 4. INTERNATIONAL COUNTRY SELECTION — ALL 10 COUNTRIES */}
      <CountrySelectionSection
        preferredCountry={preferredCountry}
        onSelectPreference={setPreferredCountry}
        rememberCountry={rememberCountry}
        onToggleRemember={toggleRememberCountry}
      />

      {/* 5. POPULAR FITNESS TOOLS (Overview Cards + Featured BMI Calculator) */}
      <section aria-label="Core fitness calculators" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
              Popular Fitness Tools
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
              Core Fitness &amp; Nutrition Calculators
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16834A] hover:text-[#126B3C] dark:text-[#36B879] whitespace-nowrap"
          >
            <span>View all 15 tools</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {overviewTools.map((tool) => {
            const IconComponent =
              tool.slug === 'bmi-calculator'
                ? Scale
                : tool.slug === 'calorie-calculator'
                ? Calculator
                : tool.slug === 'protein-calculator'
                ? Beef
                : Flame;
            return (
              <Link
                key={tool.id}
                to={tool.route}
                className="group flex flex-col justify-between rounded-2xl border border-[#E4EDE6] bg-[#F3FAF5]/55 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16834A] hover:bg-white dark:border-[#22352A] dark:bg-[#121C16] dark:hover:border-[#36B879]"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#16834A] border border-[#E4EDE6] group-hover:bg-[#16834A] group-hover:text-white group-hover:border-[#16834A] dark:border-[#22352A] dark:bg-[#19261E] dark:text-[#36B879] transition-colors">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold tracking-tight text-[#202B25] group-hover:text-[#16834A] dark:text-[#ECF5F0] dark:group-hover:text-[#36B879] transition-colors">
                    {tool.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
                    {tool.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#16834A] dark:text-[#36B879]">
                  <span>Launch calculator</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Mobile-only 320x50 Banner — Separated from navigation and calculator inputs */}
      <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6 md:hidden">
        <AdsterraMobileBanner320x50 />
      </div>

      {/* Featured BMI Calculator */}
      <section aria-label="Featured BMI calculator" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <FeaturedBmiWidget />
      </section>

      {/* 6. BROWSE BY FITNESS CATEGORY & ALL 15 TOOLS */}
      <section
        id="all-tools"
        aria-label="All 15 fitness tools"
        className="border-y border-[#E4EDE6] bg-[#F3FAF5]/50 py-16 sm:py-20 dark:border-[#22352A] dark:bg-[#0E1712]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
              Browse by Fitness Category
            </p>
            <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
              All 15 Free Fitness Calculators &amp; Utilities
            </h2>
            <p className="mt-2.5 text-base text-[#68776D] dark:text-[#9CB0A4]">
              Filter calculators by category or search directly by name and fitness goal.
            </p>
          </div>

          <div className="mt-7 max-w-2xl">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              resultCount={filteredTools.length}
              totalCount={TOOLS.length}
            />
          </div>

          <div id="browse-categories" className="mt-6 scroll-mt-24">
            <CategoryFilter
              selected={selectedCategory}
              onSelect={setSelectedCategory}
              counts={categoryCounts}
            />
          </div>

          {filteredTools.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[#E4EDE6] bg-white p-10 text-center dark:border-[#22352A] dark:bg-[#121C16]">
              <p className="text-base font-bold text-[#202B25] dark:text-[#ECF5F0]">
                No tools match your current filter
              </p>
              <p className="mt-1 text-sm text-[#68776D] dark:text-[#9CB0A4]">
                Clear your search query or switch back to All Tools to browse all 15 calculators.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-4 inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#16834A] px-5 py-2 text-sm font-semibold text-white hover:bg-[#126B3C] cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. TRENDING FITNESS ARTICLES */}
      <section aria-label="Trending fitness articles" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
              {preferredCountryMeta
                ? `Published Articles for ${preferredCountryMeta.flag} ${preferredCountryMeta.name}`
                : 'Editorial Reads · International Fitness'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
              Trending Fitness Articles
            </h2>
          </div>
          {preferredCountryMeta && (
            <Link
              to={preferredCountryMeta.route}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16834A] hover:underline dark:text-[#36B879]"
            >
              <span>All {preferredCountryMeta.shortName} resources</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {trendingArticles.map((article) => (
            <ContentResourceCard key={article.id} item={article} />
          ))}
        </div>
      </section>

      {/* 8. EVERGREEN FITNESS GUIDES */}
      <section
        aria-label="Evergreen fitness guides"
        className="border-t border-[#E4EDE6] bg-[#F3FAF5]/40 py-14 dark:border-[#22352A] dark:bg-[#0E1712]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
              Step-by-Step Foundations
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
              Evergreen Fitness Guides
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {evergreenGuides.map((guide) => (
              <ContentResourceCard key={guide.id} item={guide} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. WORKOUT AND NUTRITION RESOURCES */}
      <section aria-label="Workout and nutrition resources" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
            Training &amp; Meal Planning
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
            Workout and Nutrition Resources
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {workoutAndNutritionResources.map((res) => (
            <ContentResourceCard key={res.id} item={res} />
          ))}
        </div>
      </section>

      {/* 10. WEB STORIES SECTION — Rendered ONLY when published Web Stories exist */}
      {publishedWebStories.length > 0 && (
        <section aria-label="Fitness web stories" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
            Fitness Web Stories
          </h2>
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {publishedWebStories.map((story) => (
              <ContentResourceCard key={story.id} item={story} />
            ))}
          </div>
        </section>
      )}

      {/* HOW IT WORKS */}
      <section aria-label="How RajFitBox works" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
            Three Simple Steps
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
            How RajFitBox Works
          </h2>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#E4EDE6] bg-white p-7 dark:border-[#22352A] dark:bg-[#121C16]"
            >
              <span className="font-numeric inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3FAF5] text-sm font-bold text-[#16834A] dark:bg-[#19261E] dark:text-[#36B879]">
                {item.step}
              </span>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 300x250 Content Banner — Visually separated between sections */}
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <AdsterraBanner300x250 />
      </div>

      {/* WHY CHOOSE RAJFITBOX */}
      <section
        aria-label="Why choose RajFitBox"
        className="border-t border-[#E4EDE6] bg-[#F3FAF5]/45 py-16 sm:py-20 dark:border-[#22352A] dark:bg-[#0E1712]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
                Built for Clarity &amp; Speed
              </p>
              <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
                Why Choose RajFitBox?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
                Every calculator is built around documented equations, straightforward unit
                conversions, and clean mobile usability—without sign-up walls or clutter.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {WHY_ITEMS.map((item) => (
                <div
                  key={item.index}
                  className="border-t border-[#DCECE1] pt-4 dark:border-[#22352A]"
                >
                  <p className="font-numeric text-xs font-bold text-[#16834A] dark:text-[#36B879]">
                    {item.index}.
                  </p>
                  <h3 className="mt-1.5 text-base font-bold text-[#202B25] dark:text-[#ECF5F0]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ & DISCLAIMER */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 space-y-10">
        <FAQ items={HOME_FAQS} heading="Frequently Asked Questions" />
        <HealthDisclaimer />
      </section>
    </div>
  );
}
