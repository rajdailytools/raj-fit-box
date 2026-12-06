import { useState, type FormEvent } from 'react';
import {
  ACTIVITY_MULTIPLIERS,
  calculateDailyCalories,
  feetInchesToCm,
  LB_TO_KG,
  type ActivityLevelId,
  type CalorieResult,
  type GoalPace,
  type SexParameter,
  type UnitSystem,
  type WeightGoal,
} from '../utils/calculations';
import {
  CalculatorActions,
  CalculatorInput,
  SegmentedControl,
  ValidationAlert,
} from '../components/CalculatorInput';
import { ResultPanel } from '../components/ResultPanel';

export function CalorieCalculator() {
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [sex, setSex] = useState<SexParameter>('male');
  const [age, setAge] = useState('28');
  const [heightCm, setHeightCm] = useState('175');
  const [heightFt, setHeightFt] = useState('5');
  const [heightIn, setHeightIn] = useState('9');
  const [weightKg, setWeightKg] = useState('74');
  const [weightLb, setWeightLb] = useState('163');
  const [activityId, setActivityId] = useState<ActivityLevelId>('moderate');
  const [goal, setGoal] = useState<WeightGoal>('maintain');
  const [pace, setPace] = useState<GoalPace>('moderate');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CalorieResult | null>(() =>
    calculateDailyCalories(74, 175, 28, 'male', 'moderate', 'maintain', 'moderate')
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const hCm =
        unit === 'metric'
          ? parseFloat(heightCm)
          : feetInchesToCm(parseFloat(heightFt || '0'), parseFloat(heightIn || '0'));
      const wKg = unit === 'metric' ? parseFloat(weightKg) : parseFloat(weightLb) * LB_TO_KG;
      setResult(
        calculateDailyCalories(wKg, hCm, parseFloat(age), sex, activityId, goal, pace)
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Please check your entered values.');
      setResult(null);
    }
  };

  const handleReset = () => {
    setError(null);
    setAge('28');
    setHeightCm('175');
    setHeightFt('5');
    setHeightIn('9');
    setWeightKg('74');
    setWeightLb('163');
    setActivityId('moderate');
    setGoal('maintain');
    setPace('moderate');
    setResult(null);
  };

  const copyText = result
    ? `RajFitBox Daily Calorie Estimate: ${result.targetCalories.toLocaleString()} kcal/day (${result.goalLabel}) | Maintenance TDEE: ${result.tdee.toLocaleString()} kcal | BMR: ${result.bmr.toLocaleString()} kcal`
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
              { value: 'male', label: 'Male' },
              { value: 'female', label: 'Female' },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <CalculatorInput
            id="cal-age"
            label="Age"
            value={age}
            onChange={setAge}
            unit="yrs"
            min={13}
            max={110}
            step={1}
          />
          {unit === 'metric' ? (
            <>
              <CalculatorInput
                id="cal-height-cm"
                label="Height"
                value={heightCm}
                onChange={setHeightCm}
                unit="cm"
                min={90}
                max={260}
              />
              <CalculatorInput
                id="cal-weight-kg"
                label="Weight"
                value={weightKg}
                onChange={setWeightKg}
                unit="kg"
                min={20}
                max={450}
              />
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-2">
                <CalculatorInput
                  id="cal-height-ft"
                  label="Feet"
                  value={heightFt}
                  onChange={setHeightFt}
                  unit="ft"
                  min={3}
                  max={8}
                  step={1}
                />
                <CalculatorInput
                  id="cal-height-in"
                  label="Inches"
                  value={heightIn}
                  onChange={setHeightIn}
                  unit="in"
                  min={0}
                  max={11.9}
                />
              </div>
              <CalculatorInput
                id="cal-weight-lb"
                label="Weight"
                value={weightLb}
                onChange={setWeightLb}
                unit="lb"
                min={44}
                max={990}
              />
            </>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="cal-activity"
            className="block text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]"
          >
            Weekly Activity Level
          </label>
          <select
            id="cal-activity"
            value={activityId}
            onChange={(e) => setActivityId(e.target.value as ActivityLevelId)}
            className="h-11 w-full rounded-xl border border-[#E4EDE6] bg-white px-3.5 text-sm text-[#202B25] focus:border-[#16834A] focus:outline-none dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] dark:focus:border-[#36B879]"
          >
            {ACTIVITY_MULTIPLIERS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label} (×{opt.multiplier}) — {opt.description}
              </option>
            ))}
          </select>
        </div>

        <SegmentedControl<WeightGoal>
          label="Primary Goal"
          value={goal}
          onChange={setGoal}
          options={[
            { value: 'lose', label: 'Lose Weight' },
            { value: 'maintain', label: 'Maintain' },
            { value: 'gain', label: 'Gain Weight' },
          ]}
        />

        {goal !== 'maintain' && (
          <SegmentedControl<GoalPace>
            label="Adjustment Pace"
            value={pace}
            onChange={setPace}
            options={[
              { value: 'mild', label: 'Gradual (±250 kcal)' },
              { value: 'moderate', label: 'Moderate (±500 kcal)' },
            ]}
          />
        )}

        <ValidationAlert message={error} />
        <CalculatorActions calculateLabel="Calculate Calories" onReset={handleReset} />
      </form>

      <div className="lg:col-span-6">
        <ResultPanel
          title="Estimated Daily Calorie Target"
          primaryValue={result ? result.targetCalories.toLocaleString() : '--'}
          primaryUnit="kcal / day"
          statusLabel={result?.goalLabel}
          statusTone="optimal"
          summary="Individual calorie requirements vary significantly by metabolism and lifestyle. This estimate is for general informational planning and is not medical advice."
          metrics={
            result
              ? [
                  {
                    label: 'Maintenance Calories (TDEE)',
                    value: `${result.tdee.toLocaleString()} kcal`,
                    subtext: 'Estimated daily equilibrium',
                  },
                  {
                    label: 'Resting BMR',
                    value: `${result.bmr.toLocaleString()} kcal`,
                    subtext: 'Mifflin-St Jeor baseline',
                  },
                  {
                    label: 'Gradual Target (±250)',
                    value: `${result.mildTarget.toLocaleString()} kcal`,
                    subtext: 'Smaller daily change',
                  },
                  {
                    label: 'Moderate Target (±500)',
                    value: `${result.moderateTarget.toLocaleString()} kcal`,
                    subtext: 'Standard daily adjustment',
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
