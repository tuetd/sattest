import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Clock, 
  Target, 
  BookOpen, 
  Trophy,
  Flame,
  Calendar,
  Calculator,
  Triangle,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Link } from "wouter";

interface DashboardData {
  stats: {
    totalHours: number;
    completedCourses: number;
    accuracy: number;
    averageScore: number;
    topicsCompleted: number;
    studyStreak: number;
  };
  goalProgress: {
    algebra: number;
    geometry: number;
    satPrep: number;
    targetScore: number;
    timeRemaining: string;
  };
  weeklyProgress: number[];
  rank: number;
  currentLevel: string;
  studyStreak: number;
}

const quickLinks = [
  {
    id: 1,
    title: "Take a Mock Test",
    description: "Challenge yourself",
    path: "/mock-tests",
    icon: Target,
    color: "bg-edu-blue text-white"
  },
  {
    id: 2,
    title: "Continue Practice",
    description: "Keep learning",
    path: "/practice",
    icon: Play,
    color: "bg-edu-green text-white"
  },
  {
    id: 3,
    title: "Review Mistakes",
    description: "Learn from errors",
    path: "/practice?filter=mistakes",
    icon: RotateCcw,
    color: "bg-edu-warning text-white"
  }
];

const upcomingTests = [
  {
    id: 1,
    name: "SAT Math Practice Test",
    subject: "Mathematics",
    date: "2024-02-15",
    daysLeft: 7
  },
  {
    id: 2,
    name: "Algebra Chapter Test",
    subject: "Algebra",
    date: "2024-02-20", 
    daysLeft: 12
  },
  {
    id: 3,
    name: "Geometry Quiz",
    subject: "Geometry",
    date: "2024-02-25",
    daysLeft: 17
  }
];

const recentMistakes = [
  {
    id: 1,
    question: "Solving quadratic equations",
    subject: "Algebra",
    difficulty: "Medium",
    topic: "Quadratic Functions"
  },
  {
    id: 2,
    question: "Triangle area calculation",
    subject: "Geometry", 
    difficulty: "Easy",
    topic: "Area & Perimeter"
  },
  {
    id: 3,
    question: "System of linear equations",
    subject: "Algebra",
    difficulty: "Hard",
    topic: "Linear Systems"
  }
];

const achievements = [
  {
    id: 1,
    name: "First Steps",
    description: "Complete your first lesson",
    icon: "🎯",
    rarity: "common",
    earned: true
  },
  {
    id: 2,
    name: "Problem Solver",
    description: "Solve 50 practice questions",
    icon: "🧠",
    rarity: "rare", 
    earned: true
  },
  {
    id: 3,
    name: "Streak Master",
    description: "Study for 7 days in a row",
    icon: "🔥",
    rarity: "epic",
    earned: false
  }
];

