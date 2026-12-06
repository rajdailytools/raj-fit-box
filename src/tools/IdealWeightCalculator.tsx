import { useState, type FormEvent } from 'react';
import {
  calculateIdealWeight,
  feetInchesToCm,
  type IdealWeightResult,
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

export function IdealWeightCalculator() {
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [sex, setSex] = useState<SexParameter>('male');
  const [heightCm, setHeightCm] = useState('175');
  const [heightFt, setHeightFt] = useState('5');
  const [heightIn, setHeightIn] = useState('9');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<IdealWeightResult | null>(() =>
    calculateIdealWeight(175, 'male')
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const hCm =
        unit === 'metric'
          ? parseFloat(heightCm)
          : feetInchesToCm(parseFloat(heightFt || '0'), parseFloat(heightIn || '0'));
      setResult(calculateIdealWeight(hCm, sex));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Please enter a valid height.');
      setResult(null);
    }
  };

  const handleReset = () => {
    setError(null);
    setHeightCm('175');
    setHeightFt('5');
    setHeightIn('9');
    setResult(null);
  };

  const bmiBand = result
    ? unit === 'metric'
      ? `${result.bmiRangeMinKg} – ${result.bmiRangeMaxKg} kg`
      : `${result.bmiRangeMinLb} – ${result.bmiRangeMaxLb} lb`
    : '--';

  const copyText = result
    ? `RajFitBox Reference Weight Comparison (${unit === 'metric' ? 'kg' : 'lb'}): Healthy BMI Range ${bmiBand} | ${result.formulas
        .map((f) => `${f.name}: ${unit === 'metric' ? `${f.weightKg} kg` : `${f.weightLb} lb`}`)
        .join(' · ')}`
    : '';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="lg:col-span-5 space-y-5" noValidate>
        <SegmentedControl<UnitSystem>
          label="Units"
          value={unit}
          onChange={(next) => {
            setUnit(next);
            setError(null);
          }}
          options={[
            { value: 'metric', label: 'Metric (cm / kg)' },
            { value: 'imperial', label: 'Imperial (ft / lb)' },
          ]}
        />

        <SegmentedControl<SexParameter>
          label="Formula Reference Parameter"
          value={sex}
          onChange={setSex}
          options={[
            { value: 'male', label: 'Male Equations' },
            { value: 'female', label: 'Female Equations' },
          ]}
        />

        {unit === 'metric' ? (
          <CalculatorInput
            id="iw-height-cm"
            label="Height"
            value={heightCm}
            onChange={setHeightCm}
            unit="cm"
            min={100}
            max={250}
          />
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <CalculatorInput
              id="iw-height-ft"
              label="Height (Feet)"
              value={heightFt}
              onChange={setHeightFt}
              unit="ft"
              min={3}
              max={8}
              step={1}
            />
            <CalculatorInput
              id="iw-height-in"
              label="Inches"
              value={heightIn}
              onChange={setHeightIn}
              unit="in"
              min={0}
              max={11.9}
            />
          </div>
        )}

        <ValidationAlert message={error} />
        <CalculatorActions calculateLabel="Compare Weight Formulas" onReset={handleReset} />
      </form>

      <div className="lg:col-span-7">
        <ResultPanel
          title="Healthy BMI Weight Band (18.5–24.9)"
          primaryValue={bmiBand}
          statusLabel="Multi-Formula Reference Comparison"
          statusTone="optimal"
          summary="Historical equations are rough population references, not medically perfect target weights. Frame size, muscle mass, and overall health matter far more than any single formula."
          copyText={copyText}
          hasResult={Boolean(result)}
        >
          {result && (
            <div className="space-y-3">
              {result.belowFiveFeetNote && (
                <p className="rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                  Note: Classical equations below were originally calibrated for heights of 5 ft (152.4 cm) and above.
                  For heights under 5 ft, rely primarily on the height-scaled BMI band above.
                </p>
              )}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {result.formulas.map((f) => (
                  <div
                    key={f.name}
                    className="rounded-xl border border-[#DCECE1] bg-white p-4 dark:border-[#22352A] dark:bg-[#0D1510]"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-bold text-[#202B25] dark:text-[#ECF5F0]">
                        {f.name}
                      </p>
                      <span className="font-numeric text-xs text-[#68776D] dark:text-[#9CB0A4]">
                        {f.year}
                      </span>
                    </div>
                    <p className="font-numeric mt-1.5 text-xl font-bold text-[#16834A] dark:text-[#36B879]">
                      {unit === 'metric' ? `${f.weightKg} kg` : `${f.weightLb} lb`}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
                      {f.note}
                    </p>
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
