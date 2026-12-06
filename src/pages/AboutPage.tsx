import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Dumbbell } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useSEO } from '../hooks/useSEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HealthDisclaimer } from '../components/HealthDisclaimer';

export function AboutPage() {
  const [imgFailed, setImgFailed] = useState(false);

  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
    []
  );

  useSEO({
    title: 'About RajFitBox & Founder Raj Singh | RajToolBox Network',
    description:
      'Learn about RajFitBox, a free fitness tools platform within the RajToolBox Network founded by Raj Singh to make practical fitness calculators accessible to everyone.',
    path: '/about',
    breadcrumbs,
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />

      <header className="max-w-3xl">
        <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
          Part of the {SITE_CONFIG.network}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
          About RajFitBox
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
          RajFitBox is a fitness-focused online tools platform designed to make everyday fitness
          calculations and planning utilities simpler, clearer, and more accessible for everyone.
        </p>
      </header>

      {/* Studio Visual */}
      <div className="mt-8 overflow-hidden rounded-3xl border border-[#E4EDE6] bg-[#F3FAF5] p-3 dark:border-[#22352A] dark:bg-[#121C16]">
        {!imgFailed ? (
          <img
            src={SITE_CONFIG.assets.aboutIllustration}
            alt="Minimalist home fitness corner featuring an exercise mat, wooden dumbbell rack, jump rope, running shoes, and water bottle"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="aspect-[16/9] w-full rounded-2xl object-cover"
          />
        ) : (
          <div className="flex aspect-[16/9] w-full flex-col items-center justify-center rounded-2xl bg-[#E9F6EE] text-[#16834A] dark:bg-[#19261E] dark:text-[#36B879]">
            <Dumbbell className="h-14 w-14" aria-hidden="true" />
            <p className="mt-3 text-sm font-bold">RajFitBox — {SITE_CONFIG.tagline}</p>
          </div>
        )}
      </div>

      {/* Platform Purpose */}
      <section className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E4EDE6] bg-white p-7 dark:border-[#22352A] dark:bg-[#121C16]">
          <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">Mission</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
            Make practical fitness tools accessible to everyone.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
            Whether you are taking your first step into regular exercise, planning daily nutrition,
            measuring running splits, or estimating strength training loads, RajFitBox brings 15
            straightforward calculators together in one fast, distraction-free browser experience.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E4EDE6] bg-white p-7 dark:border-[#22352A] dark:bg-[#121C16]">
          <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">Vision</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
            Build a trusted destination for useful online fitness calculators and utilities.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
            We focus on documented equations, honest explanations of each formula&apos;s limitations,
            metric and imperial unit flexibility, and privacy-respecting client-side execution.
          </p>
        </div>
      </section>

      {/* About the Founder */}
      <section
        aria-labelledby="founder-heading"
        className="mt-10 rounded-3xl border border-[#CBE3D2] bg-[#F3FAF5] p-7 sm:p-10 dark:border-[#22352A] dark:bg-[#121C16]"
      >
        <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
          About the Founder
        </p>
        <h2
          id="founder-heading"
          className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]"
        >
          Raj Singh
        </h2>
        <div className="mt-4 max-w-3xl space-y-4 text-[15px] leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
          <p>
            <strong className="font-semibold text-[#202B25] dark:text-[#ECF5F0]">Raj Singh</strong>{' '}
            is the founder of RajFitBox and creator of the{' '}
            <strong className="font-semibold text-[#202B25] dark:text-[#ECF5F0]">
              RajToolBox Network
            </strong>
            .
          </p>
          <p>
            His vision is to create simple and accessible online tools that help people solve
            practical everyday and professional tasks without unnecessary complexity or paywalls.
          </p>
          <p>
            RajFitBox is a specialised fitness platform within the RajToolBox Network—sharing the
            same clean design philosophy and utility-first focus found across {SITE_CONFIG.sisterPlatforms.join(', ')}.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            to="/tools"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#16834A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#126B3C] dark:bg-[#1D9A58] transition-colors"
          >
            <span>Explore All 15 Tools</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-[#CBE3D2] bg-white px-5 py-2.5 text-sm font-semibold text-[#202B25] hover:border-[#16834A] dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] transition-colors"
          >
            Contact Page
          </Link>
        </div>
      </section>

      <div className="mt-10">
        <HealthDisclaimer />
      </div>
    </div>
  );
}
