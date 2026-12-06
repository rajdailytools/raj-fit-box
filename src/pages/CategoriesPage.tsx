import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CATEGORIES, type CategoryId } from '../data/categories';
import { TOOLS } from '../data/tools';
import { useSEO } from '../hooks/useSEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryIcon } from '../components/ToolIcon';
import { ToolCard } from '../components/ToolCard';

export function CategoriesPage() {
  const { categoryId } = useParams<{ categoryId?: string }>();

  const activeCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === categoryId) ?? null,
    [categoryId]
  );

  const seoBreadcrumbs = useMemo(() => {
    const base = [
      { name: 'Home', path: '/' },
      { name: 'Categories', path: '/categories' },
    ];
    if (activeCategory) {
      base.push({ name: activeCategory.name, path: `/categories/${activeCategory.id}` });
    }
    return base;
  }, [activeCategory]);

  useSEO({
    title: activeCategory
      ? `${activeCategory.name} Calculators | RajFitBox`
      : 'Fitness Tool Categories | RajFitBox',
    description: activeCategory
      ? activeCategory.description
      : 'Browse RajFitBox fitness calculators organized across Body Measurements, Calories & Nutrition, Weight Management, Workout & Strength, and Running & Cardio.',
    path: activeCategory ? `/categories/${activeCategory.id}` : '/categories',
    breadcrumbs: seoBreadcrumbs,
  });

  const visibleCategories = activeCategory ? [activeCategory] : CATEGORIES;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs
        items={
          activeCategory
            ? [
                { label: 'Home', to: '/' },
                { label: 'Categories', to: '/categories' },
                { label: activeCategory.name },
              ]
            : [{ label: 'Home', to: '/' }, { label: 'Categories' }]
        }
      />

      <header className="max-w-3xl">
        <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
          Organized by Training Goal
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
          {activeCategory ? activeCategory.name : 'Fitness Tool Categories'}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
          {activeCategory
            ? activeCategory.description
            : 'Explore all five RajFitBox categories to quickly locate the measurement, nutrition, strength, or running tool you need.'}
        </p>
      </header>

      {/* Quick Category Switcher */}
      <nav aria-label="Category links" className="mt-7 flex flex-wrap gap-2">
        <Link
          to="/categories"
          className={`inline-flex min-h-[42px] items-center rounded-xl border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
            !activeCategory
              ? 'border-[#16834A] bg-[#16834A] text-white dark:border-[#1D9A58] dark:bg-[#1D9A58]'
              : 'border-[#E4EDE6] bg-white text-[#202B25] hover:border-[#36B879] dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0]'
          }`}
        >
          All 5 Categories
        </Link>
        {CATEGORIES.map((cat) => {
          const isCurrent = activeCategory?.id === cat.id;
          return (
            <Link
              key={cat.id}
              to={`/categories/${cat.id}`}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                isCurrent
                  ? 'border-[#16834A] bg-[#16834A] text-white dark:border-[#1D9A58] dark:bg-[#1D9A58]'
                  : 'border-[#E4EDE6] bg-white text-[#202B25] hover:border-[#36B879] dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0]'
              }`}
            >
              <CategoryIcon icon={cat.icon} className="h-4 w-4" />
              <span>{cat.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Category Sections */}
      <div className="mt-12 space-y-14">
        {visibleCategories.map((cat) => {
          const catTools = TOOLS.filter((t) => t.categoryId === (cat.id as CategoryId));
          return (
            <section key={cat.id} aria-labelledby={`cat-heading-${cat.id}`}>
              <div className="flex flex-col justify-between gap-2 border-b border-[#E4EDE6] pb-4 sm:flex-row sm:items-end dark:border-[#22352A]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3FAF5] text-[#16834A] dark:bg-[#19261E] dark:text-[#36B879]">
                    <CategoryIcon icon={cat.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h2
                      id={`cat-heading-${cat.id}`}
                      className="text-xl sm:text-2xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]"
                    >
                      {cat.name}
                    </h2>
                    <p className="text-sm text-[#68776D] dark:text-[#9CB0A4]">{cat.description}</p>
                  </div>
                </div>
                <span className="font-numeric text-xs font-semibold text-[#68776D] dark:text-[#9CB0A4] shrink-0">
                  {catTools.length} {catTools.length === 1 ? 'tool' : 'tools'}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {catTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
