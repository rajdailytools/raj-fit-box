import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { SITE_CONFIG } from '../data/siteConfig';
import { CATEGORIES } from '../data/categories';

const POPULAR_LINKS = [
  { to: '/tools/bmi-calculator', label: 'BMI Calculator' },
  { to: '/tools/bmr-calculator', label: 'BMR Calculator' },
  { to: '/tools/tdee-calculator', label: 'TDEE Calculator' },
  { to: '/tools/calorie-calculator', label: 'Calorie Calculator' },
  { to: '/tools/protein-calculator', label: 'Protein Calculator' },
  { to: '/tools/one-rep-max-calculator', label: 'One Rep Max (1RM)' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E4EDE6] bg-[#F3FAF5]/70 dark:border-[#22352A] dark:bg-[#0E1712]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="RajFitBox Home">
              <Logo />
            </Link>
            <p className="text-sm leading-relaxed text-[#68776D] dark:text-[#9CB0A4] max-w-sm">
              {SITE_CONFIG.tagline} Free, fast, privacy-first online fitness calculators for body measurements,
              nutrition planning, strength training, and running metrics.
            </p>
            <p className="text-xs leading-relaxed text-[#68776D] dark:text-[#8CA396]">
              All tools run directly in your browser for educational and general fitness planning purposes. Not a
              substitute for professional medical advice.
            </p>
          </div>

          {/* Popular Tools */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">Popular Calculators</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {POPULAR_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#68776D] hover:text-[#16834A] dark:text-[#9CB0A4] dark:hover:text-[#36B879] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">Categories</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/categories/${cat.id}`}
                    className="text-[#68776D] hover:text-[#16834A] dark:text-[#9CB0A4] dark:hover:text-[#36B879] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/tools"
                  className="font-medium text-[#16834A] hover:underline dark:text-[#36B879]"
                >
                  Browse all 15 tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform & Legal */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">Platform</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/about"
                  className="text-[#68776D] hover:text-[#16834A] dark:text-[#9CB0A4] dark:hover:text-[#36B879] transition-colors"
                >
                  About RajFitBox
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#68776D] hover:text-[#16834A] dark:text-[#9CB0A4] dark:hover:text-[#36B879] transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-[#68776D] hover:text-[#16834A] dark:text-[#9CB0A4] dark:hover:text-[#36B879] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="text-[#68776D] hover:text-[#16834A] dark:text-[#9CB0A4] dark:hover:text-[#36B879] transition-colors"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="text-[#68776D] hover:text-[#16834A] dark:text-[#9CB0A4] dark:hover:text-[#36B879] transition-colors"
                >
                  Health Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#E4EDE6] pt-7 text-xs text-[#68776D] dark:border-[#22352A] dark:text-[#9CB0A4] sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="font-medium text-[#202B25] dark:text-[#ECF5F0]">
              {SITE_CONFIG.founderCredit}
            </p>
            <p>Part of the {SITE_CONFIG.network}.</p>
          </div>
          <p>
            © {year} {SITE_CONFIG.name} · rajfitbox.online
          </p>
        </div>
      </div>
    </footer>
  );
}
