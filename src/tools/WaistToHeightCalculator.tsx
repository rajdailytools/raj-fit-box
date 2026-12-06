import { useState, type FormEvent } from 'react';
import {
  calculateWaistToHeight,
  IN_TO_CM,
  type UnitSystem,
  type WaistToHeightResult,
} from '../utils/calculations';
import {
  CalculatorActions,
  CalculatorInput,
  SegmentedControl,
  ValidationAlert,
} from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';

export function WaistToHeightCalculator() {
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [waist, setWaist] = useState('80');
  const [height, setHeight] = useState('175');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<WaistToHeightResult | null>(() =>
    calculateWaistToHeight(80, 175)
  );

  const handleUnitChange = (next: UnitSystem) => {
    if (next === unit) return;
    setUnit(next);
    setError(null);
    if (next === 'imperial') {
      setWaist('31.5');
      setHeight('69');
    } else {
      setWaist('80');
      setHeight('175');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const factor = unit === 'metric' ? 1 : IN_TO_CM;
      setResult(calculateWaistToHeight(parseFloat(waist) * factor, parseFloat(height) * factor));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Please enter valid measurements.');
      setResult(null);
    }
  };

  const handleReset = () => {
    setError(null);
    if (unit === 'metric') {
      setWaist('80');
      setHeight('175');
    } else {
      setWaist('31.5');
      setHeight('69');
    }
    setResult(null);
  };

  const lenUnit = unit === 'metric' ? 'cm' : 'in';
  const copyText = result
    ? `RajFitBox Waist-to-Height Ratio: ${result.ratio.toFixed(2)} (${result.percentOfHeight}% of height · ${result.category})`
    : '';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-5" noValidate>
        <SegmentedControl<UnitSystem>
          label="Measurement Units"
          value={unit}
          onChange={handleUnitChange}
          options={[
            { value: 'metric', label: 'Centimetres (cm)' },
            { value: 'imperial', label: 'Inches (in)' },
          ]}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <CalculatorInput
            id="whtr-waist"
            label="Waist Circumference"
            value={waist}
            onChange={setWaist}
            unit={lenUnit}
            helperText="Measured midway between lowest rib and hip crest."
          />
          <CalculatorInput
            id="whtr-height"
            label="Height"
            value={height}
            onChange={setHeight}
            unit={lenUnit}
            helperText={unit === 'imperial' ? 'Enter total height in inches (e.g. 5\'9" = 69 in).' : 'Standing height in cm.'}
          />
        </div>

        <ValidationAlert message={error} />
        <CalculatorActions calculateLabel="Calculate Ratio" onReset={handleReset} />
      </form>

      <div className="lg:col-span-6">
        <ResultPanel
          title="Waist-to-Height Ratio (WHtR)"
          primaryValue={result ? result.ratio.toFixed(2) : '--'}
          statusLabel={result?.category}
          statusTone={result?.tone}
          summary={result?.guidance}
          metrics={
            result
              ? [
                  {
                    label: 'Waist as % of Height',
                    value: `${result.percentOfHeight}%`,
                    subtext: 'General benchmark: below 50%',
                  },
                  {
                    label: 'Reference Thresholds',
                    value: '<0.40 · 0.40–0.49 · 0.50–0.59 · ≥0.60',
                    subtext: 'Non-diagnostic screening bands',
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
