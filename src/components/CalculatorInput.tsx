import { RotateCcw } from 'lucide-react';

interface CalculatorInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  unit?: string;
  placeholder?: string;
  helperText?: string;
  min?: number;
  max?: number;
  step?: string | number;
  required?: boolean;
  optional?: boolean;
}

export function CalculatorInput({
  id,
  label,
  value,
  onChange,
  unit,
  placeholder,
  helperText,
  min,
  max,
  step = 'any',
  required = true,
  optional = false,
}: CalculatorInputProps) {
  const helperId = helperText ? `${id}-helper` : undefined;

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className="block text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]"
        >
          {label}
        </label>
        {optional && (
          <span className="text-xs text-[#68776D] dark:text-[#9CB0A4]">Optional</span>
        )}
      </div>

      <div className="relative flex items-center">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          required={required && !optional}
          aria-describedby={helperId}
          className={`font-numeric h-11 w-full rounded-xl border border-[#E4EDE6] bg-white px-3.5 text-[15px] text-[#202B25] placeholder-[#94A399] transition-colors focus:border-[#16834A] focus:outline-none dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] dark:placeholder-[#5D7366] dark:focus:border-[#36B879] ${
            unit ? 'pr-16' : ''
          }`}
        />
        {unit && (
          <span className="pointer-events-none absolute right-3.5 text-xs font-semibold text-[#68776D] dark:text-[#9CB0A4]">
            {unit}
          </span>
        )}
      </div>

      {helperText && (
        <p id={helperId} className="text-xs text-[#68776D] dark:text-[#9CB0A4]">
          {helperText}
        </p>
      )}
    </div>
  );
}

interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  label: string;
  value: T;
  options: SegmentedOption<T>[];
  onChange: (value: T) => void;
}

export function SegmentedControl<T extends string>({
  label,
  value,
  options,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <div className="space-y-1.5">
      <span className="block text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">
        {label}
      </span>
      <div
        role="radiogroup"
        aria-label={label}
        className="grid gap-1.5 rounded-xl bg-[#F3FAF5] p-1 dark:bg-[#0D1510]"
        style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
      >
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(opt.value)}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? 'bg-[#16834A] text-white shadow-xs dark:bg-[#1D9A58]'
                  : 'text-[#68776D] hover:text-[#202B25] dark:text-[#9CB0A4] dark:hover:text-[#ECF5F0]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface CalculatorActionsProps {
  calculateLabel?: string;
  onReset: () => void;
}

export function CalculatorActions({
  calculateLabel = 'Calculate',
  onReset,
}: CalculatorActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <button
        type="submit"
        className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[#16834A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#126B3C] dark:bg-[#1D9A58] dark:hover:bg-[#16834A] transition-colors whitespace-nowrap cursor-pointer"
      >
        {calculateLabel}
      </button>
      <button
        type="button"
        onClick={onReset}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E4EDE6] bg-white px-4 py-2.5 text-sm font-semibold text-[#202B25] hover:border-[#36B879] hover:text-[#16834A] dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] dark:hover:border-[#36B879] dark:hover:text-[#36B879] transition-colors whitespace-nowrap cursor-pointer"
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        <span>Reset</span>
      </button>
    </div>
  );
}

export function ValidationAlert({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200"
    >
      {message}
    </div>
  );
}
