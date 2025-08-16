import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  GraduationCap, 
  Calculator, 
  Target,
  TrendingUp, 
  Zap,
  Play,
  Users,
  Award,
  BookOpen,
  Clock,
  Calendar,
  Trophy,
  Triangle,
  Flame,
  Brain,
  CheckCircle,
  AlertCircle,
  BarChart3,
  Timer,
  BookMarked,
  RefreshCw
} from "lucide-react";
import { Link } from "wouter";
import type { Subject } from "@shared/schema";

interface DashboardStats {
  overallAccuracy: number;
  averageScore: number;
  topicsMastered: number;
  studyStreak: number;
  hoursThisWeek: number;
  weeklyProgress: number[];
  goalProgress: number;
  monthsToTarget: number;
  currentLevel: string;
  rank: number;
}

interface QuickLink {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  path: string;
}

interface UpcomingTest {
  id: string;
  name: string;
  date: string;
  daysLeft: number;
  subject: string;
}

interface RecentMistake {
  id: string;
  question: string;
  subject: string;
  topic: string;
  date: string;
}

export default function Home() {
  const [isTestModalOpen, setIsTestModalOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<{id: string, name: string} | null>(null);

  const handleEvaluateLevel = (subjectId: string, subjectName: string) => {
    setSelectedSubject({ id: subjectId, name: subjectName });
    setIsTestModalOpen(true);
  };

  const handleTestChoice = (testType: 'quick' | 'full') => {
    if (selectedSubject) {
      const url = testType === 'quick' 
        ? `/mock-tests?course=${selectedSubject.id}&quick=true`
        : `/mock-tests?course=${selectedSubject.id}`;
      window.location.href = url;
    }
    setIsTestModalOpen(false);
  };

  // Mock data for personalized dashboard
  const dashboardData: DashboardStats = {
    overallAccuracy: 87,
    averageScore: 82,
    topicsMastered: 12,
    studyStreak: 7,
    hoursThisWeek: 4.5,
    weeklyProgress: [2, 3, 1, 4, 2, 0, 1], // Last 7 days
    goalProgress: 65,
    monthsToTarget: 2,
    currentLevel: "Intermediate",
    rank: 245
  };

  const quickLinks: QuickLink[] = [
    {
      id: "mock-test",
      title: "Take a Mock Test",
      description: "Test your knowledge",
      icon: Timer,
      color: "bg-edu-blue text-white",
      path: "/mock-tests"
    },
    {
      id: "practice",
      title: "Continue Practice",
      description: "Keep improving",
      icon: Brain,
      color: "bg-edu-green text-white",
      path: "/practice"
    },
    {
      id: "mistakes",
      title: "Review Mistakes",
      description: "Learn from errors",
      icon: RefreshCw,
      color: "bg-orange-500 text-white",
      path: "/practice?review=mistakes"
    }
  ];

  const upcomingTests: UpcomingTest[] = [
    {
      id: "midterm",
      name: "Algebra Midterm",
      date: "2025-02-15",
      daysLeft: 12,
      subject: "Algebra"
    },
    {
      id: "geometry-quiz",
      name: "Geometry Quiz",
      date: "2025-02-08",
      daysLeft: 5,
      subject: "Geometry"
    }
  ];

  const recentMistakes: RecentMistake[] = [
    {
      id: "mistake1",
      question: "Solve for x: x² - 5x + 6 = 0",
      subject: "Algebra",
      topic: "Quadratic Equations",
      date: "2025-02-01"
    },
    {
      id: "mistake2",
      question: "Find the area of a triangle with sides 3, 4, 5",
      subject: "Geometry",
      topic: "Area Calculation",
      date: "2025-01-30"
    }
  ];

  const { data: subjects } = useQuery<Subject[]>({
    queryKey: ["/api/subjects"],
  });

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-edu-gray-800 mb-2">
            Hi Alex! 👋
          </h1>
          <p className="text-xl text-edu-gray-600">Ready to continue your math journey?</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Progress Summary Widget */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>Progress Summary</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center p-4 bg-edu-light-blue rounded-lg">
                    <div className="text-2xl font-bold text-edu-blue mb-1">{dashboardData.overallAccuracy}%</div>
                    <div className="text-sm text-edu-gray-600">Overall Accuracy</div>
                  </div>
                  <div className="text-center p-4 bg-edu-light-green rounded-lg">
                    <div className="text-2xl font-bold text-edu-green mb-1">{dashboardData.averageScore}%</div>
                    <div className="text-sm text-edu-gray-600">Average Score</div>
                  </div>
                  <div className="text-center p-4 bg-purple-100 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600 mb-1">{dashboardData.topicsMastered}</div>
                    <div className="text-sm text-edu-gray-600">Topics Mastered</div>
                  </div>
                  <div className="text-center p-4 bg-orange-100 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600 mb-1">{dashboardData.studyStreak}</div>
                    <div className="text-sm text-edu-gray-600">Day Streak</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Learning Progress Dashboard */}
            <div className="relative">
              <Card className="border-0 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 shadow-2xl overflow-hidden">
                {/* Decorative Background Elements */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-blue-600/5"></div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-200/20 to-blue-200/20 rounded-full -translate-y-32 translate-x-32"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-green-200/20 to-purple-200/20 rounded-full translate-y-24 -translate-x-24"></div>
                
                <div className="relative z-10">
                  <CardHeader className="pb-8 pt-8">
                    <div className="text-center">
                      <div className="inline-flex items-center space-x-3 bg-white/70 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg mb-4">
                        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-full p-2">
                          <Target className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                          Learning Progress Dashboard
                        </span>
                      </div>
                      <p className="text-lg text-gray-600">Master Mathematics with AI-Powered Insights</p>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-10 pb-10">
                    {/* Overall Progress Ring */}
                    <div className="flex justify-center">
                      <div className="relative">
                        <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 200 200">
                          {/* Background circle */}
                          <circle
                            cx="100"
                            cy="100"
                            r="80"
                            stroke="currentColor"
                            strokeWidth="20"
                            fill="transparent"
                            className="text-gray-200"
                          />
                          {/* Progress circle */}
                          <circle
                            cx="100"
                            cy="100"
                            r="80"
                            stroke="url(#gradient)"
                            strokeWidth="20"
                            fill="transparent"
                            strokeDasharray={`${2 * Math.PI * 80}`}
                            strokeDashoffset={`${2 * Math.PI * 80 * (1 - 0.68)}`}
                            className="transition-all duration-1000 ease-out"
                            strokeLinecap="round"
                          />
                          <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#8B5CF6" />
                              <stop offset="100%" stopColor="#06B6D4" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                              68%
                            </div>
                            <div className="text-sm font-medium text-gray-600">Overall Progress</div>
                            <div className="text-xs text-gray-500 mt-1">24/38 topics mastered</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Course Progress Cards */}
                    <div className="grid md:grid-cols-3 gap-6">
                      {/* Algebra Card */}
                      <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-blue-50 to-indigo-100 hover:from-blue-100 hover:to-indigo-200 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-indigo-600/10"></div>
                        <CardContent className="relative p-6 text-center h-64 flex flex-col">
                          <div className="flex justify-center mb-4">
                            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full p-3 shadow-lg">
                              <Calculator className="w-6 h-6 text-white" />
                            </div>
                          </div>
                          <h4 className="font-bold text-xl text-gray-800 mb-4">Algebra</h4>
                          <p className="text-sm text-gray-600 mb-6 flex-1">Test your current understanding of algebra concepts and get personalized recommendations</p>
                          <Button 
                            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-3 mt-auto"
                            onClick={() => handleEvaluateLevel('algebra', 'Algebra')}
                          >
                            <Target className="w-4 h-4 mr-2" />
                            Evaluate My Level
                          </Button>
                        </CardContent>
                      </Card>

                      {/* Geometry Card */}
                      <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-green-50 to-emerald-100 hover:from-green-100 hover:to-emerald-200 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-600/10"></div>
                        <CardContent className="relative p-6 text-center h-64 flex flex-col">
                          <div className="flex justify-center mb-4">
                            <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-full p-3 shadow-lg">
                              <Triangle className="w-6 h-6 text-white" />
                            </div>
                          </div>
                          <h4 className="font-bold text-xl text-gray-800 mb-4">Geometry</h4>
                          <p className="text-sm text-gray-600 mb-6 flex-1">Assess your geometry skills and discover areas for improvement</p>
                          <Button 
                            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 mt-auto"
                            onClick={() => handleEvaluateLevel('geometry', 'Geometry')}
                          >
                            <Target className="w-4 h-4 mr-2" />
                            Evaluate My Level
                          </Button>
                        </CardContent>
                      </Card>

                      {/* SAT Prep Card */}
                      <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-purple-50 to-violet-100 hover:from-purple-100 hover:to-violet-200 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-violet-600/10"></div>
                        <CardContent className="relative p-6 text-center h-64 flex flex-col">
                          <div className="flex justify-center mb-4">
                            <div className="bg-gradient-to-r from-purple-500 to-violet-600 rounded-full p-3 shadow-lg">
                              <Target className="w-6 h-6 text-white" />
                            </div>
                          </div>
                          <h4 className="font-bold text-xl text-gray-800 mb-4">SAT Prep</h4>
                          <p className="text-sm text-gray-600 mb-6 flex-1">Take a quick SAT assessment to gauge your readiness and get study recommendations</p>
                          <Button 
                            className="w-full bg-gradient-to-r from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700 text-white font-semibold py-3 mt-auto"
                            onClick={() => handleEvaluateLevel('sat-prep', 'SAT Prep')}
                          >
                            <Target className="w-4 h-4 mr-2" />
                            Evaluate My Level
                          </Button>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Achievement Banner */}
                    <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-6 border border-amber-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-full p-3">
                            <Award className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h4 className="font-bold text-lg text-gray-800">Great Progress!</h4>
                            <p className="text-gray-600">You're ahead of 78% of students at your level</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-amber-600">Level 7</div>
                          <div className="text-sm text-gray-600">Math Explorer</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </div>



            {/* Weekly Progress Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                    <span>Weekly Study Hours</span>
                  </div>
                  <Badge variant="secondary">{dashboardData?.hoursThisWeek || 12}h this week</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Simple Bar Chart */}
                  <div className="grid grid-cols-7 gap-2">
                    {days.map((day, index) => (
                      <div key={day} className="text-center">
                        <div className="text-xs text-edu-gray-600 mb-2">{day}</div>
                        <div className="relative h-20 bg-gray-50 rounded-lg flex items-end">
                          <div 
                            className={`w-full rounded-lg transition-all ${
                              (dashboardData?.weeklyProgress?.[index] || 0) > 0 
                                ? (dashboardData?.weeklyProgress?.[index] || 0) >= 3 
                                  ? 'bg-edu-green' 
                                  : (dashboardData?.weeklyProgress?.[index] || 0) >= 2 
                                  ? 'bg-edu-blue' 
                                  : 'bg-edu-warning'
                                : 'bg-edu-gray-200'
                            }`}
                            style={{ 
                              height: `${Math.max(10, ((dashboardData?.weeklyProgress?.[index] || 0) / 4) * 100)}%` 
                            }}
                          />
                        </div>
                        <div className="text-xs font-semibold mt-1">
                          {dashboardData?.weeklyProgress?.[index] || 0}h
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

            {/* Quick Test Section */}
            <Card className="border-2 border-edu-green/20 bg-gradient-to-r from-edu-light-green to-green-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-edu-green">
                  <Target className="w-5 h-5" />
                  <span>Quick Skill Assessment</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-edu-gray-700 mb-4">
                  Test your current skill level and get personalized recommendations for each subject.
                </p>
                <div className="grid md:grid-cols-3 gap-3">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="bg-white hover:bg-blue-50 border-blue-200 text-blue-700"
                    onClick={() => window.location.href = '/mock-tests?course=algebra&quick=true'}
                  >
                    <Calculator className="w-4 h-4 mr-2" />
                    Quick Algebra Test
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="bg-white hover:bg-green-50 border-green-200 text-green-700"
                    onClick={() => window.location.href = '/mock-tests?course=geometry&quick=true'}
                  >
                    <Triangle className="w-4 h-4 mr-2" />
                    Quick Geometry Test
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="bg-white hover:bg-purple-50 border-purple-200 text-purple-700"
                    onClick={() => window.location.href = '/mock-tests?course=sat-prep&quick=true'}
                  >
                    <Target className="w-4 h-4 mr-2" />
                    Quick SAT Test
                  </Button>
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
                  <BookMarked className="w-5 h-5" />
                  <span>Review Mistakes</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentMistakes.map((mistake) => (
                    <div key={mistake.id} className="p-3 border border-orange-200 bg-orange-50 rounded-lg">
                      <div className="text-sm font-medium text-edu-gray-800 mb-1">
                        {mistake.question}
                      </div>
                      <div className="flex items-center justify-between text-xs text-edu-gray-600">
                        <span>{mistake.topic}</span>
                        <span>{new Date(mistake.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
                  <Link to="/practice?review=mistakes">
                    <Button variant="outline" size="sm" className="w-full">
                      <RefreshCw className="w-3 h-3 mr-2" />
                      Review All Mistakes
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Achievement Badge */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="w-5 h-5" />
                  <span>Latest Achievement</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-edu-warning to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-edu-gray-800 mb-1">Week Warrior</h3>
                  <p className="text-xs text-edu-gray-600">Completed 7 days in a row!</p>
                  <Badge variant="secondary" className="mt-2 text-xs">
                    Just earned
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Test Selection Modal */}
      <Dialog open={isTestModalOpen} onOpenChange={setIsTestModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-xl font-bold">
              Choose Your {selectedSubject?.name} Test
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <p className="text-center text-gray-600 mb-6">
              How would you like to evaluate your {selectedSubject?.name} skills?
            </p>
            
            <div className="space-y-3">
              <Button 
                className="w-full p-6 h-auto bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white"
                onClick={() => handleTestChoice('quick')}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="text-left">
                    <div className="font-semibold text-lg">Quick Test</div>
                    <div className="text-sm opacity-90">10 minutes</div>
                  </div>
                  <Clock className="w-6 h-6" />
                </div>
              </Button>
              
              <Button 
                variant="outline"
                className="w-full p-6 h-auto border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                onClick={() => handleTestChoice('full')}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="text-left">
                    <div className="font-semibold text-lg text-gray-800">Full Test</div>
                    <div className="text-sm text-gray-600">30-45 minutes • Complete assessment</div>
                  </div>
                  <Target className="w-6 h-6 text-gray-600" />
                </div>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
