import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Globe } from 'lucide-react';
import { COUNTRIES, getCountryBySlug } from '../data/countries';
import { getPublishedContent } from '../data/contentItems';
import { TOOLS } from '../data/tools';
import { useSEO } from '../hooks/useSEO';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolCard } from '../components/ToolCard';
import { ContentResourceCard } from '../components/ContentResourceCard';
import { FAQ } from '../components/FAQ';
import { HealthDisclaimer } from '../components/HealthDisclaimer';
import { NotFoundPage } from './NotFoundPage';

export function CountryPage() {
  const { countryId } = useParams<{ countryId: string }>();
  const country = countryId ? getCountryBySlug(countryId) : undefined;
  const { rememberCountry, setPreferredCountry } = useCountryPreference();

  useEffect(() => {
    if (country && rememberCountry) {
      setPreferredCountry(country.id);
    }
  }, [country, rememberCountry, setPreferredCountry]);

  const seoBreadcrumbs = useMemo(
    () =>
      country
        ? [
            { name: 'Home', path: '/' },
            { name: country.name, path: country.route },
          ]
        : [],
    [country]
  );

  const webPageSchema = useMemo(
    () =>
      country
        ? {
            name: country.seoTitle,
            description: country.seoDescription,
          }
        : undefined,
    [country]
  );

  useSEO({
    title: country ? country.seoTitle : 'Country Not Found | RajFitBox',
    description: country
      ? country.seoDescription
      : 'Country fitness hub page not found on RajFitBox.',
    path: country ? country.route : '/404',
    breadcrumbs: seoBreadcrumbs,
    webPage: webPageSchema,
  });

  if (!country) {
    return <NotFoundPage />;
  }

  const published = getPublishedContent();

  // Editorial content specifically matched to this country (articles, guides, workout plans)
  const countryEditorial = published
    .filter((item) => item.contentType !== 'Calculators' && item.countries.includes(country.id))
    .sort((a, b) => {
      // Country-specific items before multi-country items
      const aSpec = a.countries.length === 1 ? 1 : 0;
      const bSpec = b.countries.length === 1 ? 1 : 0;
      if (bSpec !== aSpec) return bSpec - aSpec;
      return b.publishedDate.localeCompare(a.publishedDate);
    });

  const countryArticles = countryEditorial.filter((i) => i.contentType === 'Articles');
  const countryGuidesAndPlans = countryEditorial.filter(
    (i) => i.contentType === 'Guides' || i.contentType === 'Workout Plans'
  );

  const recommendedTools = country.recommendedToolSlugs
    .map((slug) => TOOLS.find((t) => t.slug === slug))
    .filter((t): t is (typeof TOOLS)[number] => Boolean(t));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Countries', to: '/#explore-by-country' },
          { label: country.name },
        ]}
      />

      {/* Country Hero Header */}
      <header className="rounded-3xl border border-[#CBE3D2] bg-[#F3FAF5] p-6 sm:p-10 dark:border-[#22352A] dark:bg-[#121C16]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-4xl sm:text-5xl leading-none" aria-hidden="true">
            {country.flag}
          </span>
          <div>
            <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
              RajFitBox Country Hub · {country.primaryLanguage}
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
              Fitness Tools &amp; Guides in {country.name}
            </h1>
          </div>
        </div>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
          {country.intro}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#D8EADE] pt-5 sm:grid-cols-2 dark:border-[#22352A]">
          <div>
            <p className="text-xs font-semibold text-[#202B25] dark:text-[#ECF5F0]">
              Local Measurement Convention
            </p>
            <p className="mt-1 text-sm text-[#68776D] dark:text-[#9CB0A4]">
              {country.unitConvention}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#202B25] dark:text-[#ECF5F0]">
              Food &amp; Energy Labeling Context
            </p>
            <p className="mt-1 text-sm text-[#68776D] dark:text-[#9CB0A4]">
              {country.energyLabelNote}
            </p>
          </div>
        </div>
      </header>

      {/* Recommended Fitness Calculators */}
      <section aria-labelledby="country-tools-heading" className="mt-14">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
              Free Calculators for {country.shortName}
            </p>
            <h2
              id="country-tools-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]"
            >
              Recommended Fitness Calculators
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16834A] hover:underline dark:text-[#36B879]"
          >
            <span>Browse all 15 calculators</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {recommendedTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Country-Specific Articles */}
      {countryArticles.length > 0 && (
        <section aria-labelledby="country-articles-heading" className="mt-14">
          <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
            Published Articles
          </p>
          <h2
            id="country-articles-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]"
          >
            Nutrition, Weight &amp; Fitness Articles for {country.shortName}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {countryArticles.map((article) => (
              <ContentResourceCard key={article.id} item={article} />
            ))}
          </div>
        </section>
      )}

      {/* Country Nutrition Guides & Workout Resources */}
      {countryGuidesAndPlans.length > 0 && (
        <section aria-labelledby="country-guides-heading" className="mt-14">
          <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
            Guides &amp; Workout Resources
          </p>
          <h2
            id="country-guides-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]"
          >
            Guides &amp; Workout Plans Relevant to {country.shortName}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {countryGuidesAndPlans.map((item) => (
              <ContentResourceCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      {/* Country Fitness Trends */}
      <section aria-labelledby="country-trends-heading" className="mt-14">
        <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
          Regional Training Context
        </p>
        <h2
          id="country-trends-heading"
          className="mt-1 text-2xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]"
        >
          Popular Fitness &amp; Wellness Trends in {country.shortName}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {country.fitnessTrends.map((trend, idx) => (
            <div
              key={trend.title}
              className="rounded-2xl border border-[#E4EDE6] bg-white p-6 dark:border-[#22352A] dark:bg-[#121C16]"
            >
              <span className="font-numeric text-xs font-bold text-[#16834A] dark:text-[#36B879]">
                0{idx + 1}.
              </span>
              <h3 className="mt-2 text-lg font-bold text-[#202B25] dark:text-[#ECF5F0]">
                {trend.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
                {trend.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Switch Country Bar */}
      <section aria-label="Explore other countries" className="mt-14 rounded-2xl border border-[#E4EDE6] bg-[#F3FAF5]/55 p-6 dark:border-[#22352A] dark:bg-[#121C16]">
        <div className="flex items-center gap-2 text-sm font-bold text-[#202B25] dark:text-[#ECF5F0]">
          <Globe className="h-4 w-4 text-[#16834A] dark:text-[#36B879]" aria-hidden="true" />
          <span>Explore Other Countries on RajFitBox</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {COUNTRIES.map((c) => {
            const active = c.id === country.id;
            return (
              <Link
                key={c.id}
                to={c.route}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#16834A] bg-[#16834A] text-white dark:border-[#1D9A58] dark:bg-[#1D9A58]'
                    : 'border-[#E4EDE6] bg-white text-[#202B25] hover:border-[#36B879] dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0]'
                }`}
              >
                <span aria-hidden="true">{c.flag}</span>
                <span>{c.shortName}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Country FAQs */}
      <div className="mt-14">
        <FAQ items={country.faqs} heading={`${country.shortName} Fitness FAQs`} />
      </div>

      {/* Health Disclaimer */}
      <div className="mt-10">
        <HealthDisclaimer />
      </div>
    </div>
  );
}
