import { useState, type FormEvent } from 'react';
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
} from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';

const BMI_BANDS = [
  { label: 'Underweight', range: '< 18.5' },
  { label: 'Normal weight', range: '18.5 – 24.9' },
  { label: 'Overweight', range: '25.0 – 29.9' },
  { label: 'Obesity Class I–III', range: '≥ 30.0' },
];

export function BmiCalculator() {
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [heightCm, setHeightCm] = useState('175');
  const [heightFt, setHeightFt] = useState('5');
  const [heightIn, setHeightIn] = useState('9');
  const [weightKg, setWeightKg] = useState('70');
  const [weightLb, setWeightLb] = useState('154');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BmiResult | null>(() => calculateBmi(70, 175));

  const handleSubmit = (e: FormEvent) => {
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
    setHeightCm('175');
    setHeightFt('5');
    setHeightIn('9');
    setWeightKg('70');
    setWeightLb('154');
    setResult(null);
  };

  const markerPercent = result ? Math.min(100, Math.max(0, ((result.bmi - 12) / (40 - 12)) * 100)) : 0;

  const healthyRange = result
    ? unit === 'metric'
      ? `${result.healthyWeightMinKg} – ${result.healthyWeightMaxKg} kg`
      : `${result.healthyWeightMinLb} – ${result.healthyWeightMaxLb} lb`
    : '';

  const copyText = result
    ? `RajFitBox BMI Result: ${result.bmi.toFixed(1)} kg/m² (${result.category}) | Reference Healthy Weight Band: ${healthyRange}`
    : '';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-5" noValidate>
        <SegmentedControl<UnitSystem>
          label="Measurement Units"
          value={unit}
          onChange={(next) => {
            setUnit(next);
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
              id="bmi-height-cm"
              label="Height"
              value={heightCm}
              onChange={setHeightCm}
              unit="cm"
              placeholder="175"
              min={50}
              max={280}
            />
            <CalculatorInput
              id="bmi-weight-kg"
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
              id="bmi-height-ft"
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
              id="bmi-height-in"
              label="Inches"
              value={heightIn}
              onChange={setHeightIn}
              unit="in"
              placeholder="9"
              min={0}
              max={11.9}
            />
            <CalculatorInput
              id="bmi-weight-lb"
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
      </form>

      <div className="lg:col-span-6">
        <ResultPanel
          title="Body Mass Index (BMI)"
          primaryValue={result ? result.bmi.toFixed(1) : '--'}
          primaryUnit="kg/m²"
          statusLabel={result ? `Category: ${result.category}` : undefined}
          statusTone={result?.tone}
          summary={
            result
              ? `Calculated from ${result.weightKg} kg and ${result.heightMeters} m. BMI is a general screening measure and does not diagnose health conditions.`
              : undefined
          }
          metrics={
            result
              ? [
                  {
                    label: 'Healthy BMI Weight Band',
                    value: healthyRange,
                    subtext: 'Based on BMI 18.5 to 24.9',
                  },
                  {
                    label: 'Height Squared',
                    value: `${(result.heightMeters * result.heightMeters).toFixed(2)} m²`,
                    subtext: `Height: ${result.heightMeters} m`,
                  },
                ]
              : []
          }
          copyText={copyText}
          hasResult={Boolean(result)}
        >
          {/* Visual BMI Scale */}
          <div className="space-y-3">
            <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-[#DCECE1] dark:bg-[#1C2D23]">
              <div
                className="flex h-full w-full"
                aria-hidden="true"
              >
                <div className="h-full w-[23%] bg-sky-400/80" />
                <div className="h-full w-[23%] bg-[#16834A]" />
                <div className="h-full w-[18%] bg-amber-400/90" />
                <div className="h-full flex-1 bg-rose-400/85" />
              </div>
              <div
                className="absolute top-1/2 h-4 w-1.5 -translate-y-1/2 -translate-x-1/2 rounded-full bg-[#202B25] ring-2 ring-white dark:bg-white dark:ring-[#121C16]"
                style={{ left: `${markerPercent}%` }}
                aria-hidden="true"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
              {BMI_BANDS.map((band) => (
                <div key={band.label}>
                  <p className="font-semibold text-[#202B25] dark:text-[#ECF5F0]">{band.label}</p>
                  <p className="font-numeric text-[#68776D] dark:text-[#9CB0A4]">{band.range}</p>
                </div>
              ))}
            </div>
          </div>
        </ResultPanel>
      </div>
    </div>
  );
}
