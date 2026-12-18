import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calculator, ClipboardList, Compass } from 'lucide-react';
import type { ContentItem } from '../data/contentItems';

interface ContentResourceCardProps {
  item: ContentItem;
}

function getTypeIcon(type: ContentItem['contentType']) {
  switch (type) {
    case 'Calculators':
      return <Calculator className="h-4 w-4" aria-hidden="true" />;
    case 'Workout Plans':
      return <ClipboardList className="h-4 w-4" aria-hidden="true" />;
    case 'Guides':
      return <Compass className="h-4 w-4" aria-hidden="true" />;
    default:
      return <BookOpen className="h-4 w-4" aria-hidden="true" />;
  }
}

export function ContentResourceCard({ item }: ContentResourceCardProps) {
  return (
    <Link
      to={item.route}
      className="group flex flex-col justify-between rounded-2xl border border-[#E4EDE6] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#36B879] dark:border-[#22352A] dark:bg-[#121C16] dark:hover:border-[#36B879]"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3FAF5] text-[#16834A] transition-colors duration-200 group-hover:bg-[#16834A] group-hover:text-white dark:bg-[#19261E] dark:text-[#36B879] dark:group-hover:bg-[#16834A] dark:group-hover:text-white">
            {getTypeIcon(item.contentType)}
          </span>
          <span className="font-numeric text-xs font-medium text-[#68776D] dark:text-[#9CB0A4] pt-1">
            {item.publishedDate}
          </span>
        </div>

        <p className="mt-4 text-xs font-medium text-[#16834A] dark:text-[#36B879]">
          {item.contentType} · {item.countryLabel}
        </p>

        <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[#202B25] group-hover:text-[#16834A] dark:text-[#ECF5F0] dark:group-hover:text-[#36B879] transition-colors">
          {item.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
          {item.description}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#E4EDE6]/80 pt-4 text-xs dark:border-[#22352A]">
        <span className="font-medium text-[#68776D] dark:text-[#9CB0A4]">
          {item.primaryCategory} · {item.language}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#16834A] dark:text-[#36B879] whitespace-nowrap">
          <span>{item.contentType === 'Calculators' ? 'Open Tool' : 'Read More'}</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
