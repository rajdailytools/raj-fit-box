import { useState, type FormEvent } from 'react';
import { calculateOneRepMax, type OneRepMaxResult } from '../utils/calculations';
import {
  CalculatorActions,
  CalculatorInput,
  SegmentedControl,
  ValidationAlert,
} from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';

export function OneRepMaxCalculator() {
  const [unit, setUnit] = useState<'kg' | 'lb'>('kg');
  const [weight, setWeight] = useState('80');
  const [reps, setReps] = useState('6');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<OneRepMaxResult | null>(() =>
    calculateOneRepMax(80, 6, 'kg')
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      setResult(calculateOneRepMax(parseFloat(weight), parseInt(reps, 10), unit));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Please enter a valid lifted weight and reps.');
      setResult(null);
    }
  };

  const handleReset = () => {
    setError(null);
    setWeight(unit === 'kg' ? '80' : '175');
    setReps('6');
    setResult(null);
  };

  const copyText = result
    ? `RajFitBox Estimated 1RM (Epley): ${result.epley} ${result.unit} | Brzycki: ${result.brzycki} ${result.unit} | 85% Load: ${result.percentages[2]?.weight} ${result.unit}`
    : '';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="lg:col-span-5 space-y-5" noValidate>
        <SegmentedControl<'kg' | 'lb'>
          label="Weight Unit"
          value={unit}
          onChange={(next) => {
            setUnit(next);
            setError(null);
          }}
          options={[
            { value: 'kg', label: 'Kilograms (kg)' },
            { value: 'lb', label: 'Pounds (lb)' },
          ]}
        />

        <CalculatorInput
          id="orm-weight"
          label="Weight Lifted"
          value={weight}
          onChange={setWeight}
          unit={unit}
          min={1}
          max={1500}
          helperText="Enter the total weight lifted with clean technique."
        />

        <CalculatorInput
          id="orm-reps"
          label="Repetitions Completed"
          value={reps}
          onChange={setReps}
          unit="reps"
          min={1}
          max={30}
          step={1}
          helperText="Estimates are generally most consistent between 2 and 10 reps."
        />

        <ValidationAlert message={error} />
        <CalculatorActions calculateLabel="Estimate 1RM" onReset={handleReset} />

        <p className="rounded-xl bg-[#F3FAF5] px-4 py-3 text-xs leading-relaxed text-[#68776D] dark:bg-[#0D1510] dark:text-[#9CB0A4]">
          Safety Note: This output is a mathematical estimate for training percentages—not a recommendation to attempt a
          true maximal single-rep lift. Always warm up properly and use safety bars or a qualified spotter.
        </p>
      </form>

      <div className="lg:col-span-7">
        <ResultPanel
          title="Estimated One-Rep Max (Epley Formula)"
          primaryValue={result ? result.epley.toFixed(1) : '--'}
          primaryUnit={result?.unit ?? unit}
          statusLabel="Submaximal Strength Estimate"
          statusTone="optimal"
          metrics={
            result
              ? [
                  {
                    label: 'Brzycki Formula',
                    value: `${result.brzycki.toFixed(1)} ${result.unit}`,
                    subtext: 'Alternative linear estimate',
                  },
                  {
                    label: 'Lombardi Formula',
                    value: `${result.lombardi.toFixed(1)} ${result.unit}`,
                    subtext: 'Power-law comparison',
                  },
                ]
              : []
          }
          copyText={copyText}
          hasResult={Boolean(result)}
        >
          {result && (
            <div>
              <p className="text-xs font-semibold text-[#202B25] dark:text-[#ECF5F0]">
                Training Percentage Load Table (Based on Epley 1RM)
              </p>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#DCECE1] text-xs text-[#68776D] dark:border-[#22352A] dark:text-[#9CB0A4]">
                      <th className="py-2 font-semibold">% of 1RM</th>
                      <th className="py-2 font-semibold">Estimated Load</th>
                      <th className="py-2 font-semibold text-right">Typical Rep Zone</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCECE1]/60 dark:divide-[#22352A]">
                    {result.percentages.map((row) => (
                      <tr key={row.percent}>
                        <td className="font-numeric py-2 font-semibold text-[#16834A] dark:text-[#36B879]">
                          {row.percent}%
                        </td>
                        <td className="font-numeric py-2 font-bold text-[#202B25] dark:text-[#ECF5F0]">
                          {row.weight.toFixed(1)} {result.unit}
                        </td>
                        <td className="py-2 text-right text-xs text-[#68776D] dark:text-[#9CB0A4]">
                          {row.typicalReps}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </ResultPanel>
      </div>
    </div>
  );
}
