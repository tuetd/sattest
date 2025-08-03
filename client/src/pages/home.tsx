import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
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
  RefreshCw,
  ArrowRight,
  Sparkles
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <Navigation />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-50/50 to-indigo-50/50">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-3xl -translate-y-48 translate-x-48"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-green-200/30 to-blue-200/30 rounded-full blur-3xl translate-y-40 -translate-x-40"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 mb-8 shadow-lg border border-white/50">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-gray-700">Currently learning</span>
              <Sparkles className="w-4 h-4 text-yellow-500" />
            </div>
            
            <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent mb-6 leading-tight">
              Welcome back, Alex
            </h1>
            
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-12">
              Continue your mathematics mastery journey with personalized AI assistance and adaptive learning
            </p>

            {/* Modern Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
              <div className="group relative bg-white/70 backdrop-blur-md rounded-3xl p-8 border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative">
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-4 mb-4 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                      <BarChart3 className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                      {dashboardData.overallAccuracy}%
                    </div>
                    <div className="text-sm font-semibold text-gray-700">Overall Accuracy</div>
                  </div>
                </div>
              </div>
              
              <div className="group relative bg-white/70 backdrop-blur-md rounded-3xl p-8 border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative">
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-4 mb-4 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                      <TrendingUp className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
                      {dashboardData.averageScore}%
                    </div>
                    <div className="text-sm font-semibold text-gray-700">Average Score</div>
                  </div>
                </div>
              </div>
              
              <div className="group relative bg-white/70 backdrop-blur-md rounded-3xl p-8 border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative">
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-4 mb-4 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                      <Trophy className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                      {dashboardData.topicsMastered}
                    </div>
                    <div className="text-sm font-semibold text-gray-700">Topics Mastered</div>
                  </div>
                </div>
              </div>
              
              <div className="group relative bg-white/70 backdrop-blur-md rounded-3xl p-8 border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative">
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-4 mb-4 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                      <Flame className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">
                      {dashboardData.studyStreak}
                    </div>
                    <div className="text-sm font-semibold text-gray-700">Day Streak</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mt-16">
              {quickLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link key={link.id} href={link.path}>
                    <Button size="lg" className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                      <div className="flex items-center gap-3">
                        <Icon className="w-6 h-6" />
                        <span className="font-semibold">{link.title}</span>
                        <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </Button>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Dashboard Content */} 
          <div className="lg:col-span-3 space-y-8">
            {/* Learning Progress Dashboard */}
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-white via-blue-50/50 to-indigo-50/50 shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-200/20 to-blue-200/20 rounded-full -translate-y-32 translate-x-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-green-200/20 to-purple-200/20 rounded-full translate-y-24 -translate-x-24"></div>
              
              <div className="relative z-10">
                <CardHeader className="text-center pb-8 pt-8">
                  <div className="inline-flex items-center space-x-3 bg-white/70 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg mb-4">
                    <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-full p-2">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                      Learning Progress Dashboard
                    </span>
                  </div>
                  <p className="text-lg text-gray-600">Master Mathematics with AI-Powered Insights</p>
                </CardHeader>

                <CardContent className="space-y-10 pb-10">
                  {/* Overall Progress Ring */}
                  <div className="flex justify-center">
                    <div className="relative">
                      <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 200 200">
                        <circle
                          cx="100"
                          cy="100"
                          r="80"
                          stroke="currentColor"
                          strokeWidth="20"
                          fill="transparent"
                          className="text-gray-200"
                        />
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
                    <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-blue-50 to-indigo-100 hover:from-blue-100 hover:to-indigo-200 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-indigo-600/10"></div>
                      <CardContent className="relative p-6 text-center">
                        <div className="flex justify-center mb-4">
                          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-4 shadow-lg">
                            <Calculator className="w-10 h-10 text-white" />
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-blue-800 mb-2">Algebra</h3>
                        <div className="space-y-3">
                          <Progress value={72} className="h-3 bg-blue-100" />
                          <div className="flex justify-between text-sm">
                            <span className="text-blue-700 font-medium">72% Complete</span>
                            <span className="text-blue-600">9/12 topics</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-green-50 to-emerald-100 hover:from-green-100 hover:to-emerald-200 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                      <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-600/10"></div>
                      <CardContent className="relative p-6 text-center">
                        <div className="flex justify-center mb-4">
                          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-4 shadow-lg">
                            <Triangle className="w-10 h-10 text-white" />
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-green-800 mb-2">Geometry</h3>
                        <div className="space-y-3">
                          <Progress value={85} className="h-3 bg-green-100" />
                          <div className="flex justify-between text-sm">
                            <span className="text-green-700 font-medium">85% Complete</span>
                            <span className="text-green-600">11/13 topics</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-purple-50 to-pink-100 hover:from-purple-100 hover:to-pink-200 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-600/10"></div>
                      <CardContent className="relative p-6 text-center">
                        <div className="flex justify-center mb-4">
                          <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-4 shadow-lg">
                            <GraduationCap className="w-10 h-10 text-white" />
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-purple-800 mb-2">SAT Prep</h3>
                        <div className="space-y-3">
                          <Progress value={45} className="h-3 bg-purple-100" />
                          <div className="flex justify-between text-sm">
                            <span className="text-purple-700 font-medium">45% Complete</span>
                            <span className="text-purple-600">6/13 topics</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </div>
            </Card>

            {/* Weekly Progress Chart */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>Weekly Study Progress</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-gray-800">{dashboardData.hoursThisWeek} hours</span>
                    <Badge variant="secondary">This week</Badge>
                  </div>
                  <div className="flex items-end space-x-2 h-32">
                    {dashboardData.weeklyProgress.map((hours, index) => (
                      <div key={index} className="flex flex-col items-center flex-1">
                        <div 
                          className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-md transition-all duration-300 hover:from-blue-600 hover:to-blue-500"
                          style={{ height: `${(hours / Math.max(...dashboardData.weeklyProgress)) * 100}%` }}
                        ></div>
                        <span className="text-xs text-gray-600 mt-2">{days[index]}</span>
                        <span className="text-xs font-medium text-gray-800">{hours}h</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Links */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="w-5 h-5" />
                  <span>Quick Actions</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {quickLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <Link key={link.id} href={link.path}>
                        <div className="p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 cursor-pointer group">
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-md ${link.color} group-hover:scale-110 transition-transform duration-200`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="font-medium text-gray-800">{link.title}</div>
                              <div className="text-sm text-gray-600">{link.description}</div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Tests */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Upcoming Tests</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingTests.map((test) => (
                    <div key={test.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-800">{test.name}</div>
                        <div className="text-sm text-gray-600">{test.subject}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-orange-600">{test.daysLeft} days</div>
                        <div className="text-xs text-gray-500">{test.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Mistakes */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertCircle className="w-5 h-5" />
                  <span>Recent Mistakes</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentMistakes.map((mistake) => (
                    <div key={mistake.id} className="p-3 bg-red-50 border border-red-100 rounded-lg">
                      <div className="text-sm font-medium text-gray-800 mb-1">{mistake.question}</div>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs">{mistake.subject} - {mistake.topic}</Badge>
                        <span className="text-xs text-gray-500">{mistake.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/practice?review=mistakes">
                  <Button variant="outline" className="w-full mt-4">
                    Review All Mistakes
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Achievement Badge */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="w-5 h-5" />
                  <span>Latest Achievement</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-1">Week Warrior</h3>
                  <p className="text-sm text-gray-600 mb-3">Completed 7 days in a row!</p>
                  <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
                    Just earned
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}