export default function DashboardCopy() {
  const { data: dashboardData, isLoading } = useQuery<DashboardData>({
    queryKey: ["/api/dashboard"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-edu-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-48 bg-gray-200 rounded-lg"></div>
                <div className="h-64 bg-gray-200 rounded-lg"></div>
              </div>
              <div className="space-y-6">
                <div className="h-32 bg-gray-200 rounded-lg"></div>
                <div className="h-48 bg-gray-200 rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="min-h-screen bg-edu-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-edu-gray-800 mb-4">Dashboard unavailable</h1>
            <p className="text-edu-gray-600">Please try again later.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-edu-gray-800 mb-2">
            Welcome back, Sarah! 👋
          </h1>
          <p className="text-lg text-edu-gray-600">
            Ready to continue your learning journey? You're doing great!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5" />
                  <span>Progress Summary</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-edu-light-blue rounded-lg">
                    <div className="text-2xl font-bold text-edu-blue">
                      {dashboardData.stats.accuracy}%
                    </div>
                    <div className="text-sm text-edu-gray-600">Overall Accuracy</div>
                  </div>
                  <div className="text-center p-4 bg-edu-light-green rounded-lg">
                    <div className="text-2xl font-bold text-edu-green">
                      {dashboardData.stats.averageScore}
                    </div>
                    <div className="text-sm text-edu-gray-600">Average Score</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">
                      {dashboardData.stats.topicsCompleted}
                    </div>
                    <div className="text-sm text-edu-gray-600">Topics Mastered</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600 flex items-center justify-center space-x-1">
                      <Flame className="w-6 h-6" />
                      <span>{dashboardData.stats.studyStreak}</span>
                    </div>
                    <div className="text-sm text-edu-gray-600">Day Streak</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Goal Progress Tracking */}
            <Card className="border-2 border-edu-blue/20 bg-gradient-to-r from-edu-light-blue to-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-edu-blue">
                  <Target className="w-5 h-5" />
                  <span>Goal Progress</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Filter Buttons */}
                  <div className="flex flex-wrap gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="bg-white border-blue-200 text-blue-700 hover:bg-blue-50"
                    >
                      All Subjects
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="bg-white border-blue-200 text-blue-700 hover:bg-blue-50"
                    >
                      <Calculator className="w-3 h-3 mr-1" />
                      Algebra
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="bg-white border-green-200 text-green-700 hover:bg-green-50"
                    >
                      <Triangle className="w-3 h-3 mr-1" />
                      Geometry
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="bg-white border-purple-200 text-purple-700 hover:bg-purple-50"
                    >
                      <Target className="w-3 h-3 mr-1" />
                      SAT Prep
                    </Button>
                  </div>

                  {/* Progress Bars */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-blue-700">Algebra</span>
                        <span className="text-sm font-semibold text-blue-700">{dashboardData.goalProgress.algebra}%</span>
                      </div>
                      <div className="w-full bg-white/60 rounded-full h-3 shadow-inner">
                        <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-1000" style={{width: `${dashboardData.goalProgress.algebra}%`}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-green-700">Geometry</span>
                        <span className="text-sm font-semibold text-green-700">{dashboardData.goalProgress.geometry}%</span>
                      </div>
                      <div className="w-full bg-white/60 rounded-full h-3 shadow-inner">
                        <div className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-1000" style={{width: `${dashboardData.goalProgress.geometry}%`}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-purple-700">SAT Prep</span>
                        <span className="text-sm font-semibold text-purple-700">{dashboardData.goalProgress.satPrep}%</span>
                      </div>
                      <div className="w-full bg-white/60 rounded-full h-3 shadow-inner">
                        <div className="bg-gradient-to-r from-purple-500 to-violet-600 h-3 rounded-full transition-all duration-1000" style={{width: `${dashboardData.goalProgress.satPrep}%`}}></div>
                      </div>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="bg-white/80 rounded-lg p-4">
                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <span className="text-edu-gray-600">Target SAT Score:</span>
                        <span className="font-semibold text-edu-blue ml-2">{dashboardData.goalProgress.targetScore}</span>
                      </div>
                      <div>
                        <span className="text-edu-gray-600">Time Remaining:</span>
                        <span className="font-semibold text-edu-blue ml-2">{dashboardData.goalProgress.timeRemaining}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Weekly Progress Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>This Week's Study Hours</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-end justify-between space-x-2 h-32">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                      <div key={day} className="flex-1 flex flex-col items-center">
                        <div className="text-xs text-edu-gray-600 mb-1">{day}</div>
                        <div 
                          className="w-full bg-gradient-to-t from-edu-blue to-blue-400 rounded-t-md transition-all duration-500"
                          style={{
                            height: `${Math.max(8, (dashboardData.weeklyProgress[index] || 0) * 20)}px`,
                            minHeight: '8px'
                          }}
                        />
                        <div className="text-xs font-semibold mt-1">
                          {dashboardData.weeklyProgress[index] || 0}h
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-edu-gray-600 text-center">
                    Great consistency! You're on track to beat last week's record.
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {quickLinks.map((link) => {
                    const IconComponent = link.icon;
                    return (
                      <Link key={link.id} to={link.path}>
                        <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                          <CardContent className="p-6 text-center">
                            <div className={`w-12 h-12 ${link.color} rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                              <IconComponent className="w-6 h-6" />
                            </div>
                            <h3 className="font-semibold text-edu-gray-800 mb-1">{link.title}</h3>
                            <p className="text-sm text-edu-gray-600">{link.description}</p>
                          </CardContent>
                        </Card>
                      </Link>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Leaderboard/Rank */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5" />
                  <span>Your Ranking</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-3">
                  <div className="text-3xl font-bold text-edu-warning">#{dashboardData.rank}</div>
                  <div className="text-sm text-edu-gray-600">out of 1,247 students</div>
                  <Badge className="bg-edu-blue">
                    {dashboardData.currentLevel}
                  </Badge>
                  <div className="text-xs text-edu-gray-600">
                    <Flame className="w-3 h-3 inline mr-1" />
                    {dashboardData.studyStreak} day streak
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Test Dates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Upcoming Tests</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingTests.map((test) => (
                    <div key={test.id} className="p-3 bg-edu-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-edu-gray-800 text-sm">{test.name}</h4>
                        <Badge 
                          variant={test.daysLeft <= 7 ? "destructive" : "secondary"}
                          className="text-xs"
                        >
                          {test.daysLeft} days
                        </Badge>
                      </div>
                      <div className="text-xs text-edu-gray-600">
                        <Calculator className="w-3 h-3 inline mr-1" />
                        {test.subject} • {new Date(test.date).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Mistakes to Review */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertCircle className="w-5 h-5" />
                  <span>Recent Mistakes</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentMistakes.map((mistake) => (
                    <div key={mistake.id} className="p-3 bg-red-50 rounded-lg border border-red-100">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-red-800 text-sm">{mistake.question}</h4>
                        <Badge 
                          variant="outline"
                          className={`text-xs ${
                            mistake.difficulty === 'Easy' ? 'border-green-300 text-green-700' :
                            mistake.difficulty === 'Medium' ? 'border-yellow-300 text-yellow-700' :
                            'border-red-300 text-red-700'
                          }`}
                        >
                          {mistake.difficulty}
                        </Badge>
                      </div>
                      <div className="text-xs text-red-600">
                        <BookOpen className="w-3 h-3 inline mr-1" />
                        {mistake.subject} • {mistake.topic}
                      </div>
                    </div>
                  ))}
                </div>
                <Link to="/practice?filter=mistakes">
                  <Button variant="outline" className="w-full mt-4 text-sm">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Review All Mistakes
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Achievement Badges */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5" />
                  <span>Latest Achievements</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {achievements.map((achievement) => (
                    <div 
                      key={achievement.id} 
                      className={`p-3 rounded-lg border ${
                        achievement.earned 
                          ? 'bg-green-50 border-green-200' 
                          : 'bg-gray-50 border-gray-200 opacity-60'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{achievement.icon}</div>
                        <div className="flex-1">
                          <h4 className={`font-medium text-sm ${
                            achievement.earned ? 'text-green-800' : 'text-gray-600'
                          }`}>
                            {achievement.name}
                          </h4>
                          <p className={`text-xs ${
                            achievement.earned ? 'text-green-600' : 'text-gray-500'
                          }`}>
                            {achievement.description}
                          </p>
                          <Badge 
                            variant="outline"
                            className={`text-xs mt-1 ${
                              achievement.rarity === 'common' ? 'border-gray-300 text-gray-600' :
                              achievement.rarity === 'rare' ? 'border-blue-300 text-blue-600' :
                              achievement.rarity === 'epic' ? 'border-purple-300 text-purple-600' :
                              'border-yellow-300 text-yellow-600'
                            }`}
                          >
                            {achievement.rarity}
                          </Badge>
                        </div>
                        {achievement.earned && (
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}