import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  Award, 
  Star, 
  Trophy, 
  Crown, 
  Zap, 
  Target, 
  BookOpen, 
  Calculator,
  Triangle,
  Flame,
  X,
  Sparkles
} from "lucide-react";

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: any;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  category: 'practice' | 'streak' | 'mastery' | 'milestone';
  progress?: number;
  maxProgress?: number;
  unlocked?: boolean;
  unlockedAt?: Date;
}

interface BadgeCelebrationProps {
  achievement: Achievement;
  isVisible: boolean;
  onClose: () => void;
}

const rarityColors = {
  common: {
    bg: 'from-gray-400 to-gray-600',
    border: 'border-gray-400',
    glow: 'shadow-gray-400/50',
    text: 'text-gray-700'
  },
  rare: {
    bg: 'from-blue-400 to-blue-600',
    border: 'border-blue-400',
    glow: 'shadow-blue-400/50',
    text: 'text-blue-700'
  },
  epic: {
    bg: 'from-purple-400 to-purple-600',
    border: 'border-purple-400',
    glow: 'shadow-purple-400/50',
    text: 'text-purple-700'
  },
  legendary: {
    bg: 'from-yellow-400 to-orange-500',
    border: 'border-yellow-400',
    glow: 'shadow-yellow-400/50',
    text: 'text-yellow-700'
  }
};

const BadgeIcon = ({ achievement }: { achievement: Achievement }) => {
  const IconComponent = achievement.icon;
  const colors = rarityColors[achievement.rarity];
  
  return (
    <motion.div
      className={`relative w-24 h-24 rounded-full bg-gradient-to-br ${colors.bg} flex items-center justify-center border-4 ${colors.border}`}
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
      style={{
        boxShadow: `0 0 30px ${colors.glow.replace('shadow-', '').replace('/50', '')}`
      }}
    >
      <IconComponent className="w-12 h-12 text-white" />
      
      {/* Sparkle effects */}
      <motion.div
        className="absolute -top-2 -right-2"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 360]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Sparkles className="w-6 h-6 text-yellow-300" />
      </motion.div>
    </motion.div>
  );
};

const ConfettiEffect = () => {
  const confettiPieces = Array.from({ length: 50 }, (_, i) => (
    <motion.div
      key={i}
      className="absolute w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full"
      initial={{
        x: "50vw",
        y: "50vh",
        opacity: 1,
        scale: 0
      }}
      animate={{
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        opacity: 0,
        scale: 1,
        rotate: Math.random() * 360
      }}
      transition={{
        duration: 3,
        ease: "easeOut",
        delay: Math.random() * 0.5
      }}
    />
  ));

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {confettiPieces}
    </div>
  );
};

export default function BadgeCelebration({ achievement, isVisible, onClose }: BadgeCelebrationProps) {
  const [showConfetti, setShowConfetti] = useState(false);
  const colors = rarityColors[achievement.rarity];

  useEffect(() => {
    if (isVisible) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  return (
    <>
      {showConfetti && <ConfettiEffect />}
      
      <Dialog open={isVisible} onOpenChange={onClose}>
        <DialogContent className="max-w-md mx-auto bg-gradient-to-br from-white to-blue-50 border-0">
          <div className="absolute top-4 right-4">
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          <DialogHeader className="text-center space-y-4 pt-6">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Achievement Unlocked!
              </DialogTitle>
            </motion.div>
            
            <motion.div
              className="flex justify-center"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <BadgeIcon achievement={achievement} />
            </motion.div>
          </DialogHeader>

          <motion.div
            className="text-center space-y-4 pb-6"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex justify-center">
              <Badge 
                variant="secondary" 
                className={`${colors.text} bg-gradient-to-r ${colors.bg} text-white font-semibold px-3 py-1 text-sm`}
              >
                {achievement.rarity.charAt(0).toUpperCase() + achievement.rarity.slice(1)}
              </Badge>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {achievement.name}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {achievement.description}
              </p>
            </div>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <Button 
                onClick={onClose}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold px-8 py-2"
              >
                Continue Learning
              </Button>
            </motion.div>
          </motion.div>
        </DialogContent>
      </Dialog>
    </>
  );
}

// Achievement templates for different milestones
export const achievementTemplates: Achievement[] = [
  {
    id: 'first-question',
    name: 'Getting Started',
    description: 'Answered your first practice question',
    icon: BookOpen,
    rarity: 'common',
    category: 'practice'
  },
  {
    id: 'first-correct',
    name: 'First Success',
    description: 'Got your first question correct',
    icon: Target,
    rarity: 'common',
    category: 'practice'
  },
  {
    id: 'streak-5',
    name: 'On Fire',
    description: 'Answered 5 questions correctly in a row',
    icon: Flame,
    rarity: 'rare',
    category: 'streak'
  },
  {
    id: 'streak-10',
    name: 'Hot Streak',
    description: 'Answered 10 questions correctly in a row',
    icon: Zap,
    rarity: 'epic',
    category: 'streak'
  },
  {
    id: 'algebra-master',
    name: 'Algebra Master',
    description: 'Completed 90% of Algebra topics',
    icon: Calculator,
    rarity: 'epic',
    category: 'mastery'
  },
  {
    id: 'geometry-expert',
    name: 'Geometry Expert',
    description: 'Completed 90% of Geometry topics',
    icon: Triangle,
    rarity: 'epic',
    category: 'mastery'
  },
  {
    id: 'practice-warrior',
    name: 'Practice Warrior',
    description: 'Completed 100 practice questions',
    icon: Award,
    rarity: 'rare',
    category: 'milestone'
  },
  {
    id: 'perfect-score',
    name: 'Perfectionist',
    description: 'Achieved 100% on a practice test',
    icon: Star,
    rarity: 'legendary',
    category: 'milestone'
  },
  {
    id: 'champion',
    name: 'Learning Champion',
    description: 'Reached 1500+ target SAT score',
    icon: Crown,
    rarity: 'legendary',
    category: 'milestone'
  },
  {
    id: 'dedication',
    name: 'Dedicated Learner',
    description: 'Practiced for 7 days in a row',
    icon: Trophy,
    rarity: 'epic',
    category: 'streak'
  }
];