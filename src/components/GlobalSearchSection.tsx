import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import {
  getAvailableContentTypes,
  getAvailableLanguages,
  getPublishedContent,
  SEARCH_CATEGORIES,
  type ContentLanguage,
  type ContentType,
  type SearchCategory,
} from '../data/contentItems';
import type { CountrySelection } from '../hooks/useCountryPreference';
import {
  filterAndSortContent,
  getSearchSuggestions,
  type SortOption,
} from '../utils/contentSearch';
import { ContentResourceCard } from './ContentResourceCard';

interface GlobalSearchSectionProps {
  preferredCountry: CountrySelection;
  onChangeCountry: (country: CountrySelection) => void;
}

export function GlobalSearchSection({
  preferredCountry,
  onChangeCountry,
}: GlobalSearchSectionProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | SearchCategory>('all');
  const [contentType, setContentType] = useState<'all' | ContentType>('all');
  const [language, setLanguage] = useState<'all' | ContentLanguage>('all');
  const [sortBy, setSortBy] = useState<SortOption>('relevant');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [resultsExpanded, setResultsExpanded] = useState(false);

  const searchContainerRef = useRef<HTMLDivElement>(null);

  const availableLanguages = useMemo(() => getAvailableLanguages(), []);
  const availableContentTypes = useMemo(() => getAvailableContentTypes(), []);
  const totalPublishedCount = useMemo(() => getPublishedContent().length, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = useMemo(
    () => getSearchSuggestions(query, preferredCountry),
    [query, preferredCountry]
  );

  const hasActiveFilter =
    query.trim().length > 0 ||
    preferredCountry !== 'all' ||
    category !== 'all' ||
    contentType !== 'all' ||
    language !== 'all' ||
    sortBy !== 'relevant';

  const results = useMemo(
    () =>
      filterAndSortContent({
        query,
        country: preferredCountry,
        category,
        contentType,
        language,
        sortBy,
      }),
    [query, preferredCountry, category, contentType, language, sortBy]
  );

  const visibleResults = resultsExpanded ? results : results.slice(0, 6);

  const activeFilterCount = [
    preferredCountry !== 'all',
    category !== 'all',
    contentType !== 'all',
    language !== 'all',
    sortBy !== 'relevant',
  ].filter(Boolean).length;

  const clearAll = () => {
    setQuery('');
    onChangeCountry('all');
    setCategory('all');
    setContentType('all');
    setLanguage('all');
    setSortBy('relevant');
    setShowSuggestions(false);
    setResultsExpanded(false);
  };

  return (
    <section
      aria-label="Global fitness search and filters"
      className="border-b border-[#E4EDE6] bg-[#F3FAF5]/55 py-10 sm:py-12 dark:border-[#22352A] dark:bg-[#0E1712]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E4EDE6] bg-white p-5 sm:p-7 dark:border-[#22352A] dark:bg-[#101914]">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
                Global Fitness Search · {totalPublishedCount} Published Resources
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
                Search Tools, Articles, Workouts &amp; Nutrition Guides
              </h2>
            </div>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16834A] hover:underline dark:text-[#36B879] cursor-pointer self-start sm:self-auto"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear all search &amp; filters</span>
              </button>
            )}
          </div>

          {/* Search Input + Mobile Filter Toggle */}
          <div ref={searchContainerRef} className="relative mt-5">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#16834A] dark:text-[#36B879]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onFocus={() => setShowSuggestions(true)}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  placeholder="Search fitness tools, articles, workouts and nutrition guides..."
                  aria-label="Search fitness tools, articles, workouts and nutrition guides"
                  autoComplete="off"
                  className="h-12 w-full rounded-2xl border border-[#E4EDE6] bg-[#F3FAF5]/50 pl-12 pr-11 text-sm sm:text-[15px] text-[#202B25] placeholder-[#68776D] focus:border-[#16834A] focus:bg-white focus:outline-none dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] dark:placeholder-[#8CA396] dark:focus:border-[#36B879]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setShowSuggestions(false);
                    }}
                    aria-label="Clear search query"
                    className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#68776D] hover:bg-[#E4EDE6]/60 hover:text-[#202B25] dark:text-[#9CB0A4] dark:hover:bg-[#19261E] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}

                {/* Instant Autocomplete Suggestions */}
                {showSuggestions && query.trim().length > 0 && (
                  <div
                    role="listbox"
                    aria-label="Instant search suggestions"
                    className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-[#E4EDE6] bg-white shadow-xl dark:border-[#22352A] dark:bg-[#121C16]"
                  >
                    {suggestions.length === 0 ? (
                      <p className="px-4 py-3 text-xs text-[#68776D] dark:text-[#9CB0A4]">
                        No instant matches for “{query.trim()}”. Try clearing country or category
                        filters.
                      </p>
                    ) : (
                      <ul className="divide-y divide-[#E4EDE6]/70 dark:divide-[#22352A]">
                        {suggestions.map((item) => (
                          <li key={item.id}>
                            <Link
                              to={item.route}
                              onClick={() => setShowSuggestions(false)}
                              className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F3FAF5] dark:hover:bg-[#19261E] transition-colors"
                            >
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">
                                  {item.title}
                                </p>
                                <p className="truncate text-xs text-[#68776D] dark:text-[#9CB0A4]">
                                  {item.contentType} · {item.countryLabel} · {item.primaryCategory}
                                </p>
                              </div>
                              <ArrowRight
                                className="h-4 w-4 shrink-0 text-[#16834A] dark:text-[#36B879]"
                                aria-hidden="true"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                aria-expanded={mobileFiltersOpen}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-[#E4EDE6] bg-white px-4 text-sm font-semibold text-[#202B25] hover:border-[#36B879] dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] md:hidden cursor-pointer"
              >
                <SlidersHorizontal className="h-4 w-4 text-[#16834A] dark:text-[#36B879]" aria-hidden="true" />
                <span>
                  Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
                </span>
              </button>
            </div>
          </div>

          {/* Filters Grid — Always visible on md+, collapsible panel on mobile */}
          <div
            className={`${
              mobileFiltersOpen ? 'mt-4 block' : 'hidden md:mt-4 md:block'
            } rounded-2xl border border-[#E4EDE6]/80 bg-[#F3FAF5]/45 p-4 dark:border-[#22352A] dark:bg-[#0D1510]`}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {/* Country Filter */}
              <div className="space-y-1">
                <label
                  htmlFor="global-filter-country"
                  className="block text-xs font-semibold text-[#68776D] dark:text-[#9CB0A4]"
                >
                  Country
                </label>
                <select
                  id="global-filter-country"
                  value={preferredCountry}
                  onChange={(e) => onChangeCountry(e.target.value as CountrySelection)}
                  className="h-10 w-full rounded-xl border border-[#E4EDE6] bg-white px-3 text-sm text-[#202B25] focus:border-[#16834A] focus:outline-none dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0]"
                >
                  <option value="all">All Countries</option>
                  {COUNTRIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.flag} {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Filter */}
              <div className="space-y-1">
                <label
                  htmlFor="global-filter-category"
                  className="block text-xs font-semibold text-[#68776D] dark:text-[#9CB0A4]"
                >
                  Category
                </label>
                <select
                  id="global-filter-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as 'all' | SearchCategory)}
                  className="h-10 w-full rounded-xl border border-[#E4EDE6] bg-white px-3 text-sm text-[#202B25] focus:border-[#16834A] focus:outline-none dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0]"
                >
                  <option value="all">All Categories</option>
                  {SEARCH_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Content Type Filter */}
              <div className="space-y-1">
                <label
                  htmlFor="global-filter-type"
                  className="block text-xs font-semibold text-[#68776D] dark:text-[#9CB0A4]"
                >
                  Content Type
                </label>
                <select
                  id="global-filter-type"
                  value={contentType}
                  onChange={(e) => setContentType(e.target.value as 'all' | ContentType)}
                  className="h-10 w-full rounded-xl border border-[#E4EDE6] bg-white px-3 text-sm text-[#202B25] focus:border-[#16834A] focus:outline-none dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0]"
                >
                  <option value="all">All Content</option>
                  {availableContentTypes.map((ct) => (
                    <option key={ct} value={ct}>
                      {ct}
                    </option>
                  ))}
                </select>
              </div>

              {/* Language Filter (only languages with published content) */}
              <div className="space-y-1">
                <label
                  htmlFor="global-filter-language"
                  className="block text-xs font-semibold text-[#68776D] dark:text-[#9CB0A4]"
                >
                  Language
                </label>
                <select
                  id="global-filter-language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as 'all' | ContentLanguage)}
                  className="h-10 w-full rounded-xl border border-[#E4EDE6] bg-white px-3 text-sm text-[#202B25] focus:border-[#16834A] focus:outline-none dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0]"
                >
                  <option value="all">All Languages</option>
                  {availableLanguages.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Control */}
              <div className="space-y-1">
                <label
                  htmlFor="global-filter-sort"
                  className="block text-xs font-semibold text-[#68776D] dark:text-[#9CB0A4]"
                >
                  Sort By
                </label>
                <select
                  id="global-filter-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-10 w-full rounded-xl border border-[#E4EDE6] bg-white px-3 text-sm text-[#202B25] focus:border-[#16834A] focus:outline-none dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0]"
                >
                  <option value="relevant">Most Relevant</option>
                  <option value="latest">Latest</option>
                  <option value="oldest">Oldest</option>
                  <option value="alphabetical">Alphabetical (A–Z)</option>
                </select>
              </div>
            </div>

            {/* Mobile Apply / Clear Actions */}
            <div className="mt-3 flex items-center justify-end gap-2 md:hidden">
              <button
                type="button"
                onClick={clearAll}
                className="min-h-[38px] rounded-xl border border-[#E4EDE6] bg-white px-4 py-1.5 text-xs font-semibold text-[#202B25] dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0] cursor-pointer"
              >
                Clear Filters
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="min-h-[38px] rounded-xl bg-[#16834A] px-4 py-1.5 text-xs font-semibold text-white dark:bg-[#1D9A58] cursor-pointer"
              >
                Apply Filters ({results.length})
              </button>
            </div>
          </div>

          {/* Search & Filter Results (shown when user searches or activates any filter/preferred country) */}
          {hasActiveFilter && (
            <div className="mt-6 border-t border-[#E4EDE6] pt-6 dark:border-[#22352A]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">
                  Found{' '}
                  <span className="font-numeric text-[#16834A] dark:text-[#36B879]">
                    {results.length}
                  </span>{' '}
                  matching {results.length === 1 ? 'resource' : 'resources'}
                </p>
                {preferredCountry !== 'all' && (
                  <Link
                    to={`/country/${preferredCountry}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#16834A] hover:underline dark:text-[#36B879]"
                  >
                    <span>
                      Visit {COUNTRIES.find((c) => c.id === preferredCountry)?.name} Page
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>

              {results.length === 0 ? (
                <div className="mt-4 rounded-2xl border border-dashed border-[#CBE3D2] bg-[#F3FAF5]/50 p-8 text-center dark:border-[#22352A] dark:bg-[#0D1510]">
                  <p className="text-sm font-bold text-[#202B25] dark:text-[#ECF5F0]">
                    No published fitness resources match those exact filters
                  </p>
                  <p className="mt-1 text-xs text-[#68776D] dark:text-[#9CB0A4]">
                    Try switching to All Countries, clearing the language filter, or broadening your
                    search term.
                  </p>
                  <button
                    type="button"
                    onClick={clearAll}
                    className="mt-4 inline-flex min-h-[38px] items-center rounded-xl bg-[#16834A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#126B3C] cursor-pointer"
                  >
                    Reset Search &amp; Filters
                  </button>
                </div>
              ) : (
                <>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {visibleResults.map((item) => (
                      <ContentResourceCard key={item.id} item={item} />
                    ))}
                  </div>
                  {results.length > 6 && (
                    <div className="mt-5 text-center">
                      <button
                        type="button"
                        onClick={() => setResultsExpanded((prev) => !prev)}
                        className="inline-flex min-h-[40px] items-center rounded-xl border border-[#CBE3D2] bg-[#F3FAF5] px-5 py-2 text-xs font-semibold text-[#16834A] hover:border-[#16834A] dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#36B879] cursor-pointer"
                      >
                        {resultsExpanded
                          ? 'Show fewer results'
                          : `Show all ${results.length} matching results`}
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
