import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ACTIVITY_MULTIPLIERS,
  calculateTdee,
  type ActivityLevelId,
  type TdeeResult,
} from '../utils/calculations';
import { CalculatorActions, CalculatorInput, ValidationAlert } from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';

export function TdeeCalculator() {
  const [bmrInput, setBmrInput] = useState('1680');
  const [activityId, setActivityId] = useState<ActivityLevelId>('moderate');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TdeeResult | null>(() => calculateTdee(1680, 'moderate'));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      setResult(calculateTdee(parseFloat(bmrInput), activityId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Please enter a valid BMR.');
      setResult(null);
    }
  };

  const handleReset = () => {
    setError(null);
    setBmrInput('1680');
    setActivityId('moderate');
    setResult(null);
  };

  const copyText = result
    ? `RajFitBox TDEE Estimate: ${result.tdee.toLocaleString()} kcal/day (${result.activityLabel} ×${result.multiplier} from ${result.bmr} kcal BMR)`
    : '';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-5" noValidate>
        <div>
          <CalculatorInput
            id="tdee-bmr"
            label="Basal Metabolic Rate (BMR)"
            value={bmrInput}
            onChange={setBmrInput}
            unit="kcal"
            placeholder="1680"
            min={500}
            max={6000}
            step={1}
          />
          <p className="mt-1.5 text-xs text-[#68776D] dark:text-[#9CB0A4]">
            Don&apos;t know your BMR?{' '}
            <Link
              to="/tools/bmr-calculator"
              className="font-semibold text-[#16834A] underline underline-offset-2 dark:text-[#36B879]"
            >
              Calculate it with our BMR Calculator first
            </Link>
            .
          </p>
        </div>

        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">
            Weekly Activity Level (Documented Multipliers)
          </legend>
          <div className="space-y-2">
            {ACTIVITY_MULTIPLIERS.map((item) => {
              const selected = item.id === activityId;
              return (
                <label
                  key={item.id}
                  className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 transition-colors ${
                    selected
                      ? 'border-[#16834A] bg-[#F3FAF5] dark:border-[#36B879] dark:bg-[#19261E]'
                      : 'border-[#E4EDE6] bg-white hover:border-[#36B879]/60 dark:border-[#22352A] dark:bg-[#0D1510]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="tdee-activity"
                      value={item.id}
                      checked={selected}
                      onChange={() => setActivityId(item.id)}
                      className="mt-1 accent-[#16834A]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#68776D] dark:text-[#9CB0A4]">{item.description}</p>
                    </div>
                  </div>
                  <span className="font-numeric text-xs font-bold text-[#16834A] dark:text-[#36B879] shrink-0">
                    ×{item.multiplier}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <ValidationAlert message={error} />
        <CalculatorActions calculateLabel="Calculate TDEE" onReset={handleReset} />
      </form>

      <div className="lg:col-span-6">
        <ResultPanel
          title="Estimated Maintenance Calories (TDEE)"
          primaryValue={result ? result.tdee.toLocaleString() : '--'}
          primaryUnit="kcal / day"
          statusLabel={result ? `${result.activityLabel} (BMR × ${result.multiplier})` : undefined}
          statusTone="optimal"
          summary="Approximate daily calorie intake to maintain current body weight at your selected activity level."
          metrics={
            result
              ? [
                  {
                    label: 'Weekly Maintenance Total',
                    value: `${result.weeklyCalories.toLocaleString()} kcal`,
                    subtext: '7-day energy estimate',
                  },
                  {
                    label: 'Input BMR Baseline',
                    value: `${result.bmr.toLocaleString()} kcal`,
                    subtext: 'Resting expenditure',
                  },
                  {
                    label: 'Mild Deficit Reference (−300)',
                    value: `${result.mildDeficit.toLocaleString()} kcal`,
                    subtext: 'Gradual weight reduction estimate',
                  },
                  {
                    label: 'Mild Surplus Reference (+300)',
                    value: `${result.mildSurplus.toLocaleString()} kcal`,
                    subtext: 'Gradual lean gain estimate',
                  },
                ]
              : []
          }
          copyText={copyText}
          hasResult={Boolean(result)}
        />
      </div>
    </div>
  );
}
