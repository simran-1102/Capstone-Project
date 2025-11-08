import { Badge } from '@/components/ui/badge';
import { ShieldCheck, Scale, CircleDot } from 'lucide-react';
import type { Article } from '@/lib/types';

interface ScoreBadgeProps {
  bias: Article['bias'];
  credibilityScore: number;
}

export function ScoreBadge({ bias, credibilityScore }: ScoreBadgeProps) {
  const getBiasStyle = () => {
    switch (bias) {
      case 'left':
        return {
          color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
          icon: <Scale className="h-3 w-3 -rotate-6" />,
          label: 'Left',
        };
      case 'center':
        return {
          color: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
          icon: <Scale className="h-3 w-3" />,
          label: 'Center',
        };
      case 'right':
        return {
          color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
          icon: <Scale className="h-3 w-3 rotate-6" />,
          label: 'Right',
        };
    }
  };

  const getCredibilityStyle = () => {
    if (credibilityScore > 75) {
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
    }
    if (credibilityScore > 60) {
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
    }
    return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
  };

  const biasStyle = getBiasStyle();
  const credibilityStyle = getCredibilityStyle();

  return (
    <div className="flex flex-wrap gap-2">
      <Badge
        variant="outline"
        className={`flex items-center gap-1 border-0 ${biasStyle.color}`}
      >
        {biasStyle.icon}
        <span className="text-xs">{biasStyle.label} Bias</span>
      </Badge>
      <Badge
        variant="outline"
        className={`flex items-center gap-1 border-0 ${credibilityStyle}`}
      >
        <ShieldCheck className="h-3 w-3" />
        <span className="text-xs">{credibilityScore} Credibility</span>
      </Badge>
    </div>
  );
}
