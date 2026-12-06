import { useMemo } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useSEO } from '../hooks/useSEO';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function DisclaimerPage() {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Health Disclaimer', path: '/disclaimer' },
    ],
    []
  );

  useSEO({
    title: 'Health & Fitness Disclaimer | RajFitBox',
    description:
      'Important medical, nutrition, and fitness calculation disclaimer for all RajFitBox tools and educational guides.',
    path: '/disclaimer',
    breadcrumbs,
  });

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Disclaimer' }]} />

      <header className="border-b border-[#E4EDE6] pb-6 dark:border-[#22352A]">
        <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
          Important Health Notice
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
          Health &amp; Calculator Disclaimer
        </h1>
      </header>

      <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
        <div className="rounded-2xl border border-[#CBE3D2] bg-[#F3FAF5] p-6 text-[#202B25] dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0]">
          <p className="font-semibold">
            RajFitBox provides general informational fitness calculations and educational tools. It
            is not a medical service and does not diagnose, treat or prevent diseases. Users should
            seek qualified healthcare advice for personal medical concerns.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#202B25] dark:text-[#ECF5F0]">
            Not Medical or Clinical Advice
          </h2>
          <p>
            Nothing published on {SITE_CONFIG.name} ({SITE_CONFIG.domain})—including calculator
            outputs, screening categories, formula explanations, or FAQs—creates a doctor-patient or
            dietitian-client relationship. Always consult a licensed physician, registered
            dietitian, or certified healthcare specialist before acting on nutrition, hydration,
            weight-change, or exercise decisions, particularly if you are pregnant, underage,
            recovering from injury, or managing any chronic medical condition.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#202B25] dark:text-[#ECF5F0]">
            Inherent Limitations of Estimation Equations
          </h2>
          <p>
            Mathematical equations such as BMI, Mifflin-St Jeor BMR, U.S. Navy body fat, Epley 1RM,
            and MET calorie estimates are derived from population averages. Individual physiology—such
            as lean muscle mass, bone structure, genetics, hormonal status, medications, and training
            history—can cause real-world measurements to differ substantially from calculated values.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#202B25] dark:text-[#ECF5F0]">
            Exercise &amp; Strength Safety
          </h2>
          <p>
            Strength calculators such as the One Rep Max Estimator provide theoretical programming
            estimates and are never a recommendation to attempt maximal lifts. Use proper technique,
            gradual progression, safety equipment, and qualified supervision whenever performing
            physical training.
          </p>
        </section>
      </div>
    </article>
  );
}
