import type { ToolMeta } from '../data/tools';
import { ToolCard } from './ToolCard';

export function RelatedTools({ tools }: { tools: ToolMeta[] }) {
  if (tools.length === 0) return null;

  return (
    <section aria-label="Related fitness tools">
      <h2 className="text-2xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
        Related Fitness Tools
      </h2>
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </section>
  );
}
