import { useMemo, useState } from 'react';
import { TOOLS } from '../data/tools';
import { CATEGORIES, getCategoryById } from '../data/categories';
import { useSEO } from '../hooks/useSEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SearchBar } from '../components/SearchBar';
import { CategoryFilter, type CategoryFilterValue } from '../components/CategoryFilter';
import { ToolCard } from '../components/ToolCard';
import { HealthDisclaimer } from '../components/HealthDisclaimer';

export function AllToolsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilterValue>('all');

  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'All Tools', path: '/tools' },
    ],
    []
  );

  useSEO({
    title: 'All 15 Free Fitness Tools & Calculators | RajFitBox',
    description:
      'Browse all 15 free online fitness calculators on RajFitBox: BMI, BMR, TDEE, Calorie, Protein, Macro, Body Fat, Water Intake, Pace, 1RM, Rest Timer, and more.',
    path: '/tools',
    breadcrumbs,
  });

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: TOOLS.length };
    CATEGORIES.forEach((c) => {
      map[c.id] = TOOLS.filter((t) => t.categoryId === c.id).length;
    });
    return map;
  }, []);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      if (category !== 'all' && tool.categoryId !== category) return false;
      if (!q) return true;
      const cat = getCategoryById(tool.categoryId);
      return (
        tool.title.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        cat.name.toLowerCase().includes(q) ||
        tool.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'All Tools' }]} />

      <header className="max-w-3xl">
        <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
          RajFitBox Directory · 15 Free Tools
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
          All Fitness Calculators &amp; Utilities
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
          Every calculator runs instantly in your browser with metric and imperial support, transparent formulas, and
          no registration required.
        </p>
      </header>

      <div className="mt-8 space-y-5">
        <div className="max-w-2xl">
          <SearchBar
            value={query}
            onChange={setQuery}
            resultCount={filteredTools.length}
            totalCount={TOOLS.length}
          />
        </div>
        <CategoryFilter selected={category} onSelect={setCategory} counts={counts} />
      </div>

      {filteredTools.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#E4EDE6] bg-[#F3FAF5]/50 p-10 text-center dark:border-[#22352A] dark:bg-[#121C16]">
          <p className="text-base font-bold text-[#202B25] dark:text-[#ECF5F0]">
            No matching calculators found
          </p>
          <p className="mt-1 text-sm text-[#68776D] dark:text-[#9CB0A4]">
            Try searching a broader term or clearing the active category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('all');
            }}
            className="mt-4 rounded-xl bg-[#16834A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#126B3C] cursor-pointer"
          >
            Show all 15 tools
          </button>
        </div>
      ) : (
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}

      <div className="mt-14">
        <HealthDisclaimer />
      </div>
    </div>
  );
}
