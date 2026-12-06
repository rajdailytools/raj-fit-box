import { useState, type FormEvent } from 'react';
import { calculateMacros, type MacroResult } from '../utils/calculations';
import {
  CalculatorActions,
  CalculatorInput,
  ValidationAlert,
} from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';

const MACRO_PRESETS = [
  { label: 'Balanced (30/40/30)', p: 30, c: 40, f: 30 },
  { label: 'High Protein (35/40/25)', p: 35, c: 40, f: 25 },
  { label: 'Endurance (20/55/25)', p: 20, c: 55, f: 25 },
  { label: 'Lower Carb (35/25/40)', p: 35, c: 25, f: 40 },
];

export function MacroCalculator() {
  const [calories, setCalories] = useState('2200');
  const [proteinPct, setProteinPct] = useState('30');
  const [carbPct, setCarbPct] = useState('40');
  const [fatPct, setFatPct] = useState('30');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<MacroResult | null>(() => calculateMacros(2200, 30, 40, 30));

  const pctSum =
    (parseFloat(proteinPct) || 0) + (parseFloat(carbPct) || 0) + (parseFloat(fatPct) || 0);
  const pctValid = Math.abs(pctSum - 100) < 0.01;

  const applyPreset = (p: number, c: number, f: number) => {
    setProteinPct(String(p));
    setCarbPct(String(c));
    setFatPct(String(f));
    setError(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      setResult(
        calculateMacros(
          parseFloat(calories),
          parseFloat(proteinPct),
          parseFloat(carbPct),
          parseFloat(fatPct)
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Please check your calorie and macro inputs.');
      setResult(null);
    }
  };

  const handleReset = () => {
    setError(null);
    setCalories('2200');
    setProteinPct('30');
    setCarbPct('40');
    setFatPct('30');
    setResult(null);
  };

  const copyText = result
    ? `RajFitBox Daily Macros (${result.calories} kcal): Protein ${result.proteinGrams}g (${result.proteinPercent}%) · Carbs ${result.carbGrams}g (${result.carbPercent}%) · Fat ${result.fatGrams}g (${result.fatPercent}%)`
    : '';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-5" noValidate>
        <CalculatorInput
          id="macro-calories"
          label="Daily Calorie Target"
          value={calories}
          onChange={setCalories}
          unit="kcal"
          min={800}
          max={10000}
          step={10}
        />

        <div className="space-y-2">
          <p className="text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">
            Quick Split Presets
          </p>
          <div className="grid grid-cols-2 gap-2">
            {MACRO_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => applyPreset(preset.p, preset.c, preset.f)}
                className="rounded-xl border border-[#E4EDE6] bg-[#F3FAF5]/70 px-3 py-2 text-left text-xs font-semibold text-[#202B25] hover:border-[#16834A] hover:text-[#16834A] dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] dark:hover:border-[#36B879] dark:hover:text-[#36B879] transition-colors cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <CalculatorInput
            id="macro-protein"
            label="Protein"
            value={proteinPct}
            onChange={setProteinPct}
            unit="%"
            min={0}
            max={100}
          />
          <CalculatorInput
            id="macro-carbs"
            label="Carbs"
            value={carbPct}
            onChange={setCarbPct}
            unit="%"
            min={0}
            max={100}
          />
          <CalculatorInput
            id="macro-fat"
            label="Fat"
            value={fatPct}
            onChange={setFatPct}
            unit="%"
            min={0}
            max={100}
          />
        </div>

        <div className="flex items-center justify-between rounded-xl border border-[#E4EDE6] bg-[#F3FAF5]/60 px-4 py-2.5 text-xs dark:border-[#22352A] dark:bg-[#0D1510]">
          <span className="font-medium text-[#68776D] dark:text-[#9CB0A4]">
            Combined Split Total (must equal 100%)
          </span>
          <span
            className={`font-numeric font-bold ${
              pctValid ? 'text-[#16834A] dark:text-[#36B879]' : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {pctSum.toFixed(0)}%
          </span>
        </div>

        <ValidationAlert message={error} />
        <CalculatorActions calculateLabel="Calculate Macros" onReset={handleReset} />
      </form>

      <div className="lg:col-span-6">
        <ResultPanel
          title="Daily Macronutrient Breakdown"
          primaryValue={result ? `${result.calories.toLocaleString()}` : '--'}
          primaryUnit="kcal / day"
          statusLabel={
            result
              ? `P ${result.proteinPercent}% · C ${result.carbPercent}% · F ${result.fatPercent}%`
              : undefined
          }
          statusTone="optimal"
          summary="Calculated using 4 kcal per gram of protein, 4 kcal per gram of carbohydrates, and 9 kcal per gram of dietary fat."
          copyText={copyText}
          hasResult={Boolean(result)}
        >
          {result && (
            <div className="space-y-5">
              {/* Visual Split Bar */}
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#DCECE1] dark:bg-[#1C2D23]">
                <div
                  className="bg-[#16834A]"
                  style={{ width: `${result.proteinPercent}%` }}
                  title={`Protein ${result.proteinPercent}%`}
                />
                <div
                  className="bg-[#36B879]"
                  style={{ width: `${result.carbPercent}%` }}
                  title={`Carbohydrates ${result.carbPercent}%`}
                />
                <div
                  className="bg-amber-400"
                  style={{ width: `${result.fatPercent}%` }}
                  title={`Fat ${result.fatPercent}%`}
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-[#DCECE1] bg-white p-3.5 dark:border-[#22352A] dark:bg-[#0D1510]">
                  <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">Protein</p>
                  <p className="font-numeric mt-1 text-2xl font-bold text-[#202B25] dark:text-[#ECF5F0]">
                    {result.proteinGrams}g
                  </p>
                  <p className="font-numeric text-xs text-[#68776D] dark:text-[#9CB0A4]">
                    {result.proteinCalories} kcal
                  </p>
                </div>

                <div className="rounded-xl border border-[#DCECE1] bg-white p-3.5 dark:border-[#22352A] dark:bg-[#0D1510]">
                  <p className="text-xs font-semibold text-[#36B879]">Carbs</p>
                  <p className="font-numeric mt-1 text-2xl font-bold text-[#202B25] dark:text-[#ECF5F0]">
                    {result.carbGrams}g
                  </p>
                  <p className="font-numeric text-xs text-[#68776D] dark:text-[#9CB0A4]">
                    {result.carbCalories} kcal
                  </p>
                </div>

                <div className="rounded-xl border border-[#DCECE1] bg-white p-3.5 dark:border-[#22352A] dark:bg-[#0D1510]">
                  <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">Fat</p>
                  <p className="font-numeric mt-1 text-2xl font-bold text-[#202B25] dark:text-[#ECF5F0]">
                    {result.fatGrams}g
                  </p>
                  <p className="font-numeric text-xs text-[#68776D] dark:text-[#9CB0A4]">
                    {result.fatCalories} kcal
                  </p>
                </div>
              </div>
            </div>
          )}
        </ResultPanel>
      </div>
    </div>
  );
}
