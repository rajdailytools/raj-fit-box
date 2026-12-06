import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  resultCount?: number;
  totalCount?: number;
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search by tool name, category, or keyword (e.g., BMI, calories, pace, 1RM)...',
  resultCount,
  totalCount,
}: SearchBarProps) {
  return (
    <div className="w-full">
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-4 h-5 w-5 text-[#16834A] dark:text-[#36B879]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Search fitness tools"
          className="h-13 w-full rounded-2xl border border-[#E4EDE6] bg-white pl-12 pr-12 text-[15px] text-[#202B25] placeholder-[#68776D] transition-colors focus:border-[#16834A] focus:outline-none dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0] dark:placeholder-[#8CA396] dark:focus:border-[#36B879]"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search query"
            className="absolute right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#68776D] hover:bg-[#F3FAF5] hover:text-[#202B25] dark:text-[#9CB0A4] dark:hover:bg-[#19261E] dark:hover:text-[#ECF5F0] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      {typeof resultCount === 'number' && typeof totalCount === 'number' && (
        <p className="mt-2.5 text-xs text-[#68776D] dark:text-[#9CB0A4]">
          Showing <span className="font-numeric font-semibold text-[#202B25] dark:text-[#ECF5F0]">{resultCount}</span>{' '}
          of <span className="font-numeric">{totalCount}</span> fitness tools
          {value.trim() ? ` matching “${value.trim()}”` : ''}
        </p>
      )}
    </div>
  );
}
