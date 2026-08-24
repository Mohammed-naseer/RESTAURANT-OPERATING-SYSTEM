import React from 'react';
import { FoodType } from '../../types';

interface FoodTypeBadgeProps {
  type: FoodType;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const FoodTypeBadge: React.FC<FoodTypeBadgeProps> = ({
  type,
  showText = false,
  size = 'md'
}) => {
  const sizeMap = {
    sm: 'w-3.5 h-3.5 p-0.5',
    md: 'w-4 h-4 p-0.5',
    lg: 'w-5 h-5 p-0.5'
  };

  const dotSizeMap = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-2.5 h-2.5'
  };

  if (type === 'VEG') {
    return (
      <span className="inline-flex items-center gap-1.5" title="Pure Vegetarian">
        <span className={`border-[1.5px] border-emerald-600 rounded-sm flex items-center justify-center bg-white ${sizeMap[size]}`}>
          <span className={`rounded-full bg-emerald-600 ${dotSizeMap[size]}`} />
        </span>
        {showText && <span className="text-xs font-semibold text-emerald-700">VEG</span>}
      </span>
    );
  }

  if (type === 'EGG') {
    return (
      <span className="inline-flex items-center gap-1.5" title="Contains Egg">
        <span className={`border-[1.5px] border-amber-600 rounded-sm flex items-center justify-center bg-white ${sizeMap[size]}`}>
          <span className={`rounded-full bg-amber-600 ${dotSizeMap[size]}`} />
        </span>
        {showText && <span className="text-xs font-semibold text-amber-700">EGG</span>}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5" title="Non-Vegetarian">
      <span className={`border-[1.5px] border-red-600 rounded-sm flex items-center justify-center bg-white ${sizeMap[size]}`}>
        <span className={`border-l-[4px] border-r-[4px] border-b-[6px] border-l-transparent border-r-transparent border-b-red-600`} />
      </span>
      {showText && <span className="text-xs font-semibold text-red-700">NON-VEG</span>}
    </span>
  );
};
