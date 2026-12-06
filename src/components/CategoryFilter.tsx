import { LayoutGrid } from 'lucide-react';
import { CATEGORIES, type CategoryId } from '../data/categories';
import { CategoryIcon } from './ToolIcon';

export type CategoryFilterValue = 'all' | CategoryId;

interface CategoryFilterProps {
  selected: CategoryFilterValue;
  onSelect: (value: CategoryFilterValue) => void;
  counts?: Record<string, number>;
}

export function CategoryFilter({ selected, onSelect, counts }: CategoryFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter tools by category"
      className="flex flex-wrap items-center gap-2"
    >
      <button
        type="button"
        role="tab"
        aria-selected={selected === 'all'}
        onClick={() => onSelect('all')}
        className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
          selected === 'all'
            ? 'border-[#16834A] bg-[#16834A] text-white dark:border-[#1D9A58] dark:bg-[#1D9A58]'
            : 'border-[#E4EDE6] bg-white text-[#202B25] hover:border-[#36B879] hover:text-[#16834A] dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0] dark:hover:border-[#36B879] dark:hover:text-[#36B879]'
        }`}
      >
        <LayoutGrid className="h-4 w-4" aria-hidden="true" />
        <span>All Tools</span>
        {counts?.all !== undefined && (
          <span className="font-numeric text-xs opacity-80">{counts.all}</span>
        )}
      </button>

      {CATEGORIES.map((category) => {
        const isActive = selected === category.id;
        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(category.id)}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isActive
                ? 'border-[#16834A] bg-[#16834A] text-white dark:border-[#1D9A58] dark:bg-[#1D9A58]'
                : 'border-[#E4EDE6] bg-white text-[#202B25] hover:border-[#36B879] hover:text-[#16834A] dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0] dark:hover:border-[#36B879] dark:hover:text-[#36B879]'
            }`}
          >
            <CategoryIcon icon={category.icon} className="h-4 w-4" />
            <span>{category.name}</span>
            {counts?.[category.id] !== undefined && (
              <span className="font-numeric text-xs opacity-80">{counts[category.id]}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
