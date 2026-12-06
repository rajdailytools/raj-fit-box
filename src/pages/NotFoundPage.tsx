import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export function NotFoundPage() {
  useSEO({
    title: 'Page Not Found | RajFitBox',
    description: 'The requested page could not be found on RajFitBox. Browse all 15 free fitness calculators.',
    path: '/404',
  });

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-numeric text-sm font-bold text-[#16834A] dark:text-[#36B879]">404</p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
        Page Not Found
      </h1>
      <p className="mt-3 text-base text-[#68776D] dark:text-[#9CB0A4]">
        The fitness calculator or page you requested isn&apos;t at this address. Head back to the
        homepage or explore all 15 tools.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#16834A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#126B3C] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/tools"
          className="inline-flex min-h-[44px] items-center rounded-xl border border-[#E4EDE6] bg-white px-5 py-2.5 text-sm font-semibold text-[#202B25] hover:border-[#16834A] dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0] transition-colors"
        >
          Browse All Tools
        </Link>
      </div>
    </div>
  );
}
