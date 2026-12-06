import { useState, type FormEvent } from 'react';
import {
  calculateBmr,
  feetInchesToCm,
  LB_TO_KG,
  type BmrResult,
  type SexParameter,
  type UnitSystem,
} from '../utils/calculations';
import {
  CalculatorActions,
  CalculatorInput,
  SegmentedControl,
  ValidationAlert,
} from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';

export function BmrCalculator() {
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [sex, setSex] = useState<SexParameter>('male');
  const [age, setAge] = useState('30');
  const [heightCm, setHeightCm] = useState('175');
  const [heightFt, setHeightFt] = useState('5');
  const [heightIn, setHeightIn] = useState('9');
  const [weightKg, setWeightKg] = useState('72');
  const [weightLb, setWeightLb] = useState('159');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BmrResult | null>(() => calculateBmr(72, 175, 30, 'male'));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const hCm =
        unit === 'metric'
          ? parseFloat(heightCm)
          : feetInchesToCm(parseFloat(heightFt || '0'), parseFloat(heightIn || '0'));
      const wKg = unit === 'metric' ? parseFloat(weightKg) : parseFloat(weightLb) * LB_TO_KG;
      const ageNum = parseFloat(age);
      setResult(calculateBmr(wKg, hCm, ageNum, sex));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Please check your input values.');
      setResult(null);
    }
  };

  const handleReset = () => {
    setError(null);
    setAge('30');
    setHeightCm('175');
    setHeightFt('5');
    setHeightIn('9');
    setWeightKg('72');
    setWeightLb('159');
    setResult(null);
  };

  const copyText = result
    ? `RajFitBox BMR Estimate (Mifflin-St Jeor): ${result.bmr.toLocaleString()} kcal/day`
    : '';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-5" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SegmentedControl<UnitSystem>
            label="Units"
            value={unit}
            onChange={(next) => {
              setUnit(next);
              setError(null);
            }}
            options={[
              { value: 'metric', label: 'Metric' },
              { value: 'imperial', label: 'Imperial' },
            ]}
          />
          <SegmentedControl<SexParameter>
            label="Equation Sex Parameter"
            value={sex}
            onChange={setSex}
            options={[
              { value: 'male', label: 'Male (+5)' },
              { value: 'female', label: 'Female (−161)' },
            ]}
          />
        </div>

        <CalculatorInput
          id="bmr-age"
          label="Age"
          value={age}
          onChange={setAge}
          unit="years"
          placeholder="30"
          min={13}
          max={110}
          step={1}
        />

        {unit === 'metric' ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <CalculatorInput
              id="bmr-height-cm"
              label="Height"
              value={heightCm}
              onChange={setHeightCm}
              unit="cm"
              placeholder="175"
              min={90}
              max={260}
            />
            <CalculatorInput
              id="bmr-weight-kg"
              label="Weight"
              value={weightKg}
              onChange={setWeightKg}
              unit="kg"
              placeholder="72"
              min={20}
              max={450}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <CalculatorInput
              id="bmr-height-ft"
              label="Height (ft)"
              value={heightFt}
              onChange={setHeightFt}
              unit="ft"
              placeholder="5"
              min={3}
              max={8}
              step={1}
            />
            <CalculatorInput
              id="bmr-height-in"
              label="Inches"
              value={heightIn}
              onChange={setHeightIn}
              unit="in"
              placeholder="9"
              min={0}
              max={11.9}
            />
            <CalculatorInput
              id="bmr-weight-lb"
              label="Weight"
              value={weightLb}
              onChange={setWeightLb}
              unit="lb"
              placeholder="159"
              min={44}
              max={990}
            />
          </div>
        )}

        <ValidationAlert message={error} />
        <CalculatorActions calculateLabel="Calculate BMR" onReset={handleReset} />
      </form>

      <div className="lg:col-span-6">
        <ResultPanel
          title="Estimated Basal Metabolic Rate"
          primaryValue={result ? result.bmr.toLocaleString() : '--'}
          primaryUnit="kcal / day"
          statusLabel="Mifflin-St Jeor Resting Energy Estimate"
          statusTone="optimal"
          summary="Approximate energy used daily at complete rest. Actual resting metabolic rate varies with muscle mass, genetics, and health."
          copyText={copyText}
          hasResult={Boolean(result)}
        >
          {result && (
            <div>
              <p className="text-xs font-semibold text-[#202B25] dark:text-[#ECF5F0]">
                Estimated Daily Calories by Activity Level (TDEE Preview)
              </p>
              <div className="mt-3 space-y-2">
                {result.dailyBreakdown.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between text-sm border-b border-[#DCECE1]/70 pb-1.5 last:border-none last:pb-0 dark:border-[#22352A]"
                  >
                    <span className="text-[#68776D] dark:text-[#9CB0A4]">
                      {row.label} <span className="font-numeric text-xs">(×{row.multiplier})</span>
                    </span>
                    <span className="font-numeric font-semibold text-[#202B25] dark:text-[#ECF5F0]">
                      {row.calories.toLocaleString()} kcal
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </ResultPanel>
      </div>
    </div>
  );
}
