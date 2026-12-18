import { Link } from 'react-router-dom';
import { ArrowRight, Check, Globe } from 'lucide-react';
import { COUNTRIES, type CountryId } from '../data/countries';
import { getPublishedContent } from '../data/contentItems';
import type { CountrySelection } from '../hooks/useCountryPreference';

interface CountrySelectionSectionProps {
  preferredCountry: CountrySelection;
  onSelectPreference: (country: CountrySelection) => void;
  rememberCountry: boolean;
  onToggleRemember: () => void;
}

export function CountrySelectionSection({
  preferredCountry,
  onSelectPreference,
  rememberCountry,
  onToggleRemember,
}: CountrySelectionSectionProps) {
  const published = getPublishedContent();

  return (
    <section
      id="explore-by-country"
      aria-labelledby="country-section-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
            International Fitness Discovery · 10 Countries
          </p>
          <h2
            id="country-section-heading"
            className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]"
          >
            Explore Fitness Resources by Country
          </h2>
          <p className="mt-2 text-base text-[#68776D] dark:text-[#9CB0A4]">
            Choose your country to discover relevant fitness guides, calculators, nutrition
            information and workout resources.
          </p>
        </div>

        {/* Remember My Country Preference Control */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onSelectPreference('all')}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              preferredCountry === 'all'
                ? 'border-[#16834A] bg-[#16834A] text-white dark:border-[#1D9A58] dark:bg-[#1D9A58]'
                : 'border-[#E4EDE6] bg-white text-[#202B25] hover:border-[#36B879] dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0]'
            }`}
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Countries</span>
          </button>

          <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-xl border border-[#E4EDE6] bg-[#F3FAF5]/70 px-3.5 py-1.5 text-xs font-semibold text-[#202B25] dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0]">
            <input
              type="checkbox"
              checked={rememberCountry}
              onChange={onToggleRemember}
              className="h-3.5 w-3.5 rounded accent-[#16834A]"
            />
            <span>Remember My Country</span>
          </label>
        </div>
      </div>

      {/* Responsive 10-Country Grid: 2 cols mobile, 3 sm, 5 lg */}
      <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
        {COUNTRIES.map((country) => {
          const isSelected = preferredCountry === country.id;
          const resourceCount = published.filter((item) =>
            item.countries.includes(country.id as CountryId)
          ).length;

          return (
            <Link
              key={country.id}
              to={country.route}
              onClick={() => onSelectPreference(country.id)}
              className={`group flex min-h-[126px] flex-col justify-between rounded-2xl border p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 ${
                isSelected
                  ? 'border-[#16834A] bg-[#F3FAF5] dark:border-[#36B879] dark:bg-[#15241B]'
                  : 'border-[#E4EDE6] bg-white hover:border-[#36B879] dark:border-[#22352A] dark:bg-[#121C16] dark:hover:border-[#36B879]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-2xl sm:text-3xl leading-none" aria-hidden="true">
                  {country.flag}
                </span>
                {isSelected ? (
                  <span
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#16834A] text-white dark:bg-[#36B879] dark:text-[#0B120E]"
                    title="Preferred country selected"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                ) : (
                  <ArrowRight
                    className="h-4 w-4 text-[#68776D] opacity-60 transition-all group-hover:translate-x-0.5 group-hover:text-[#16834A] group-hover:opacity-100 dark:text-[#9CB0A4] dark:group-hover:text-[#36B879]"
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="mt-4">
                <h3 className="text-sm sm:text-base font-bold tracking-tight text-[#202B25] group-hover:text-[#16834A] dark:text-[#ECF5F0] dark:group-hover:text-[#36B879] transition-colors">
                  {country.name}
                </h3>
                <p className="mt-0.5 font-numeric text-xs text-[#68776D] dark:text-[#9CB0A4]">
                  {resourceCount} resources
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
