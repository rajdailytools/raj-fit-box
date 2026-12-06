import { useState, type FormEvent } from 'react';
import {
  calculateWaterIntake,
  LB_TO_KG,
  type ClimateType,
  type HydrationActivity,
  type UnitSystem,
  type WaterIntakeResult,
} from '../utils/calculations';
import {
  CalculatorActions,
  CalculatorInput,
  SegmentedControl,
  ValidationAlert,
} from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';

export function WaterIntakeCalculator() {
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [weightKg, setWeightKg] = useState('70');
  const [weightLb, setWeightLb] = useState('154');
  const [activity, setActivity] = useState<HydrationActivity>('moderate');
  const [climate, setClimate] = useState<ClimateType>('temperate');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<WaterIntakeResult | null>(() =>
    calculateWaterIntake(70, 'moderate', 'temperate')
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const wKg = unit === 'metric' ? parseFloat(weightKg) : parseFloat(weightLb) * LB_TO_KG;
      setResult(calculateWaterIntake(wKg, activity, climate));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Please enter a valid body weight.');
      setResult(null);
    }
  };

  const handleReset = () => {
    setError(null);
    setWeightKg('70');
    setWeightLb('154');
    setActivity('moderate');
    setClimate('temperate');
    setResult(null);
  };

  const copyText = result
    ? `RajFitBox Daily Hydration Range: ${result.minLiters}–${result.maxLiters} L/day (${result.minOunces}–${result.maxOunces} fl oz | ~${result.minCups}–${result.maxCups} cups)`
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
            id="water-weight-kg"
            label="Body Weight"
            value={weightKg}
            onChange={setWeightKg}
            unit="kg"
            min={20}
            max={350}
          />
        ) : (
          <CalculatorInput
            id="water-weight-lb"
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
            htmlFor="water-activity"
            className="block text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]"
          >
            Daily Activity Level
          </label>
          <select
            id="water-activity"
            value={activity}
            onChange={(e) => setActivity(e.target.value as HydrationActivity)}
            className="h-11 w-full rounded-xl border border-[#E4EDE6] bg-white px-3.5 text-sm text-[#202B25] focus:border-[#16834A] focus:outline-none dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] dark:focus:border-[#36B879]"
          >
            <option value="low">Low Activity — Little structured exercise (+0 ml)</option>
            <option value="moderate">Moderate Activity — 30–60 min workout (+350 ml)</option>
            <option value="high">High Activity — 60–90 min sweaty training (+700 ml)</option>
            <option value="athlete">Endurance / Heavy Sweat — Extended intense training (+1,050 ml)</option>
          </select>
        </div>

        <SegmentedControl<ClimateType>
          label="Climate Adjustment (Optional)"
          value={climate}
          onChange={setClimate}
          options={[
            { value: 'temperate', label: 'Temperate' },
            { value: 'warm', label: 'Warm (+0.35L)' },
            { value: 'hot', label: 'Hot / Humid (+0.7L)' },
          ]}
        />

        <ValidationAlert message={error} />
        <CalculatorActions calculateLabel="Calculate Water Intake" onReset={handleReset} />
      </form>

      <div className="lg:col-span-6">
        <ResultPanel
          title="Estimated Daily Fluid Range"
          primaryValue={result ? `${result.minLiters} – ${result.maxLiters}` : '--'}
          primaryUnit="litres / day"
          statusLabel="General Total Daily Fluid Estimate"
          statusTone="optimal"
          summary="Includes water from beverages and moisture-rich foods. Individual fluid needs vary with sweat rate, diet, and medical conditions."
          metrics={
            result
              ? [
                  {
                    label: 'Millilitres (ml)',
                    value: `${result.minMl.toLocaleString()} – ${result.maxMl.toLocaleString()} ml`,
                    subtext: '30–35 ml/kg base + adjustments',
                  },
                  {
                    label: 'US Fluid Ounces',
                    value: `${result.minOunces} – ${result.maxOunces} fl oz`,
                    subtext: 'Imperial fluid equivalent',
                  },
                  {
                    label: '250 ml Glasses',
                    value: `${result.minCups} – ${result.maxCups} glasses`,
                    subtext: 'Standard drinking glass',
                  },
                  {
                    label: '750 ml Sports Bottles',
                    value: `${(result.minMl / 750).toFixed(1)} – ${(result.maxMl / 750).toFixed(1)} bottles`,
                    subtext: 'Refills across the day',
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
