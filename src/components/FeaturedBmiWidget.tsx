import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  calculateBmi,
  feetInchesToCm,
  LB_TO_KG,
  type BmiResult,
  type UnitSystem,
} from '../utils/calculations';
import {
  CalculatorActions,
  CalculatorInput,
  SegmentedControl,
  ValidationAlert,
} from './CalculatorInput';
import { ResultPanel } from './ResultPanel';

export function FeaturedBmiWidget() {
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [heightCm, setHeightCm] = useState('175');
  const [heightFt, setHeightFt] = useState('5');
  const [heightIn, setHeightIn] = useState('9');
  const [weightKg, setWeightKg] = useState('70');
  const [weightLb, setWeightLb] = useState('154');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BmiResult | null>(() => calculateBmi(70, 175));

  const handleCalculate = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const hCm =
        unit === 'metric'
          ? parseFloat(heightCm)
          : feetInchesToCm(parseFloat(heightFt || '0'), parseFloat(heightIn || '0'));
      const wKg = unit === 'metric' ? parseFloat(weightKg) : parseFloat(weightLb) * LB_TO_KG;
      setResult(calculateBmi(wKg, hCm));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Please enter valid measurements.');
      setResult(null);
    }
  };

  const handleReset = () => {
    setError(null);
    if (unit === 'metric') {
      setHeightCm('175');
      setWeightKg('70');
      setResult(calculateBmi(70, 175));
    } else {
      setHeightFt('5');
      setHeightIn('9');
      setWeightLb('154');
      setResult(calculateBmi(154 * LB_TO_KG, feetInchesToCm(5, 9)));
    }
  };

  const healthyRange = result
    ? unit === 'metric'
      ? `${result.healthyWeightMinKg} – ${result.healthyWeightMaxKg} kg`
      : `${result.healthyWeightMinLb} – ${result.healthyWeightMaxLb} lb`
    : '';

  const copyText = result
    ? `BMI: ${result.bmi} kg/m² (${result.category}) | Healthy BMI Weight Range: ${healthyRange} — Calculated on RajFitBox`
    : '';

  return (
    <div className="rounded-3xl border border-[#E4EDE6] bg-white p-6 sm:p-8 lg:p-10 dark:border-[#22352A] dark:bg-[#101914]">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E4EDE6] pb-6 sm:flex-row sm:items-end dark:border-[#22352A]">
        <div>
          <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
            Featured Interactive Tool · Instant Result
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
            Quick BMI Calculator
          </h2>
        </div>
        <Link
          to="/tools/bmi-calculator"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16834A] hover:text-[#126B3C] dark:text-[#36B879] whitespace-nowrap"
        >
          <span>Open full BMI Calculator</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <form onSubmit={handleCalculate} className="lg:col-span-6 space-y-5" noValidate>
          <SegmentedControl<UnitSystem>
            label="Unit System"
            value={unit}
            onChange={(nextUnit) => {
              setUnit(nextUnit);
              setError(null);
            }}
            options={[
              { value: 'metric', label: 'Metric (cm, kg)' },
              { value: 'imperial', label: 'Imperial (ft/in, lb)' },
            ]}
          />

          {unit === 'metric' ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <CalculatorInput
                id="home-bmi-height-cm"
                label="Height"
                value={heightCm}
                onChange={setHeightCm}
                unit="cm"
                placeholder="175"
                min={50}
                max={280}
              />
              <CalculatorInput
                id="home-bmi-weight-kg"
                label="Weight"
                value={weightKg}
                onChange={setWeightKg}
                unit="kg"
                placeholder="70"
                min={10}
                max={450}
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <CalculatorInput
                id="home-bmi-height-ft"
                label="Height (Feet)"
                value={heightFt}
                onChange={setHeightFt}
                unit="ft"
                placeholder="5"
                min={2}
                max={8}
                step={1}
              />
              <CalculatorInput
                id="home-bmi-height-in"
                label="Inches"
                value={heightIn}
                onChange={setHeightIn}
                unit="in"
                placeholder="9"
                min={0}
                max={11.9}
              />
              <CalculatorInput
                id="home-bmi-weight-lb"
                label="Weight"
                value={weightLb}
                onChange={setWeightLb}
                unit="lb"
                placeholder="154"
                min={22}
                max={990}
              />
            </div>
          )}

          <ValidationAlert message={error} />

          <CalculatorActions calculateLabel="Calculate BMI" onReset={handleReset} />

          <div className="rounded-xl bg-[#F3FAF5] px-4 py-3 text-xs leading-relaxed text-[#68776D] dark:bg-[#0D1510] dark:text-[#9CB0A4]">
            <p className="font-semibold text-[#202B25] dark:text-[#ECF5F0]">
              Formula: <span className="font-numeric text-[#16834A] dark:text-[#36B879]">BMI = Weight (kg) ÷ Height (m)²</span>
            </p>
            <p className="mt-1">
              BMI is a general height-to-weight screening estimate and does not directly measure body fat or diagnose
              medical conditions.
            </p>
          </div>
        </form>

        <div className="lg:col-span-6">
          <ResultPanel
            title="Estimated Body Mass Index"
            primaryValue={result ? result.bmi.toFixed(1) : '--'}
            primaryUnit="kg/m²"
            statusLabel={result ? `Screening Category: ${result.category}` : undefined}
            statusTone={result?.tone}
            summary={
              result
                ? `Based on ${result.weightKg} kg and ${result.heightMeters} m. Adult WHO normal BMI screening range is 18.5–24.9.`
                : undefined
            }
            metrics={
              result
                ? [
                    {
                      label: 'Healthy BMI Weight Band',
                      value: healthyRange,
                      subtext: 'Corresponding to BMI 18.5–24.9',
                    },
                    {
                      label: 'WHO Screening Scale',
                      value: '<18.5 · 18.5–24.9 · 25–29.9 · 30+',
                      subtext: 'Underweight · Normal · Overweight · Obese',
                    },
                  ]
                : []
            }
            copyText={copyText}
            hasResult={Boolean(result)}
          />
        </div>
      </div>
    </div>
  );
}
