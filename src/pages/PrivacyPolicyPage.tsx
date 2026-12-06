import { useMemo } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useSEO } from '../hooks/useSEO';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function PrivacyPolicyPage() {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
    []
  );

  useSEO({
    title: 'Privacy Policy | RajFitBox',
    description:
      'Read how RajFitBox handles local browser calculations, theme preferences, optional analytics, cookies, and third-party services.',
    path: '/privacy-policy',
    breadcrumbs,
  });

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />

      <header className="border-b border-[#E4EDE6] pb-6 dark:border-[#22352A]">
        <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">Legal Information</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-[#68776D] dark:text-[#9CB0A4]">
          Applies to {SITE_CONFIG.name} ({SITE_CONFIG.domain}) · Part of the {SITE_CONFIG.network}
        </p>
      </header>

      <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#202B25] dark:text-[#ECF5F0]">
            1. Local Browser-Side Data Processing
          </h2>
          <p>
            All 15 calculators and utilities on RajFitBox—including body measurements, calorie
            inputs, body fat circumferences, running splits, and workout timer settings—execute
            directly in your web browser. RajFitBox does not require account creation and does not
            transmit or store your personal fitness measurements on an external database.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#202B25] dark:text-[#ECF5F0]">
            2. Local Preferences &amp; Cookies
          </h2>
          <p>
            RajFitBox uses browser <code className="font-numeric text-xs">localStorage</code> solely
            to remember your selected display theme (light or dark mode). If cookies or analytics
            tools are enabled in the future on the production domain, they may collect aggregated,
            non-personally-identifying technical metrics such as page views, device viewport size,
            and referral sources to improve site usability and performance.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#202B25] dark:text-[#ECF5F0]">
            3. Advertising &amp; Third-Party Services
          </h2>
          <p>
            If advertising partners (such as Google AdSense or similar networks) are enabled on
            RajFitBox in the future, those third-party providers may use cookies or standard web
            technologies subject to their respective privacy policies and applicable regional consent
            controls. RajFitBox also loads web typography from Google Fonts to render clear,
            accessible text and numerals.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#202B25] dark:text-[#ECF5F0]">
            4. Your Choices &amp; Control
          </h2>
          <p>
            You can clear site storage or disable cookies at any time through your browser settings.
            Disabling optional storage will not prevent any RajFitBox fitness calculator from
            operating accurately.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#202B25] dark:text-[#ECF5F0]">
            5. Policy Updates
          </h2>
          <p>
            We may update this Privacy Policy periodically to reflect new tools, regulatory
            guidance, or technical changes on {SITE_CONFIG.domain}. Any revisions take effect once
            published on this page.
          </p>
        </section>
      </div>
    </article>
  );
}
