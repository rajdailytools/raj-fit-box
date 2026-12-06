import { useState, type FormEvent } from 'react';
import { calculatePace, type PaceResult } from '../utils/calculations';
import {
  CalculatorActions,
  CalculatorInput,
  SegmentedControl,
  ValidationAlert,
} from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';

const RACE_PRESETS = [
  { label: '5K', distance: '5', unit: 'km' as const },
  { label: '10K', distance: '10', unit: 'km' as const },
  { label: 'Half Marathon', distance: '21.0975', unit: 'km' as const },
  { label: 'Marathon', distance: '42.195', unit: 'km' as const },
];

export function PaceCalculator() {
  const [unit, setUnit] = useState<'km' | 'mi'>('km');
  const [distance, setDistance] = useState('10');
  const [hours, setHours] = useState('0');
  const [minutes, setMinutes] = useState('50');
  const [seconds, setSeconds] = useState('0');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PaceResult | null>(() => calculatePace(10, 'km', 3000));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const h = parseFloat(hours || '0');
      const m = parseFloat(minutes || '0');
      const s = parseFloat(seconds || '0');
      if (h < 0 || m < 0 || s < 0) {
        throw new Error('Time values cannot be negative.');
      }
      const totalSeconds = h * 3600 + m * 60 + s;
      setResult(calculatePace(parseFloat(distance), unit, totalSeconds));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Please enter a valid distance and time.');
      setResult(null);
    }
  };

  const handleReset = () => {
    setError(null);
    setUnit('km');
    setDistance('10');
    setHours('0');
    setMinutes('50');
    setSeconds('0');
    setResult(null);
  };

  const copyText = result
    ? `RajFitBox Running Pace: ${result.pacePerKmFormatted} /km (${result.pacePerMileFormatted} /mi) | Average Speed: ${result.speedKmh} km/h (${result.speedMph} mph)`
    : '';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-5" noValidate>
        <div className="space-y-2">
          <p className="text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">
            Common Race Distances
          </p>
          <div className="flex flex-wrap gap-2">
            {RACE_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setUnit(preset.unit);
                  setDistance(preset.distance);
                  setError(null);
                }}
                className="rounded-xl border border-[#E4EDE6] bg-[#F3FAF5]/70 px-3.5 py-2 text-xs font-semibold text-[#202B25] hover:border-[#16834A] hover:text-[#16834A] dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] dark:hover:border-[#36B879] dark:hover:text-[#36B879] transition-colors cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <CalculatorInput
            id="pace-distance"
            label="Distance"
            value={distance}
            onChange={setDistance}
            unit={unit}
            min={0.01}
          />
          <SegmentedControl<'km' | 'mi'>
            label="Distance Unit"
            value={unit}
            onChange={setUnit}
            options={[
              { value: 'km', label: 'Kilometres' },
              { value: 'mi', label: 'Miles' },
            ]}
          />
        </div>

        <div className="space-y-1.5">
          <span className="block text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">
            Elapsed Time
          </span>
          <div className="grid grid-cols-3 gap-3">
            <CalculatorInput
              id="pace-hours"
              label="Hours"
              value={hours}
              onChange={setHours}
              unit="hr"
              min={0}
              step={1}
              required={false}
            />
            <CalculatorInput
              id="pace-minutes"
              label="Minutes"
              value={minutes}
              onChange={setMinutes}
              unit="min"
              min={0}
              step={1}
              required={false}
            />
            <CalculatorInput
              id="pace-seconds"
              label="Seconds"
              value={seconds}
              onChange={setSeconds}
              unit="sec"
              min={0}
              step={1}
              required={false}
            />
          </div>
        </div>

        <ValidationAlert message={error} />
        <CalculatorActions calculateLabel="Calculate Pace" onReset={handleReset} />
      </form>

      <div className="lg:col-span-6">
        <ResultPanel
          title="Average Running Pace"
          primaryValue={result ? result.pacePerKmFormatted : '--'}
          primaryUnit="min / km"
          statusLabel={result ? `Imperial Pace: ${result.pacePerMileFormatted} min / mile` : undefined}
          statusTone="optimal"
          metrics={
            result
              ? [
                  {
                    label: 'Average Speed (km/h)',
                    value: `${result.speedKmh} km/h`,
                    subtext: 'Metric treadmill equivalent',
                  },
                  {
                    label: 'Average Speed (mph)',
                    value: `${result.speedMph} mph`,
                    subtext: 'Imperial treadmill equivalent',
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
                Constant-Pace Estimated Finish Times
              </p>
              <div className="mt-3 space-y-2">
                {result.projections.map((row) => (
                  <div
                    key={row.distanceLabel}
                    className="flex items-center justify-between border-b border-[#DCECE1]/70 pb-1.5 text-sm last:border-none last:pb-0 dark:border-[#22352A]"
                  >
                    <span className="text-[#68776D] dark:text-[#9CB0A4]">{row.distanceLabel}</span>
                    <span className="font-numeric font-bold text-[#202B25] dark:text-[#ECF5F0]">
                      {row.timeFormatted}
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
