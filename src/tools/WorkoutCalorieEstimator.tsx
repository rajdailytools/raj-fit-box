import { useState, type FormEvent } from 'react';
import {
  calculateWorkoutCalories,
  LB_TO_KG,
  WORKOUT_MET_ACTIVITIES,
  type UnitSystem,
  type WorkoutCalorieResult,
} from '../utils/calculations';
import {
  CalculatorActions,
  CalculatorInput,
  SegmentedControl,
  ValidationAlert,
} from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';

export function WorkoutCalorieEstimator() {
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [weightKg, setWeightKg] = useState('72');
  const [weightLb, setWeightLb] = useState('159');
  const [activityId, setActivityId] = useState('jogging');
  const [metValue, setMetValue] = useState('7.0');
  const [duration, setDuration] = useState('45');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<WorkoutCalorieResult | null>(() =>
    calculateWorkoutCalories(72, 7.0, 45)
  );

  const handleActivityChange = (nextId: string) => {
    setActivityId(nextId);
    const found = WORKOUT_MET_ACTIVITIES.find((a) => a.id === nextId);
    if (found && nextId !== 'custom') {
      setMetValue(String(found.met));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const wKg = unit === 'metric' ? parseFloat(weightKg) : parseFloat(weightLb) * LB_TO_KG;
      setResult(calculateWorkoutCalories(wKg, parseFloat(metValue), parseFloat(duration)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Please check your workout inputs.');
      setResult(null);
    }
  };

  const handleReset = () => {
    setError(null);
    setWeightKg('72');
    setWeightLb('159');
    setActivityId('jogging');
    setMetValue('7.0');
    setDuration('45');
    setResult(null);
  };

  const selectedActivity = WORKOUT_MET_ACTIVITIES.find((a) => a.id === activityId);
  const copyText = result
    ? `RajFitBox Workout Calorie Estimate: ~${result.totalCalories} kcal (${selectedActivity?.label ?? 'Workout'} · MET ${result.met} · ${result.durationMinutes} min)`
    : '';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-5" noValidate>
        <SegmentedControl<UnitSystem>
          label="Body Weight Unit"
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
            id="wc-weight-kg"
            label="Body Weight"
            value={weightKg}
            onChange={setWeightKg}
            unit="kg"
            min={20}
            max={350}
          />
        ) : (
          <CalculatorInput
            id="wc-weight-lb"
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
            htmlFor="wc-activity"
            className="block text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]"
          >
            Activity Type (Compendium MET Values)
          </label>
          <select
            id="wc-activity"
            value={activityId}
            onChange={(e) => handleActivityChange(e.target.value)}
            className="h-11 w-full rounded-xl border border-[#E4EDE6] bg-white px-3.5 text-sm text-[#202B25] focus:border-[#16834A] focus:outline-none dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] dark:focus:border-[#36B879]"
          >
            {WORKOUT_MET_ACTIVITIES.map((act) => (
              <option key={act.id} value={act.id}>
                {act.label} — {act.met} METs
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <CalculatorInput
            id="wc-duration"
            label="Workout Duration"
            value={duration}
            onChange={setDuration}
            unit="min"
            min={1}
            max={720}
            step={1}
          />
          <CalculatorInput
            id="wc-met"
            label="MET Intensity Value"
            value={metValue}
            onChange={(val) => {
              setMetValue(val);
              setActivityId('custom');
            }}
            unit="MET"
            min={0.9}
            max={25}
            step={0.1}
            helperText="Auto-filled from activity or customize directly."
          />
        </div>

        <ValidationAlert message={error} />
        <CalculatorActions calculateLabel="Estimate Calories Burned" onReset={handleReset} />
      </form>

      <div className="lg:col-span-6">
        <ResultPanel
          title="Estimated Workout Energy Burn"
          primaryValue={result ? result.totalCalories.toLocaleString() : '--'}
          primaryUnit="kcal"
          statusLabel={
            result ? `MET ${result.met} · ${result.durationMinutes} minutes` : undefined
          }
          statusTone="optimal"
          summary="Actual calorie expenditure varies significantly based on true movement intensity, rest breaks, conditioning level, and body composition."
          metrics={
            result
              ? [
                  {
                    label: 'Burn Rate per Minute',
                    value: `${result.caloriesPerMinute} kcal/min`,
                    subtext: '(MET × 3.5 × weight kg) ÷ 200',
                  },
                  {
                    label: 'Hourly Equivalent',
                    value: `${result.caloriesPerHour.toLocaleString()} kcal/hr`,
                    subtext: 'At sustained average intensity',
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
