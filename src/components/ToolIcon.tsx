import {
  Activity,
  Beef,
  Calculator,
  Droplets,
  Dumbbell,
  Flame,
  Gauge,
  PieChart,
  Ruler,
  Scale,
  ScanLine,
  Target,
  Timer,
  Watch,
  Zap,
} from 'lucide-react';
import type { CategoryMeta } from '../data/categories';
import type { ToolIconKey } from '../data/tools';

export function ToolIcon({
  icon,
  className = 'w-5 h-5',
}: {
  icon: ToolIconKey;
  className?: string;
}) {
  switch (icon) {
    case 'bmi':
      return <Scale className={className} aria-hidden="true" />;
    case 'bmr':
      return <Flame className={className} aria-hidden="true" />;
    case 'tdee':
      return <Activity className={className} aria-hidden="true" />;
    case 'calorie':
      return <Calculator className={className} aria-hidden="true" />;
    case 'protein':
      return <Beef className={className} aria-hidden="true" />;
    case 'ideal-weight':
      return <Target className={className} aria-hidden="true" />;
    case 'body-fat':
      return <ScanLine className={className} aria-hidden="true" />;
    case 'water':
      return <Droplets className={className} aria-hidden="true" />;
    case 'macro':
      return <PieChart className={className} aria-hidden="true" />;
    case 'waist-height':
      return <Ruler className={className} aria-hidden="true" />;
    case 'pace':
      return <Watch className={className} aria-hidden="true" />;
    case 'speed':
      return <Gauge className={className} aria-hidden="true" />;
    case 'one-rep-max':
      return <Dumbbell className={className} aria-hidden="true" />;
    case 'rest-timer':
      return <Timer className={className} aria-hidden="true" />;
    case 'workout-calories':
      return <Zap className={className} aria-hidden="true" />;
  }
}

export function CategoryIcon({
  icon,
  className = 'w-4 h-4',
}: {
  icon: CategoryMeta['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'ruler':
      return <Ruler className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'scale':
      return <Scale className={className} aria-hidden="true" />;
    case 'dumbbell':
      return <Dumbbell className={className} aria-hidden="true" />;
    case 'timer':
      return <Timer className={className} aria-hidden="true" />;
  }
}
