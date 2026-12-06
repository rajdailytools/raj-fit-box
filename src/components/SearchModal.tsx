import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { TOOLS } from '../data/tools';
import { getCategoryById } from '../data/categories';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOOLS;
    return TOOLS.filter((tool) => {
      const cat = getCategoryById(tool.categoryId);
      return (
        tool.title.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        cat.name.toLowerCase().includes(q) ||
        tool.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [query]);

  if (!open) return null;

  const handleSelect = (route: string) => {
    onClose();
    navigate(route);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B120E]/50 p-4 pt-16 sm:pt-24 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Search fitness tools"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E4EDE6] bg-white shadow-2xl dark:border-[#22352A] dark:bg-[#121C16]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E4EDE6] px-4 py-3.5 dark:border-[#22352A]">
          <Search className="h-5 w-5 text-[#16834A] dark:text-[#36B879] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search calculators by name, category, or keyword (e.g., BMI, protein, pace)..."
            className="w-full bg-transparent text-[15px] text-[#202B25] placeholder-[#68776D] focus:outline-none dark:text-[#ECF5F0] dark:placeholder-[#8CA396]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#68776D] hover:bg-[#F3FAF5] hover:text-[#202B25] dark:text-[#9CB0A4] dark:hover:bg-[#19261E] dark:hover:text-[#ECF5F0] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">
                No matching fitness tools found
              </p>
              <p className="mt-1 text-sm text-[#68776D] dark:text-[#9CB0A4]">
                Try searching for BMI, BMR, calories, protein, pace, body fat, or timer.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#E4EDE6]/70 dark:divide-[#22352A]/70">
              {results.map((tool) => {
                const category = getCategoryById(tool.categoryId);
                return (
                  <li key={tool.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(tool.route)}
                      className="group flex w-full items-center justify-between gap-4 rounded-xl px-3.5 py-3 text-left hover:bg-[#F3FAF5] dark:hover:bg-[#19261E] transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3FAF5] text-[#16834A] group-hover:bg-[#16834A] group-hover:text-white dark:bg-[#19261E] dark:text-[#36B879] dark:group-hover:bg-[#16834A] dark:group-hover:text-white transition-colors">
                          <ToolIcon icon={tool.icon} className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">
                            {tool.title}
                          </p>
                          <p className="truncate text-xs text-[#68776D] dark:text-[#9CB0A4]">
                            {category.name} · {tool.description}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#68776D] group-hover:translate-x-0.5 group-hover:text-[#16834A] dark:text-[#9CB0A4] dark:group-hover:text-[#36B879] transition-all" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
