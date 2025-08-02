import { cn } from "@/lib/utils";

interface ProgressBarProps {
  progress: number;
  className?: string;
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "success" | "warning";
}

export default function ProgressBar({ 
  progress, 
  className,
  showLabel = false,
  size = "md",
  variant = "default"
}: ProgressBarProps) {
  const clampedProgress = Math.min(Math.max(progress, 0), 100);
  
  const sizeClasses = {
    sm: "h-1",
    md: "h-2", 
    lg: "h-3"
  };

  const variantClasses = {
    default: "bg-edu-blue",
    success: "bg-edu-success",
    warning: "bg-edu-warning"
  };

  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-edu-gray-600">Progress</span>
          <span className="text-sm text-edu-blue font-semibold">{clampedProgress}%</span>
        </div>
      )}
      <div className={cn(
        "w-full bg-edu-gray-100 rounded-full overflow-hidden",
        sizeClasses[size]
      )}>
        <div 
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out progress-fill",
            variantClasses[variant]
          )}
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
    </div>
  );
}
