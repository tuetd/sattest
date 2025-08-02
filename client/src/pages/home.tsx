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

            {/* Goal Progress Tracking - Enhanced and Moved Up */}
            <Card className="border-2 border-edu-blue bg-edu-light-blue">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center justify-between text-edu-gray-800">
                  <div className="flex items-center space-x-3">
                    <Target className="w-6 h-6 text-edu-blue" />
                    <span className="text-xl">Your Learning Goal</span>
                  </div>
                  <Badge className="bg-edu-blue text-white">
                    {dashboardData.monthsToTarget} months left
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-2xl font-bold mb-1 text-edu-gray-800">Target SAT Score: 1450</h3>
                      <p className="text-edu-gray-600">Current Level: {dashboardData.currentLevel}</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm text-edu-gray-700">
                        <span>Progress</span>
                        <span className="font-semibold">{dashboardData.goalProgress}% Complete</span>
                      </div>
                      <Progress value={dashboardData.goalProgress} className="h-4" />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-edu-blue rounded-lg p-4 text-center text-white">
                      <div className="text-3xl font-bold mb-1">{dashboardData.goalProgress}%</div>
                      <div className="text-sm">Goal Achievement</div>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-sm text-edu-gray-700">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="font-medium">You're ahead of schedule!</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white border border-edu-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold mb-1 text-edu-gray-800">Next Milestone</h4>
                      <p className="text-sm text-edu-gray-600">Complete 5 more algebra topics</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-edu-blue">85%</div>
                      <div className="text-xs text-edu-gray-500">to next level</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Weekly Progress Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                    <span>Weekly Study Hours</span>
                  </div>
                  <Badge variant="secondary">{dashboardData.hoursThisWeek}h this week</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Simple Bar Chart */}
                  <div className="grid grid-cols-7 gap-2">
                    {days.map((day, index) => (
                      <div key={day} className="text-center">
                        <div className="text-xs text-edu-gray-600 mb-2">{day}</div>
                        <div className="relative h-20 bg-edu-gray-100 rounded-lg flex items-end">
                          <div 
                            className={`w-full rounded-lg transition-all ${
                              dashboardData.weeklyProgress[index] > 0 
                                ? dashboardData.weeklyProgress[index] >= 3 
                                  ? 'bg-edu-green' 
                                  : dashboardData.weeklyProgress[index] >= 2 
                                  ? 'bg-edu-blue' 
                                  : 'bg-edu-warning'
                                : 'bg-edu-gray-200'
                            }`}
                            style={{ 
                              height: `${Math.max(10, (dashboardData.weeklyProgress[index] / 4) * 100)}%` 
                            }}
                          />
                        </div>
                        <div className="text-xs font-semibold mt-1">
                          {dashboardData.weeklyProgress[index]}h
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
    </div>
  );
}
