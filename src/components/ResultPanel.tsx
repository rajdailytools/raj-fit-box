import { useState, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';

export interface SecondaryMetric {
  label: string;
  value: string;
  subtext?: string;
}

interface ResultPanelProps {
  title: string;
  primaryValue: string;
  primaryUnit?: string;
  statusLabel?: string;
  statusTone?: 'info' | 'optimal' | 'caution' | 'alert';
  summary?: string;
  metrics?: SecondaryMetric[];
  copyText: string;
  children?: ReactNode;
  emptyPrompt?: string;
  hasResult?: boolean;
}

const TONE_CLASSES: Record<'info' | 'optimal' | 'caution' | 'alert', string> = {
  info: 'text-sky-700 dark:text-sky-300',
  optimal: 'text-[#16834A] dark:text-[#36B879]',
  caution: 'text-amber-700 dark:text-amber-300',
  alert: 'text-rose-700 dark:text-rose-300',
};

export function ResultPanel({
  title,
  primaryValue,
  primaryUnit,
  statusLabel,
  statusTone = 'optimal',
  summary,
  metrics = [],
  copyText,
  children,
  emptyPrompt = 'Enter your measurements and click Calculate to see your results.',
  hasResult = true,
}: ResultPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback copy for restricted iframe contexts
      const textarea = document.createElement('textarea');
      textarea.value = copyText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  if (!hasResult) {
    return (
      <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#CBE3D2] bg-[#F3FAF5]/60 p-8 text-center dark:border-[#22352A] dark:bg-[#0F1813]">
        <p className="text-sm font-medium text-[#68776D] dark:text-[#9CB0A4] max-w-xs">
          {emptyPrompt}
        </p>
      </div>
    );
  }

  return (
    <div
      aria-live="polite"
      className="flex flex-col justify-between rounded-2xl border border-[#CBE3D2] bg-[#F3FAF5] p-6 sm:p-7 dark:border-[#22352A] dark:bg-[#121C16]"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-[#68776D] dark:text-[#9CB0A4]">{title}</p>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#CBE3D2] bg-white px-3 py-1.5 text-xs font-semibold text-[#202B25] hover:border-[#16834A] hover:text-[#16834A] dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] dark:hover:border-[#36B879] dark:hover:text-[#36B879] transition-colors whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#16834A] dark:text-[#36B879]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Result</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
          <span className="font-numeric text-4xl sm:text-5xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
            {primaryValue}
          </span>
          {primaryUnit && (
            <span className="text-base font-semibold text-[#68776D] dark:text-[#9CB0A4]">
              {primaryUnit}
            </span>
          )}
        </div>

        {statusLabel && (
          <p className={`mt-2 text-sm font-semibold ${TONE_CLASSES[statusTone]}`}>
            {statusLabel}
          </p>
        )}

        {summary && (
          <p className="mt-2.5 text-sm leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
            {summary}
          </p>
        )}

        {metrics.length > 0 && (
          <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-[#D8EADE] pt-5 sm:grid-cols-2 dark:border-[#22352A]">
            {metrics.map((metric) => (
              <div key={metric.label} className="space-y-0.5">
                <dt className="text-xs font-medium text-[#68776D] dark:text-[#9CB0A4]">
                  {metric.label}
                </dt>
                <dd className="font-numeric text-base font-bold text-[#202B25] dark:text-[#ECF5F0]">
                  {metric.value}
                </dd>
                {metric.subtext && (
                  <p className="text-xs text-[#68776D] dark:text-[#8CA396]">{metric.subtext}</p>
                )}
              </div>
            ))}
          </dl>
        )}

        {children && (
          <div className="mt-5 border-t border-[#D8EADE] pt-5 dark:border-[#22352A]">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
