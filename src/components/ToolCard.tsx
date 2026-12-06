import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ToolMeta } from '../data/tools';
import { getCategoryById } from '../data/categories';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolMeta;
}

export function ToolCard({ tool }: ToolCardProps) {
  const category = getCategoryById(tool.categoryId);

  return (
    <Link
      to={tool.route}
      className="group flex flex-col justify-between rounded-2xl border border-[#E4EDE6] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#36B879] dark:border-[#22352A] dark:bg-[#121C16] dark:hover:border-[#36B879]"
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3FAF5] text-[#16834A] transition-colors duration-200 group-hover:bg-[#16834A] group-hover:text-white dark:bg-[#19261E] dark:text-[#36B879] dark:group-hover:bg-[#16834A] dark:group-hover:text-white">
            <ToolIcon icon={tool.icon} className="h-5 w-5" />
          </span>
          <span className="text-xs font-medium text-[#68776D] dark:text-[#9CB0A4] pt-1">
            Free · Instant
          </span>
        </div>

        <p className="mt-4 text-xs font-medium text-[#16834A] dark:text-[#36B879]">
          {category.name}
        </p>

        <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[#202B25] group-hover:text-[#16834A] dark:text-[#ECF5F0] dark:group-hover:text-[#36B879] transition-colors">
          {tool.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
          {tool.description}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#E4EDE6]/80 pt-4 text-sm font-semibold text-[#16834A] dark:border-[#22352A] dark:text-[#36B879]">
        <span>Open Tool</span>
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
