import { COUNTRIES } from '../data/countries';
import {
  getPublishedContent,
  type ContentItem,
  type ContentLanguage,
  type ContentType,
  type SearchCategory,
} from '../data/contentItems';
import type { CountrySelection } from '../hooks/useCountryPreference';

export type SortOption = 'relevant' | 'latest' | 'oldest' | 'alphabetical';

export interface ContentFilterState {
  query: string;
  country: CountrySelection;
  category: 'all' | SearchCategory;
  contentType: 'all' | ContentType;
  language: 'all' | ContentLanguage;
  sortBy: SortOption;
}

function scoreMatch(item: ContentItem, q: string): number {
  if (!q) return 0;
  let score = 0;
  const titleLower = item.title.toLowerCase();
  const descLower = item.description.toLowerCase();
  const catsLower = item.categories.join(' ').toLowerCase();
  const kwsLower = item.keywords.join(' ').toLowerCase();

  if (titleLower === q) score += 120;
  else if (titleLower.startsWith(`${q} `) || titleLower.startsWith(q)) score += 85;
  else if (titleLower.includes(q)) score += 45;

  if (kwsLower.includes(q)) score += 25;
  if (catsLower.includes(q)) score += 20;
  if (descLower.includes(q)) score += 15;
  if (item.countryLabel.toLowerCase().includes(q)) score += 12;

  if (item.sections) {
    const bodyText = item.sections
      .map((s) => `${s.heading} ${s.paragraphs.join(' ')} ${(s.bullets ?? []).join(' ')}`)
      .join(' ')
      .toLowerCase();
    if (bodyText.includes(q)) score += 10;
  }

  return score;
}

export function filterAndSortContent(state: ContentFilterState): ContentItem[] {
  const published = getPublishedContent();
  const q = state.query.trim().toLowerCase();

  const countryNamesById = new Map<string, string>(
    COUNTRIES.map((c) => [c.id, `${c.name.toLowerCase()} ${c.shortName.toLowerCase()}`])
  );

  const filtered = published.filter((item) => {
    if (state.country !== 'all' && !item.countries.includes(state.country)) {
      return false;
    }
    if (state.category !== 'all' && !item.categories.includes(state.category)) {
      return false;
    }
    if (state.contentType !== 'all' && item.contentType !== state.contentType) {
      return false;
    }
    if (state.language !== 'all' && item.language !== state.language) {
      return false;
    }
    if (!q) return true;

    const countryText = item.countries
      .map((cid) => countryNamesById.get(cid) ?? '')
      .join(' ');
    const sectionText = item.sections
      ? item.sections
          .map((s) => `${s.heading} ${s.paragraphs.join(' ')} ${(s.bullets ?? []).join(' ')}`)
          .join(' ')
          .toLowerCase()
      : '';

    return (
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.categories.some((c) => c.toLowerCase().includes(q)) ||
      item.keywords.some((kw) => kw.toLowerCase().includes(q)) ||
      item.countryLabel.toLowerCase().includes(q) ||
      countryText.includes(q) ||
      sectionText.includes(q)
    );
  });

  return [...filtered].sort((a, b) => {
    if (state.sortBy === 'alphabetical') {
      return a.title.localeCompare(b.title);
    }
    if (state.sortBy === 'latest') {
      return b.publishedDate.localeCompare(a.publishedDate) || a.title.localeCompare(b.title);
    }
    if (state.sortBy === 'oldest') {
      return a.publishedDate.localeCompare(b.publishedDate) || a.title.localeCompare(b.title);
    }
    // 'relevant'
    if (q) {
      const diff = scoreMatch(b, q) - scoreMatch(a, q);
      if (diff !== 0) return diff;
    }
    // Prefer editorial resources matched specifically to a chosen country when country filter is active
    if (state.country !== 'all') {
      const aSpec = a.countries.length < 10 ? 1 : 0;
      const bSpec = b.countries.length < 10 ? 1 : 0;
      if (bSpec !== aSpec) return bSpec - aSpec;
    }
    return b.publishedDate.localeCompare(a.publishedDate);
  });
}

export function getSearchSuggestions(query: string, country: CountrySelection): ContentItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const matches = filterAndSortContent({
    query: q,
    country,
    category: 'all',
    contentType: 'all',
    language: 'all',
    sortBy: 'relevant',
  });
  return matches.slice(0, 6);
}
