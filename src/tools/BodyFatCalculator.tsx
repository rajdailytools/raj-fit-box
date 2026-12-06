import { useState, type FormEvent } from 'react';
import {
  calculateBodyFatNavy,
  IN_TO_CM,
  KG_TO_LB,
  LB_TO_KG,
  roundTo,
  type BodyFatResult,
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

export function BodyFatCalculator() {
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [sex, setSex] = useState<SexParameter>('male');
  const [height, setHeight] = useState('178');
  const [waist, setWaist] = useState('84');
  const [neck, setNeck] = useState('38');
  const [hip, setHip] = useState('96');
  const [weight, setWeight] = useState('75');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BodyFatResult | null>(() =>
    calculateBodyFatNavy({
      sex: 'male',
      heightCm: 178,
      waistCm: 84,
      neckCm: 38,
      weightKg: 75,
    })
  );

  const handleUnitChange = (next: UnitSystem) => {
    if (next === unit) return;
    setUnit(next);
    setError(null);
    if (next === 'imperial') {
      setHeight('70');
      setWaist('33');
      setNeck('15');
      setHip('38');
      setWeight('165');
    } else {
      setHeight('178');
      setWaist('84');
      setNeck('38');
      setHip('96');
      setWeight('75');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const factor = unit === 'metric' ? 1 : IN_TO_CM;
      const hCm = parseFloat(height) * factor;
      const wCm = parseFloat(waist) * factor;
      const nCm = parseFloat(neck) * factor;
      const hipCm = sex === 'female' ? parseFloat(hip) * factor : undefined;
      const weightTrim = weight.trim();
      const weightKg =
        weightTrim !== ''
          ? unit === 'metric'
            ? parseFloat(weightTrim)
            : parseFloat(weightTrim) * LB_TO_KG
          : undefined;

      setResult(
        calculateBodyFatNavy({
          sex,
          heightCm: hCm,
          waistCm: wCm,
          neckCm: nCm,
          hipCm,
          weightKg,
        })
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Please check your tape measurements.');
      setResult(null);
    }
  };

  const handleReset = () => {
    setError(null);
    if (unit === 'metric') {
      setHeight('178');
      setWaist('84');
      setNeck('38');
      setHip('96');
      setWeight('75');
    } else {
      setHeight('70');
      setWaist('33');
      setNeck('15');
      setHip('38');
      setWeight('165');
    }
    setResult(null);
  };

  const lenUnit = unit === 'metric' ? 'cm' : 'in';
  const weightUnit = unit === 'metric' ? 'kg' : 'lb';

  const formatMass = (kg?: number) => {
    if (kg === undefined) return '--';
    return unit === 'metric' ? `${kg} kg` : `${roundTo(kg * KG_TO_LB, 1)} lb`;
  };

  const copyText = result
    ? `RajFitBox Body Fat Estimate (U.S. Navy Method): ${result.bodyFatPercent}% (${result.category})${
        result.leanMassKg ? ` | Lean Mass: ${formatMass(result.leanMassKg)} · Fat Mass: ${formatMass(result.fatMassKg)}` : ''
      }`
    : '';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-5" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SegmentedControl<UnitSystem>
            label="Measurement Units"
            value={unit}
            onChange={handleUnitChange}
            options={[
              { value: 'metric', label: 'Metric (cm)' },
              { value: 'imperial', label: 'Imperial (in)' },
            ]}
          />
          <SegmentedControl<SexParameter>
            label="U.S. Navy Equation"
            value={sex}
            onChange={(next) => {
              setSex(next);
              setError(null);
            }}
            options={[
              { value: 'male', label: 'Male' },
              { value: 'female', label: 'Female (+Hip)' },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <CalculatorInput
            id="bf-height"
            label="Height"
            value={height}
            onChange={setHeight}
            unit={lenUnit}
            helperText={unit === 'imperial' ? 'Enter total height in inches (e.g., 5\'10" = 70 in)' : undefined}
          />
          <CalculatorInput
            id="bf-neck"
            label="Neck Circumference"
            value={neck}
            onChange={setNeck}
            unit={lenUnit}
            helperText="Measured horizontally just below the larynx."
          />
          <CalculatorInput
            id="bf-waist"
            label="Waist Circumference"
            value={waist}
            onChange={setWaist}
            unit={lenUnit}
            helperText={sex === 'male' ? 'Measured horizontally at navel level.' : 'Measured at narrowest waist point.'}
          />
          {sex === 'female' ? (
            <CalculatorInput
              id="bf-hip"
              label="Hip Circumference"
              value={hip}
              onChange={setHip}
              unit={lenUnit}
              helperText="Measured horizontally at the widest point."
            />
          ) : (
            <CalculatorInput
              id="bf-weight"
              label="Body Weight"
              value={weight}
              onChange={setWeight}
              unit={weightUnit}
              optional
              required={false}
              helperText="Adds lean mass & fat mass estimates."
            />
          )}
        </div>

        {sex === 'female' && (
          <CalculatorInput
            id="bf-weight-f"
            label="Body Weight"
            value={weight}
            onChange={setWeight}
            unit={weightUnit}
            optional
            required={false}
            helperText="Optional: adds lean body mass & fat mass estimates."
          />
        )}

        <ValidationAlert message={error} />
        <CalculatorActions calculateLabel="Estimate Body Fat" onReset={handleReset} />
      </form>

      <div className="lg:col-span-6">
        <ResultPanel
          title="Estimated Body Fat Percentage"
          primaryValue={result ? `${result.bodyFatPercent.toFixed(1)}%` : '--'}
          statusLabel={result ? `ACE Reference Band: ${result.category}` : undefined}
          statusTone="optimal"
          summary="Circumference equations typically carry a ±3–4% margin of error compared to clinical DEXA scans. Use consistent tape placement to track trends over time."
          metrics={
            result
              ? [
                  {
                    label: 'Method Used',
                    value: 'U.S. Navy (Hodgdon-Beckett)',
                    subtext: sex === 'female' ? 'Height, neck, waist & hip' : 'Height, neck & waist',
                  },
                  {
                    label: 'Estimated Lean Mass',
                    value: formatMass(result.leanMassKg),
                    subtext: result.leanMassKg ? 'Muscle, bone, organs & water' : 'Add weight to calculate',
                  },
                  ...(result.fatMassKg !== undefined
                    ? [
                        {
                          label: 'Estimated Fat Mass',
                          value: formatMass(result.fatMassKg),
                          subtext: 'Weight × estimated body fat %',
                        },
                      ]
                    : []),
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
