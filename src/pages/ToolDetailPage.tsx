import { useParams } from 'react-router-dom';
import { getToolBySlug } from '../data/tools';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { BmiCalculator } from '../tools/BmiCalculator';
import { BmrCalculator } from '../tools/BmrCalculator';
import { TdeeCalculator } from '../tools/TdeeCalculator';
import { CalorieCalculator } from '../tools/CalorieCalculator';
import { ProteinCalculator } from '../tools/ProteinCalculator';
import { IdealWeightCalculator } from '../tools/IdealWeightCalculator';
import { BodyFatCalculator } from '../tools/BodyFatCalculator';
import { WaterIntakeCalculator } from '../tools/WaterIntakeCalculator';
import { MacroCalculator } from '../tools/MacroCalculator';
import { WaistToHeightCalculator } from '../tools/WaistToHeightCalculator';
import { PaceCalculator } from '../tools/PaceCalculator';
import { RunningSpeedCalculator } from '../tools/RunningSpeedCalculator';
import { OneRepMaxCalculator } from '../tools/OneRepMaxCalculator';
import { WorkoutRestTimer } from '../tools/WorkoutRestTimer';
import { WorkoutCalorieEstimator } from '../tools/WorkoutCalorieEstimator';
import { NotFoundPage } from './NotFoundPage';

function renderToolCalculator(slug: string) {
  switch (slug) {
    case 'bmi-calculator':
      return <BmiCalculator />;
    case 'bmr-calculator':
      return <BmrCalculator />;
    case 'tdee-calculator':
      return <TdeeCalculator />;
    case 'calorie-calculator':
      return <CalorieCalculator />;
    case 'protein-calculator':
      return <ProteinCalculator />;
    case 'ideal-weight-calculator':
      return <IdealWeightCalculator />;
    case 'body-fat-calculator':
      return <BodyFatCalculator />;
    case 'water-intake-calculator':
      return <WaterIntakeCalculator />;
    case 'macro-calculator':
      return <MacroCalculator />;
    case 'waist-to-height-ratio':
      return <WaistToHeightCalculator />;
    case 'pace-calculator':
      return <PaceCalculator />;
    case 'running-speed-calculator':
      return <RunningSpeedCalculator />;
    case 'one-rep-max-calculator':
      return <OneRepMaxCalculator />;
    case 'workout-rest-timer':
      return <WorkoutRestTimer />;
    case 'workout-calorie-estimator':
      return <WorkoutCalorieEstimator />;
    default:
      return null;
  }
}

export function ToolDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? getToolBySlug(slug) : undefined;

  if (!tool) {
    return <NotFoundPage />;
  }

  return <ToolPageLayout tool={tool}>{renderToolCalculator(tool.slug)}</ToolPageLayout>;
}
