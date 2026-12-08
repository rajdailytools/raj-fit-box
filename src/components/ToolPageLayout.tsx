import { useMemo, type ReactNode } from 'react';
import type { ToolMeta } from '../data/tools';
import { getRelatedTools } from '../data/tools';
import { getCategoryById } from '../data/categories';
import { useSEO } from '../hooks/useSEO';
import { Breadcrumbs } from './Breadcrumbs';
import { ToolIcon } from './ToolIcon';
import { FAQ } from './FAQ';
import { RelatedTools } from './RelatedTools';
import { HealthDisclaimer } from './HealthDisclaimer';
import { AdsterraBanner300x250, AdsterraMobileBanner320x50 } from './AdsterraAd';

interface ToolPageLayoutProps {
  tool: ToolMeta;
  children: ReactNode;
}

export function ToolPageLayout({ tool, children }: ToolPageLayoutProps) {
  const category = getCategoryById(tool.categoryId);
  const relatedTools = useMemo(() => getRelatedTools(tool.relatedSlugs), [tool.relatedSlugs]);

  const seoBreadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'All Tools', path: '/tools' },
      { name: category.name, path: `/categories/${category.id}` },
      { name: tool.title, path: tool.route },
    ],
    [category.id, category.name, tool.route, tool.title]
  );

  const softwareApp = useMemo(
    () => ({
      name: `RajFitBox ${tool.title}`,
      description: tool.seoDescription,
      category: category.name,
    }),
    [category.name, tool.seoDescription, tool.title]
  );

  useSEO({
    title: tool.seoTitle,
    description: tool.seoDescription,
    path: tool.route,
    breadcrumbs: seoBreadcrumbs,
    softwareApp,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* 1. Breadcrumb Navigation */}
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'All Tools', to: '/tools' },
          { label: category.name, to: `/categories/${category.id}` },
          { label: tool.title },
        ]}
      />

      {/* 2 & 3. Tool Title & Short Introduction */}
      <header className="max-w-3xl">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3FAF5] text-[#16834A] dark:bg-[#19261E] dark:text-[#36B879]">
            <ToolIcon icon={tool.icon} className="h-5 w-5" />
          </span>
          <span className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
            {category.name} · Free · Browser-Based
          </span>
        </div>

        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
          {tool.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
          {tool.intro}
        </p>
      </header>

      {/* 4–10. Interactive Calculator Card & Result Panel */}
      <section aria-label={`${tool.title} interactive interface`} className="mt-8">
        <div className="rounded-3xl border border-[#E4EDE6] bg-white p-5 sm:p-8 dark:border-[#22352A] dark:bg-[#101914]">
          {children}
        </div>
      </section>

      {/* Adsterra 300x250 Banner — Below interactive tool, before detailed guide */}
      <div className="mt-10">
        <AdsterraBanner300x250 />
      </div>

      {/* 11, 12, 13. Formula Explanation, Example Calculation & How to Use */}
      <section className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-8">
          <div className="rounded-2xl border border-[#E4EDE6] bg-white p-6 sm:p-7 dark:border-[#22352A] dark:bg-[#121C16]">
            <h2 className="text-xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
              Formula Explanation: {tool.formulaTitle}
            </h2>
            <div className="mt-4 overflow-x-auto rounded-xl bg-[#F3FAF5] px-4 py-3.5 dark:bg-[#0D1510]">
              <code className="font-numeric text-sm font-semibold text-[#16834A] dark:text-[#36B879]">
                {tool.formulaExpression}
              </code>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
              {tool.formulaExplanation}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E4EDE6] bg-white p-6 sm:p-7 dark:border-[#22352A] dark:bg-[#121C16]">
            <h2 className="text-xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
              Example Calculation
            </h2>
            <p className="mt-2 text-sm font-semibold text-[#16834A] dark:text-[#36B879]">
              {tool.exampleTitle}
            </p>
            <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
              {tool.exampleSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="font-numeric mt-0.5 text-xs font-bold text-[#16834A] dark:text-[#36B879]">
                    0{i + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full rounded-2xl border border-[#E4EDE6] bg-white p-6 sm:p-7 dark:border-[#22352A] dark:bg-[#121C16]">
            <h2 className="text-xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
              How to Use This Tool
            </h2>
            <ol className="mt-5 space-y-4">
              {tool.howToUse.map((step, idx) => (
                <li key={step} className="flex items-start gap-3.5">
                  <span className="font-numeric inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F3FAF5] text-xs font-bold text-[#16834A] dark:bg-[#19261E] dark:text-[#36B879]">
                    {idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-[#68776D] dark:text-[#9CB0A4] pt-0.5">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 16. Appropriate Health Disclaimer */}
      <div className="mt-10">
        <HealthDisclaimer specificNote={tool.disclaimerNote} />
      </div>

      {/* 15. FAQs */}
      <div className="mt-14">
        <FAQ items={tool.faqs} heading={`${tool.shortTitle} FAQs`} />
      </div>

      {/* Adsterra 320x50 Mobile Banner — Mobile viewports only, separated from controls */}
      <div className="mt-10 md:hidden">
        <AdsterraMobileBanner320x50 />
      </div>

      {/* 14. Related Tools */}
      <div className="mt-14">
        <RelatedTools tools={relatedTools} />
      </div>
    </div>
  );
}
