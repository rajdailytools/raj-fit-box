import { useState, type FormEvent } from 'react';
import {
  calculateProtein,
  LB_TO_KG,
  PROTEIN_GOAL_PRESETS,
  type ProteinGoal,
  type ProteinResult,
  type UnitSystem,
} from '../utils/calculations';
import {
  CalculatorActions,
  CalculatorInput,
  SegmentedControl,
  ValidationAlert,
} from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';

export function ProteinCalculator() {
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [weightKg, setWeightKg] = useState('72');
  const [weightLb, setWeightLb] = useState('159');
  const [goal, setGoal] = useState<ProteinGoal>('muscle-gain');
  const [gramsPerKg, setGramsPerKg] = useState<number>(PROTEIN_GOAL_PRESETS['muscle-gain'].defaultPerKg);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ProteinResult | null>(() =>
    calculateProtein(72, PROTEIN_GOAL_PRESETS['muscle-gain'].defaultPerKg, 'muscle-gain')
  );

  const handleGoalChange = (nextGoal: ProteinGoal) => {
    setGoal(nextGoal);
    setGramsPerKg(PROTEIN_GOAL_PRESETS[nextGoal].defaultPerKg);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const wKg = unit === 'metric' ? parseFloat(weightKg) : parseFloat(weightLb) * LB_TO_KG;
      setResult(calculateProtein(wKg, gramsPerKg, goal));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Please enter a valid body weight.');
      setResult(null);
    }
  };

  const handleReset = () => {
    setError(null);
    setWeightKg('72');
    setWeightLb('159');
    setGoal('muscle-gain');
    setGramsPerKg(PROTEIN_GOAL_PRESETS['muscle-gain'].defaultPerKg);
    setResult(null);
  };

  const activePreset = PROTEIN_GOAL_PRESETS[goal];
  const copyText = result
    ? `RajFitBox Protein Estimate: ${result.targetGrams} g/day (${result.gramsPerKg} g/kg | Typical range for goal: ${result.minGrams}–${result.maxGrams} g/day)`
    : '';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-5" noValidate>
        <SegmentedControl<UnitSystem>
          label="Weight Unit"
          value={unit}
          onChange={(next) => {
            setUnit(next);
            setError(null);
          }}
          options={[
            { value: 'metric', label: 'Kilograms (kg)' },
            { value: 'imperial', label: 'Pounds (lb)' },
          ]}
        />

        {unit === 'metric' ? (
          <CalculatorInput
            id="protein-weight-kg"
            label="Body Weight"
            value={weightKg}
            onChange={setWeightKg}
            unit="kg"
            min={20}
            max={350}
          />
        ) : (
          <CalculatorInput
            id="protein-weight-lb"
            label="Body Weight"
            value={weightLb}
            onChange={setWeightLb}
            unit="lb"
            min={44}
            max={770}
          />
        )}

        <div className="space-y-1.5">
          <label
            htmlFor="protein-goal"
            className="block text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]"
          >
            Activity & Fitness Goal
          </label>
          <select
            id="protein-goal"
            value={goal}
            onChange={(e) => handleGoalChange(e.target.value as ProteinGoal)}
            className="h-11 w-full rounded-xl border border-[#E4EDE6] bg-white px-3.5 text-sm text-[#202B25] focus:border-[#16834A] focus:outline-none dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] dark:focus:border-[#36B879]"
          >
            {(Object.keys(PROTEIN_GOAL_PRESETS) as ProteinGoal[]).map((key) => {
              const p = PROTEIN_GOAL_PRESETS[key];
              return (
                <option key={key} value={key}>
                  {p.label} ({p.minPerKg}–{p.maxPerKg} g/kg)
                </option>
              );
            })}
          </select>
          <p className="text-xs text-[#68776D] dark:text-[#9CB0A4]">{activePreset.note}</p>
        </div>

        <div className="space-y-2 rounded-xl border border-[#E4EDE6] bg-[#F3FAF5]/60 p-4 dark:border-[#22352A] dark:bg-[#0D1510]">
          <div className="flex items-center justify-between">
            <label
              htmlFor="protein-factor"
              className="text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]"
            >
              Configurable Protein Factor
            </label>
            <span className="font-numeric text-sm font-bold text-[#16834A] dark:text-[#36B879]">
              {gramsPerKg.toFixed(1)} g / kg
            </span>
          </div>
          <input
            id="protein-factor"
            type="range"
            min={0.8}
            max={2.4}
            step={0.1}
            value={gramsPerKg}
            onChange={(e) => setGramsPerKg(parseFloat(e.target.value))}
            className="w-full accent-[#16834A] cursor-pointer"
          />
          <div className="flex justify-between font-numeric text-[11px] text-[#68776D] dark:text-[#9CB0A4]">
            <span>0.8 g/kg (Baseline)</span>
            <span>1.6 g/kg (Active)</span>
            <span>2.4 g/kg (High)</span>
          </div>
        </div>

        <ValidationAlert message={error} />
        <CalculatorActions calculateLabel="Calculate Protein" onReset={handleReset} />
      </form>

      <div className="lg:col-span-6">
        <ResultPanel
          title="Estimated Daily Protein Intake"
          primaryValue={result ? `${result.targetGrams}` : '--'}
          primaryUnit="grams / day"
          statusLabel={
            result
              ? `Goal Reference Range: ${result.minGrams} – ${result.maxGrams} g/day`
              : undefined
          }
          statusTone="optimal"
          summary="No single protein target suits everyone. Adjust the g/kg slider based on training volume, satiety, and personal dietary guidance."
          metrics={
            result
              ? [
                  {
                    label: 'Selected Factor',
                    value: `${result.gramsPerKg} g/kg`,
                    subtext: `≈ ${result.gramsPerLb} g per lb`,
                  },
                  {
                    label: 'Energy From Protein',
                    value: `${result.caloriesFromProtein} kcal`,
                    subtext: 'Calculated at 4 kcal per gram',
                  },
                  {
                    label: 'Across 3 Meals',
                    value: `~${result.perThreeMeals} g / meal`,
                    subtext: 'Even daily distribution',
                  },
                  {
                    label: 'Across 4 Meals',
                    value: `~${result.perFourMeals} g / meal`,
                    subtext: 'Meals or post-workout snack',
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
