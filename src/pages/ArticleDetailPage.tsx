import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getEditorialBySlug, getPublishedContent } from '../data/contentItems';
import { COUNTRIES } from '../data/countries';
import { TOOLS } from '../data/tools';
import { useSEO } from '../hooks/useSEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolCard } from '../components/ToolCard';
import { ContentResourceCard } from '../components/ContentResourceCard';
import { FAQ } from '../components/FAQ';
import { HealthDisclaimer } from '../components/HealthDisclaimer';
import { NotFoundPage } from './NotFoundPage';

const LANG_ISO_MAP: Record<string, string> = {
  English: 'en',
  Hindi: 'hi',
  German: 'de',
  French: 'fr',
  Japanese: 'ja',
};

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getEditorialBySlug(slug) : undefined;

  const primaryCountryObj = useMemo(() => {
    if (!article || article.countries.length !== 1) return null;
    return COUNTRIES.find((c) => c.id === article.countries[0]) ?? null;
  }, [article]);

  const seoBreadcrumbs = useMemo(() => {
    if (!article) return [];
    const items = [{ name: 'Home', path: '/' }];
    if (primaryCountryObj) {
      items.push({ name: primaryCountryObj.name, path: primaryCountryObj.route });
    }
    items.push({ name: article.title, path: article.route });
    return items;
  }, [article, primaryCountryObj]);

  const articleSchema = useMemo(
    () =>
      article
        ? {
            headline: article.title,
            description: article.metaDescription,
            datePublished: article.publishedDate,
            inLanguage: LANG_ISO_MAP[article.language] ?? 'en',
            image: article.thumbnail,
          }
        : undefined,
    [article]
  );

  useSEO({
    title: article ? article.seoTitle : 'Article Not Found | RajFitBox',
    description: article
      ? article.metaDescription
      : 'The requested fitness article or guide was not found.',
    path: article ? article.route : '/404',
    ogType: 'article',
    breadcrumbs: seoBreadcrumbs,
    article: articleSchema,
  });

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedTools = (article.relatedToolSlugs ?? [])
    .map((s) => TOOLS.find((t) => t.slug === s))
    .filter((t): t is (typeof TOOLS)[number] => Boolean(t));

  const published = getPublishedContent();
  const relatedArticles = (article.relatedArticleSlugs ?? [])
    .map((s) => published.find((item) => item.slug === s && item.contentType !== 'Calculators'))
    .filter((item): item is (typeof published)[number] => Boolean(item));

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          ...(primaryCountryObj
            ? [{ label: primaryCountryObj.name, to: primaryCountryObj.route }]
            : [{ label: article.contentType, to: '/#explore-by-country' }]),
          { label: article.title },
        ]}
      />

      <header className="max-w-3xl">
        <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
          {article.contentType} · {article.countryLabel} · {article.primaryCategory} ·{' '}
          {article.language}
        </p>

        <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
          {article.title}
        </h1>

        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
          {article.description}
        </p>

        <p className="mt-4 font-numeric text-xs text-[#68776D] dark:text-[#9CB0A4]">
          Published {article.publishedDate}
          {article.readTime ? ` · ${article.readTime}` : ''}
        </p>
      </header>

      {/* Sections */}
      <div className="mt-10 space-y-8 rounded-3xl border border-[#E4EDE6] bg-white p-6 sm:p-9 dark:border-[#22352A] dark:bg-[#101914]">
        {(article.sections ?? []).map((sec) => (
          <section key={sec.heading} className="space-y-3.5">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
              {sec.heading}
            </h2>
            {sec.paragraphs.map((p) => (
              <p
                key={p}
                className="text-[15px] leading-relaxed text-[#68776D] dark:text-[#9CB0A4]"
              >
                {p}
              </p>
            ))}
            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="mt-3 space-y-2.5 pl-5 list-disc text-[15px] leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
                {sec.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {/* Relevant Country Hubs */}
        <div className="border-t border-[#E4EDE6] pt-6 dark:border-[#22352A]">
          <p className="text-xs font-semibold text-[#202B25] dark:text-[#ECF5F0]">
            Relevant Country Hubs
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {article.countries.map((cid) => {
              const c = COUNTRIES.find((countryItem) => countryItem.id === cid);
              if (!c) return null;
              return (
                <Link
                  key={c.id}
                  to={c.route}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4EDE6] bg-[#F3FAF5]/60 px-3 py-1.5 text-xs font-semibold text-[#202B25] hover:border-[#16834A] dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0]"
                >
                  <span aria-hidden="true">{c.flag}</span>
                  <span>{c.shortName}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section aria-label="Related calculators" className="mt-14">
          <h2 className="text-2xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
            Recommended Calculators for This Guide
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* FAQs */}
      {article.faqs && article.faqs.length > 0 && (
        <div className="mt-14">
          <FAQ items={article.faqs} heading="Frequently Asked Questions" />
        </div>
      )}

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section aria-label="Related articles and guides" className="mt-14">
          <h2 className="text-2xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
            Related Articles &amp; Guides
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {relatedArticles.map((item) => (
              <ContentResourceCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-10">
        <HealthDisclaimer />
      </div>
    </article>
  );
}
