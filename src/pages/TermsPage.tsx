import { useMemo } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useSEO } from '../hooks/useSEO';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function TermsPage() {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Terms & Conditions', path: '/terms-and-conditions' },
    ],
    []
  );

  useSEO({
    title: 'Terms and Conditions | RajFitBox',
    description:
      'Review the terms of use, user responsibilities, calculator limitations, and intellectual property terms for RajFitBox.',
    path: '/terms-and-conditions',
    breadcrumbs,
  });

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]} />

      <header className="border-b border-[#E4EDE6] pb-6 dark:border-[#22352A]">
        <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">Legal Information</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
          Terms and Conditions
        </h1>
        <p className="mt-2 text-sm text-[#68776D] dark:text-[#9CB0A4]">
          Governing access to {SITE_CONFIG.name} ({SITE_CONFIG.domain})
        </p>
      </header>

      <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#202B25] dark:text-[#ECF5F0]">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using RajFitBox, you agree to these Terms and Conditions. If you do not
            agree with any portion of these terms, please discontinue using the platform.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#202B25] dark:text-[#ECF5F0]">
            2. Informational Purpose &amp; Calculator Limitations
          </h2>
          <p>
            RajFitBox provides general fitness, nutrition, strength, and running estimators based on
            publicly documented mathematical equations. All results are approximations intended for
            educational and general planning purposes only. They are not guaranteed to match
            clinical laboratory measurements, medical assessments, or individualized athletic coaching.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#202B25] dark:text-[#ECF5F0]">
            3. User Responsibilities
          </h2>
          <p>
            You are responsible for entering accurate measurements, verifying results before making
            training or nutrition changes, exercising safely within your physical capabilities, and
            consulting qualified healthcare professionals before starting a new diet or vigorous
            exercise program.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#202B25] dark:text-[#ECF5F0]">
            4. Intellectual Property
          </h2>
          <p>
            The RajFitBox brand identity, logo artwork, original illustrations, layout design, and
            written content belong to {SITE_CONFIG.network}. You may freely use the calculators for
            personal or educational reference and copy your own calculated outputs, but you may not
            republish or mirror the website&apos;s design or original assets without permission.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#202B25] dark:text-[#ECF5F0]">
            5. Availability &amp; Limitation of Liability
          </h2>
          <p>
            RajFitBox is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis
            without warranties of any kind. Neither RajFitBox nor its founder shall be liable for
            any direct or indirect injury, loss, or damages resulting from reliance on calculator
            outputs or temporary service interruptions.
          </p>
        </section>
      </div>
    </article>
  );
}
