// src/components/ui/ProgressBar.js

export default function ProgressBar({ 
  value, 
  max = 100, 
  variant = 'default',
  size = 'md',
  showLabel = false,
  className = '' 
}) {
  const percentage = Math.min((value / max) * 100, 100);

  const variants = {
    default: "bg-purple-500",
    success: "bg-green-500",
    warning: "bg-yellow-500",
    danger: "bg-red-500",
    gradient: "bg-gradient-to-r from-purple-500 to-blue-500"
  };

  const sizes = {
    sm: "h-1",
    md: "h-2",
    lg: "h-3"
  };

  // Change color based on fill percentage
  const getAutoColor = () => {
    if (percentage >= 90) return "bg-red-500";
    if (percentage >= 70) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <div className={className}>
      <div className={`w-full bg-gray-700 rounded-full overflow-hidden ${sizes[size]}`}>
        <div
          className={`${variant === 'auto' ? getAutoColor() : variants[variant]} ${sizes[size]} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between mt-1 text-xs text-gray-400">
          <span>{value.toLocaleString()}</span>
          <span>{max.toLocaleString()}</span>
        </div>
      )}
    </div>
  );
}