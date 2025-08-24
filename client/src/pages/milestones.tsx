import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import MilestoneTracker from "@/components/milestone-tracker";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Trophy, 
  Star, 
  Crown, 
  Award,
  Zap,
  TrendingUp,
  Calendar,
  Target,
  BarChart3
} from "lucide-react";
import { achievementTemplates } from "@/components/badge-celebration";

export default function Milestones() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Mock user achievement data
  const userAchievements = [
    { ...achievementTemplates[0], unlocked: true, unlockedAt: new Date('2024-01-15') },
    { ...achievementTemplates[1], unlocked: true, unlockedAt: new Date('2024-01-15') },
    { ...achievementTemplates[2], unlocked: true, unlockedAt: new Date('2024-01-16') },
    { ...achievementTemplates[6], unlocked: true, unlockedAt: new Date('2024-01-18') },
    ...achievementTemplates.slice(3).map(achievement => ({ ...achievement, unlocked: false }))
  ];

  const categories = [
    { id: "all", name: "All", icon: Trophy },
    { id: "practice", name: "Practice", icon: Target },
    { id: "streak", name: "Streaks", icon: Zap },
    { id: "mastery", name: "Mastery", icon: Star },
    { id: "milestone", name: "Milestones", icon: Award }
  ];

  const rarityStats = {
    common: userAchievements.filter(a => a.rarity === 'common' && a.unlocked).length,
    rare: userAchievements.filter(a => a.rarity === 'rare' && a.unlocked).length,
    epic: userAchievements.filter(a => a.rarity === 'epic' && a.unlocked).length,
    legendary: userAchievements.filter(a => a.rarity === 'legendary' && a.unlocked).length
  };

  const totalUnlocked = Object.values(rarityStats).reduce((sum, count) => sum + count, 0);

  const filteredAchievements = selectedCategory === "all" 
    ? userAchievements 
    : userAchievements.filter(a => a.category === selectedCategory);

  const rarityColors = {
    common: 'bg-gray-100 text-gray-700 border-gray-300',
    rare: 'bg-blue-100 text-blue-700 border-blue-300',
    epic: 'bg-purple-100 text-purple-700 border-purple-300',
    legendary: 'bg-yellow-100 text-yellow-700 border-yellow-300'
  };

  const AchievementCard = ({ achievement }: { achievement: any }) => {
    const IconComponent = achievement.icon;
    const isUnlocked = achievement.unlocked;
    
    return (
      <Card className={`relative overflow-hidden transition-all duration-300 hover:scale-105 ${
        isUnlocked ? 'bg-white' : 'bg-gray-50 opacity-60'
      }`}>
        {isUnlocked && (
          <div className="absolute top-2 right-2">
            <Badge className="bg-green-500 text-white">
              Unlocked
            </Badge>
          </div>
        )}
        
        <CardHeader className="text-center space-y-4">
          <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center ${
            isUnlocked 
              ? `bg-gradient-to-br ${achievement.rarity === 'common' ? 'from-gray-400 to-gray-600' : 
                  achievement.rarity === 'rare' ? 'from-blue-400 to-blue-600' :
                  achievement.rarity === 'epic' ? 'from-purple-400 to-purple-600' :
                  'from-yellow-400 to-orange-500'}`
              : 'bg-gray-300'
          }`}>
            <IconComponent className={`w-8 h-8 ${isUnlocked ? 'text-white' : 'text-gray-500'}`} />
          </div>
          
          <div>
            <CardTitle className={`text-lg ${isUnlocked ? 'text-gray-800' : 'text-gray-500'}`}>
              {achievement.name}
            </CardTitle>
            <Badge 
              variant="outline" 
              className={`mt-2 ${rarityColors[achievement.rarity as keyof typeof rarityColors]}`}
            >
              {achievement.rarity.charAt(0).toUpperCase() + achievement.rarity.slice(1)}
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="text-center">
          <p className={`text-sm ${isUnlocked ? 'text-gray-600' : 'text-gray-400'}`}>
            {achievement.description}
          </p>
          
          {isUnlocked && achievement.unlockedAt && (
            <p className="text-xs text-gray-500 mt-2">
              Unlocked on {achievement.unlockedAt.toLocaleDateString()}
            </p>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Learning Milestones & Achievements</h1>
          <p className="text-xl text-gray-600">Celebrate your learning journey with gamified milestones and badges</p>
        </div>

        <Tabs defaultValue="milestones" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="milestones" className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4" />
              <span>Current Milestones</span>
            </TabsTrigger>
            <TabsTrigger value="achievements" className="flex items-center space-x-2">
              <Trophy className="w-4 h-4" />
              <span>Achievement Gallery</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="milestones" className="space-y-6">
            <MilestoneTracker />
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            {/* Achievement Stats */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-gray-800">{totalUnlocked}</div>
                  <div className="text-sm text-gray-600">Total Unlocked</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-gray-500">{rarityStats.common}</div>
                  <div className="text-sm text-gray-600">Common</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">{rarityStats.rare}</div>
                  <div className="text-sm text-gray-600">Rare</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">{rarityStats.epic}</div>
                  <div className="text-sm text-gray-600">Epic</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-yellow-600">{rarityStats.legendary}</div>
                  <div className="text-sm text-gray-600">Legendary</div>
                </CardContent>
              </Card>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category.id)}
                    className="flex items-center space-x-2"
                  >
                    <IconComponent className="w-4 h-4" />
                    <span>{category.name}</span>
                  </Button>
                );
              })}
            </div>

            {/* Achievement Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredAchievements.map((achievement) => (
                <AchievementCard key={achievement.id} achievement={achievement} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}