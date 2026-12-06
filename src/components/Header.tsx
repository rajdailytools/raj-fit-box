import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { SearchModal } from './SearchModal';
import type { ThemeMode } from '../hooks/useTheme';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/tools', label: 'All Tools', end: false },
  { to: '/categories', label: 'Categories', end: false },
  { to: '/about', label: 'About', end: true },
  { to: '/contact', label: 'Contact', end: true },
];

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E4EDE6] bg-white/95 backdrop-blur-md dark:border-[#22352A] dark:bg-[#0B120E]/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Logo */}
          <Link to="/" aria-label="RajFitBox Home" className="focus-visible:rounded-lg">
            <Logo />
          </Link>

          {/* Zone 2: Primary Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#16834A] dark:text-[#36B879] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-[#16834A] dark:after:bg-[#36B879]'
                      : 'text-[#68776D] hover:text-[#202B25] dark:text-[#9CB0A4] dark:hover:text-[#ECF5F0]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Search, Theme Toggle & Mobile Menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search fitness tools"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#E4EDE6] bg-[#F3FAF5] px-3 sm:px-3.5 text-sm font-medium text-[#202B25] hover:border-[#36B879] hover:text-[#16834A] dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0] dark:hover:border-[#36B879] dark:hover:text-[#36B879] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="h-4 w-4 text-[#16834A] dark:text-[#36B879]" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4EDE6] bg-white text-[#202B25] hover:border-[#36B879] dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0] md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#E4EDE6] bg-white px-4 py-4 dark:border-[#22352A] dark:bg-[#0B120E] md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#F3FAF5] text-[#16834A] dark:bg-[#19261E] dark:text-[#36B879]'
                        : 'text-[#202B25] hover:bg-[#F3FAF5] dark:text-[#ECF5F0] dark:hover:bg-[#121C16]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
