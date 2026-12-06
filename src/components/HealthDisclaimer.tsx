import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface HealthDisclaimerProps {
  specificNote?: string;
}

export function HealthDisclaimer({ specificNote }: HealthDisclaimerProps) {
  return (
    <aside
      aria-label="Health and educational disclaimer"
      className="rounded-2xl border border-[#E4EDE6] bg-[#F3FAF5]/70 p-5 sm:p-6 dark:border-[#22352A] dark:bg-[#121C16]"
    >
      <div className="flex items-start gap-3.5">
        <Info
          className="mt-0.5 h-5 w-5 shrink-0 text-[#16834A] dark:text-[#36B879]"
          aria-hidden="true"
        />
        <div className="space-y-2 text-sm leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
          <p className="font-semibold text-[#202B25] dark:text-[#ECF5F0]">
            Educational & Health Disclaimer
          </p>
          {specificNote && <p>{specificNote}</p>}
          <p>
            {SITE_CONFIG.healthDisclaimer}{' '}
            <Link
              to="/disclaimer"
              className="font-medium text-[#16834A] underline underline-offset-2 hover:text-[#126B3C] dark:text-[#36B879]"
            >
              Read full disclaimer
            </Link>
            .
          </p>
        </div>
      </div>
    </aside>
  );
}
