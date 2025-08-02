import { Badge } from "@/components/ui/badge";
import { 
  Trophy, 
  Flame, 
  Medal, 
  Award, 
  Star,
  Target,
  BookOpen,
  Clock
} from "lucide-react";
import type { Achievement } from "@shared/schema";

interface AchievementBadgeProps {
  achievement: Achievement;
  size?: "sm" | "md" | "lg";
  showDescription?: boolean;
}

const iconMap = {
  trophy: Trophy,
  fire: Flame,
  medal: Medal,
  award: Award,
  star: Star,
  target: Target,
  "book-open": BookOpen,
  clock: Clock,
};

const typeColorMap = {
  course_completion: {
    bg: "bg-edu-light-green",
    iconBg: "bg-edu-success",
    iconColor: "text-white"
  },
  streak: {
    bg: "bg-edu-light-blue", 
    iconBg: "bg-edu-blue",
    iconColor: "text-white"
  },
  quiz_master: {
    bg: "bg-orange-50",
    iconBg: "bg-edu-warning", 
    iconColor: "text-white"
  },
  first_lesson: {
    bg: "bg-purple-50",
    iconBg: "bg-purple-500",
    iconColor: "text-white"
  },
  default: {
    bg: "bg-gray-50",
    iconBg: "bg-gray-500",
    iconColor: "text-white"
  }
};

export default function AchievementBadge({ 
  achievement, 
  size = "md",
  showDescription = true 
}: AchievementBadgeProps) {
  const IconComponent = iconMap[achievement.icon as keyof typeof iconMap] || Trophy;
  const colors = typeColorMap[achievement.type as keyof typeof typeColorMap] || typeColorMap.default;
  
  const sizeClasses = {
    sm: {
      container: "p-2",
      icon: "w-6 h-6",
      iconContainer: "w-8 h-8",
      title: "text-xs",
      description: "text-xs"
    },
    md: {
      container: "p-3", 
      icon: "w-5 h-5",
      iconContainer: "w-10 h-10",
      title: "text-sm",
      description: "text-xs"
    },
    lg: {
      container: "p-4",
      icon: "w-6 h-6", 
      iconContainer: "w-12 h-12",
      title: "text-base",
      description: "text-sm"
    }
  };

  const classes = sizeClasses[size];
  
  const formatDate = (date: Date | string) => {
    const now = new Date();
    const earnedDate = new Date(date);
    const diffInHours = Math.floor((now.getTime() - earnedDate.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return "Just now";
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else if (diffInHours < 48) {
      return "Yesterday";
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  return (
    <div className={`flex items-center space-x-3 ${colors.bg} rounded-lg ${classes.container} animate-badge-bounce`}>
      <div className={`${classes.iconContainer} ${colors.iconBg} rounded-full flex items-center justify-center`}>
        <IconComponent className={`${classes.icon} ${colors.iconColor}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className={`font-semibold text-edu-gray-800 ${classes.title} truncate`}>
          {achievement.title}
        </p>
        {showDescription && (
          <p className={`text-edu-gray-600 ${classes.description} truncate`}>
            {achievement.description}
          </p>
        )}
        <p className="text-xs text-edu-gray-500 mt-1">
          {formatDate(achievement.earnedAt)}
        </p>
      </div>
      {size === "lg" && (
        <Badge variant="secondary" className="text-xs">
          +{achievement.type === "course_completion" ? "100" : "50"} XP
        </Badge>
      )}
    </div>
  );
}
