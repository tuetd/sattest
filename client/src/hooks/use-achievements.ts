import { useState, useEffect } from "react";
import { achievementTemplates } from "@/components/badge-celebration";

interface UserStats {
  questionsAnswered: number;
  correctAnswers: number;
  currentStreak: number;
  longestStreak: number;
  testsCompleted: number;
  perfectScores: number;
  daysActive: number;
  algebraProgress: number;
  geometryProgress: number;
  satProgress: number;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: any;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  category: 'practice' | 'streak' | 'mastery' | 'milestone';
  unlocked: boolean;
  unlockedAt?: Date;
  progress?: number;
  maxProgress?: number;
}

export function useAchievements() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [newAchievements, setNewAchievements] = useState<Achievement[]>([]);

  // Mock user stats - in real app, this would come from API
  const userStats: UserStats = {
    questionsAnswered: 47,
    correctAnswers: 38,
    currentStreak: 3,
    longestStreak: 8,
    testsCompleted: 2,
    perfectScores: 0,
    daysActive: 5,
    algebraProgress: 87,
    geometryProgress: 72,
    satProgress: 45
  };

  const checkAchievements = (stats: UserStats) => {
    const newUnlocked: Achievement[] = [];
    
    achievementTemplates.forEach(template => {
      const currentAchievement = achievements.find(a => a.id === template.id);
      
      if (!currentAchievement?.unlocked) {
        let shouldUnlock = false;
        
        switch (template.id) {
          case 'first-question':
            shouldUnlock = stats.questionsAnswered >= 1;
            break;
          case 'first-correct':
            shouldUnlock = stats.correctAnswers >= 1;
            break;
          case 'streak-5':
            shouldUnlock = stats.longestStreak >= 5;
            break;
          case 'streak-10':
            shouldUnlock = stats.longestStreak >= 10;
            break;
          case 'algebra-master':
            shouldUnlock = stats.algebraProgress >= 90;
            break;
          case 'geometry-expert':
            shouldUnlock = stats.geometryProgress >= 90;
            break;
          case 'practice-warrior':
            shouldUnlock = stats.questionsAnswered >= 100;
            break;
          case 'perfect-score':
            shouldUnlock = stats.perfectScores >= 1;
            break;
          case 'champion':
            shouldUnlock = stats.satProgress >= 90; // Assuming 90% progress means 1500+ score
            break;
          case 'dedication':
            shouldUnlock = stats.daysActive >= 7;
            break;
        }
        
        if (shouldUnlock) {
          const newAchievement: Achievement = {
            ...template,
            unlocked: true,
            unlockedAt: new Date()
          };
          newUnlocked.push(newAchievement);
        }
      }
    });
    
    return newUnlocked;
  };

  const updateProgress = (newStats: UserStats) => {
    const newlyUnlocked = checkAchievements(newStats);
    
    if (newlyUnlocked.length > 0) {
      setNewAchievements(newlyUnlocked);
      setAchievements(prev => {
        const updated = [...prev];
        newlyUnlocked.forEach(newAch => {
          const index = updated.findIndex(a => a.id === newAch.id);
          if (index >= 0) {
            updated[index] = newAch;
          } else {
            updated.push(newAch);
          }
        });
        return updated;
      });
    }
  };

  const dismissNewAchievements = () => {
    setNewAchievements([]);
  };

  const getAchievementsByCategory = (category: string) => {
    if (category === 'all') return achievements;
    return achievements.filter(a => a.category === category);
  };

  const getUnlockedCount = () => achievements.filter(a => a.unlocked).length;
  
  const getTotalCount = () => achievementTemplates.length;

  const getRarityCount = (rarity: 'common' | 'rare' | 'epic' | 'legendary') => {
    return achievements.filter(a => a.rarity === rarity && a.unlocked).length;
  };

  // Initialize achievements on first load
  useEffect(() => {
    const initialAchievements: Achievement[] = achievementTemplates.map(template => ({
      ...template,
      unlocked: false
    }));
    
    // Check which achievements should already be unlocked based on current stats
    const initiallyUnlocked = checkAchievements(userStats);
    initiallyUnlocked.forEach(unlocked => {
      const index = initialAchievements.findIndex(a => a.id === unlocked.id);
      if (index >= 0) {
        initialAchievements[index] = unlocked;
      }
    });
    
    setAchievements(initialAchievements);
  }, []);

  return {
    achievements,
    newAchievements,
    userStats,
    updateProgress,
    dismissNewAchievements,
    getAchievementsByCategory,
    getUnlockedCount,
    getTotalCount,
    getRarityCount
  };
}