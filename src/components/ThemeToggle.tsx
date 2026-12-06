import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4EDE6] bg-white text-[#202B25] hover:border-[#36B879] hover:text-[#16834A] dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0] dark:hover:border-[#36B879] dark:hover:text-[#36B879] transition-colors duration-150 shrink-0 cursor-pointer"
    >
      {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
    </button>
  );
}
