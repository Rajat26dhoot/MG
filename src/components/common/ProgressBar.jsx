import React from 'react';

const ProgressBar = ({ 
  percentage, 
  label, 
  showLabel = true, 
  size = 'md',
  color = 'blue' 
}) => {
  const clampedPercentage = Math.min(Math.max(percentage, 0), 100);
  
  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4'
  };

  const colorClasses = {
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    yellow: 'bg-yellow-500',
    red: 'bg-red-600',
    purple: 'bg-purple-600'
  };

  const getColorByPercentage = () => {
    if (clampedPercentage === 100) return 'green';
    if (clampedPercentage >= 70) return 'blue';
    if (clampedPercentage >= 40) return 'yellow';
    return 'red';
  };

  const progressColor = color === 'auto' ? getColorByPercentage() : color;

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between items-center mb-1">
          {label && (
            <span className="text-sm font-medium text-gray-700">{label}</span>
          )}
          <span className="text-sm font-semibold text-gray-900">
            {clampedPercentage.toFixed(0)}%
          </span>
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full ${sizeClasses[size]} overflow-hidden`}>
        <div
          className={`${colorClasses[progressColor]} ${sizeClasses[size]} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${clampedPercentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;