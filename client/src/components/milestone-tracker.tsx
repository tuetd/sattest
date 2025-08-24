import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Trophy, 
  Star, 
  Target, 
  Zap, 
  Calendar,
  Award,
  TrendingUp,
  CheckCircle2
} from "lucide-react";
import BadgeCelebration, { achievementTemplates } from "./badge-celebration";

interface Milestone {
  id: string;
  title: string;
  description: string;
  icon: any;
  progress: number;
  maxProgress: number;
  category: 'daily' | 'weekly' | 'achievement' | 'mastery';
  color: string;
  completed: boolean;
  reward?: string;
}

interface MilestoneTrackerProps {
  userProgress?: {
    questionsAnswered: number;
    correctAnswers: number;
    currentStreak: number;
    daysActive: number;
    algebraProgress: number;
    geometryProgress: number;
    satProgress: number;
    testsCompleted: number;
  };
}

export default function MilestoneTracker({ userProgress }: MilestoneTrackerProps) {
  const [celebrationAchievement, setCelebrationAchievement] = useState<any>(null);
  const [completedMilestones, setCompletedMilestones] = useState<Set<string>>(new Set());

  // Mock user progress if not provided
  const progress = userProgress || {
    questionsAnswered: 47,
    correctAnswers: 38,
    currentStreak: 3,
    daysActive: 5,
    algebraProgress: 87,
    geometryProgress: 72,
    satProgress: 45,
    testsCompleted: 2
  };

  const milestones: Milestone[] = [
    {
      id: 'daily-questions',
      title: 'Daily Practice',
      description: 'Answer 10 questions today',
      icon: Target,
      progress: Math.min(progress.questionsAnswered % 10, 10),
      maxProgress: 10,
      category: 'daily',
      color: 'from-blue-500 to-blue-600',
      completed: (progress.questionsAnswered % 10) >= 10,
      reward: '+50 XP'
    },
    {
      id: 'weekly-streak',
      title: 'Weekly Streak',
      description: 'Practice 7 days in a row',
      icon: Calendar,
      progress: progress.daysActive,
      maxProgress: 7,
      category: 'weekly',
      color: 'from-green-500 to-green-600',
      completed: progress.daysActive >= 7,
      reward: 'Dedication Badge'
    },
    {
      id: 'accuracy-master',
      title: 'Accuracy Master',
      description: 'Achieve 90% accuracy',
      icon: Star,
      progress: Math.round((progress.correctAnswers / progress.questionsAnswered) * 100),
      maxProgress: 90,
      category: 'achievement',
      color: 'from-yellow-500 to-orange-500',
      completed: (progress.correctAnswers / progress.questionsAnswered) >= 0.9,
      reward: 'Perfect Score Badge'
    },
    {
      id: 'algebra-mastery',
      title: 'Algebra Expert',
      description: 'Complete 90% of Algebra',
      icon: Trophy,
      progress: progress.algebraProgress,
      maxProgress: 90,
      category: 'mastery',
      color: 'from-purple-500 to-purple-600',
      completed: progress.algebraProgress >= 90,
      reward: 'Algebra Master Badge'
    },
    {
      id: 'geometry-mastery',
      title: 'Geometry Pro',
      description: 'Complete 80% of Geometry',
      icon: Award,
      progress: progress.geometryProgress,
      maxProgress: 80,
      category: 'mastery',
      color: 'from-indigo-500 to-indigo-600',
      completed: progress.geometryProgress >= 80,
      reward: 'Geometry Expert Badge'
    },
    {
      id: 'consistency',
      title: 'Consistent Learner',
      description: 'Answer 100 questions total',
      icon: TrendingUp,
      progress: progress.questionsAnswered,
      maxProgress: 100,
      category: 'achievement',
      color: 'from-pink-500 to-pink-600',
      completed: progress.questionsAnswered >= 100,
      reward: 'Practice Warrior Badge'
    }
  ];

  // Check for newly completed milestones
  useEffect(() => {
    milestones.forEach(milestone => {
      if (milestone.completed && !completedMilestones.has(milestone.id)) {
        // Find corresponding achievement
        const achievement = achievementTemplates.find(a => 
          a.name.toLowerCase().includes(milestone.title.toLowerCase().split(' ')[0]) ||
          milestone.id.includes(a.id.split('-')[0])
        );
        
        if (achievement) {
          setTimeout(() => {
            setCelebrationAchievement({
              ...achievement,
              unlocked: true,
              unlockedAt: new Date()
            });
          }, 500);
        }
        
        setCompletedMilestones(prev => new Set(Array.from(prev).concat(milestone.id)));
      }
    });
  }, [progress]);

  const MilestoneCard = ({ milestone }: { milestone: Milestone }) => {
    const IconComponent = milestone.icon;
    const progressPercentage = (milestone.progress / milestone.maxProgress) * 100;
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        whileHover={{ scale: 1.02 }}
      >
        <Card className={`relative overflow-hidden ${milestone.completed ? 'ring-2 ring-green-400' : ''}`}>
          {milestone.completed && (
            <motion.div
              className="absolute top-2 right-2 bg-green-500 rounded-full p-1"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
              <CheckCircle2 className="w-4 h-4 text-white" />
            </motion.div>
          )}
          
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg bg-gradient-to-r ${milestone.color}`}>
                <IconComponent className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-sm font-semibold text-gray-800">
                  {milestone.title}
                </CardTitle>
                <p className="text-xs text-gray-600 mt-1">
                  {milestone.description}
                </p>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="pt-0 space-y-3">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">
                  {milestone.progress} / {milestone.maxProgress}
                </span>
                <span className="text-sm font-semibold text-gray-800">
                  {Math.round(progressPercentage)}%
                </span>
              </div>
              
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Progress 
                  value={progressPercentage} 
                  className="h-2"
                />
              </motion.div>
            </div>
            
            {milestone.reward && (
              <div className="flex items-center justify-between">
                <Badge 
                  variant="secondary" 
                  className={`text-xs ${milestone.completed ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}
                >
                  <Zap className="w-3 h-3 mr-1" />
                  {milestone.reward}
                </Badge>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  const categoryOrder = ['daily', 'weekly', 'achievement', 'mastery'];
  const categorizedMilestones = categoryOrder.reduce((acc, category) => {
    acc[category] = milestones.filter(m => m.category === category);
    return acc;
  }, {} as Record<string, Milestone[]>);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Learning Milestones</h2>
        <p className="text-gray-600">Track your progress and unlock achievements</p>
      </div>

      {Object.entries(categorizedMilestones).map(([category, milestoneList]) => (
        <div key={category} className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-700 capitalize flex items-center">
            {category === 'daily' && <Target className="w-5 h-5 mr-2" />}
            {category === 'weekly' && <Calendar className="w-5 h-5 mr-2" />}
            {category === 'achievement' && <Award className="w-5 h-5 mr-2" />}
            {category === 'mastery' && <Trophy className="w-5 h-5 mr-2" />}
            {category} Goals
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {milestoneList.map(milestone => (
              <MilestoneCard key={milestone.id} milestone={milestone} />
            ))}
          </div>
        </div>
      ))}

      {celebrationAchievement && (
        <BadgeCelebration
          achievement={celebrationAchievement}
          isVisible={!!celebrationAchievement}
          onClose={() => setCelebrationAchievement(null)}
        />
      )}
    </div>
  );
}