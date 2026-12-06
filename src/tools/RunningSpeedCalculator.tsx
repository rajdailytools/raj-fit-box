import { useState, type FormEvent } from 'react';
import { calculateRunningSpeed, type RunningSpeedResult } from '../utils/calculations';
import {
  CalculatorActions,
  CalculatorInput,
  SegmentedControl,
  ValidationAlert,
} from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';

export function RunningSpeedCalculator() {
  const [unit, setUnit] = useState<'km' | 'mi' | 'm'>('km');
  const [distance, setDistance] = useState('5');
  const [hours, setHours] = useState('0');
  const [minutes, setMinutes] = useState('25');
  const [seconds, setSeconds] = useState('0');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RunningSpeedResult | null>(() =>
    calculateRunningSpeed(5, 'km', 1500)
  );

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
      setResult(calculateRunningSpeed(parseFloat(distance), unit, totalSeconds));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Please enter a valid distance and time.');
      setResult(null);
    }
  };

  const handleReset = () => {
    setError(null);
    setUnit('km');
    setDistance('5');
    setHours('0');
    setMinutes('25');
    setSeconds('0');
    setResult(null);
  };

  const copyText = result
    ? `RajFitBox Running Speed: ${result.kmh} km/h (${result.mph} mph | ${result.metersPerSecond} m/s) · Pace: ${result.pacePerKmFormatted} /km`
    : '';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-5" noValidate>
        <SegmentedControl<'km' | 'mi' | 'm'>
          label="Distance Unit"
          value={unit}
          onChange={setUnit}
          options={[
            { value: 'km', label: 'Kilometres (km)' },
            { value: 'mi', label: 'Miles (mi)' },
            { value: 'm', label: 'Metres (m)' },
          ]}
        />

        <CalculatorInput
          id="speed-distance"
          label="Distance Covered"
          value={distance}
          onChange={setDistance}
          unit={unit}
          min={0.01}
        />

        <div className="space-y-1.5">
          <span className="block text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">
            Run Duration
          </span>
          <div className="grid grid-cols-3 gap-3">
            <CalculatorInput
              id="speed-hours"
              label="Hours"
              value={hours}
              onChange={setHours}
              unit="hr"
              min={0}
              step={1}
              required={false}
            />
            <CalculatorInput
              id="speed-minutes"
              label="Minutes"
              value={minutes}
              onChange={setMinutes}
              unit="min"
              min={0}
              step={1}
              required={false}
            />
            <CalculatorInput
              id="speed-seconds"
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
        <CalculatorActions calculateLabel="Calculate Speed" onReset={handleReset} />
      </form>

      <div className="lg:col-span-6">
        <ResultPanel
          title="Average Running Speed"
          primaryValue={result ? result.kmh.toFixed(2) : '--'}
          primaryUnit="km / h"
          statusLabel={result ? `Imperial Speed: ${result.mph.toFixed(2)} mph` : undefined}
          statusTone="optimal"
          summary="Ideal for matching outdoor run averages to treadmill speed settings or comparing track sprint splits."
          metrics={
            result
              ? [
                  {
                    label: 'Miles per Hour',
                    value: `${result.mph.toFixed(2)} mph`,
                    subtext: 'Imperial treadmill belt speed',
                  },
                  {
                    label: 'Metres per Second',
                    value: `${result.metersPerSecond.toFixed(2)} m/s`,
                    subtext: 'Track & sprint velocity',
                  },
                  {
                    label: 'Equivalent Pace (/km)',
                    value: `${result.pacePerKmFormatted} /km`,
                    subtext: 'Minutes per kilometre',
                  },
                  {
                    label: 'Equivalent Pace (/mi)',
                    value: `${result.pacePerMileFormatted} /mi`,
                    subtext: 'Minutes per mile',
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
