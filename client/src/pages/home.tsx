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
  BookOpen,
  Clock,
  Trophy,
  Triangle,
  Flame,
  Brain,
  BarChart3,
  Timer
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



export default function Home() {
  const [isTestModalOpen, setIsTestModalOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<{id: string, name: string} | null>(null);
  
  // Study plan state
  const [studyPlanView, setStudyPlanView] = useState<'day' | 'week' | 'full'>('day');
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set(['algebra-practice']));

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

  const toggleTask = (taskId: string) => {
    setCompletedTasks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(taskId)) {
        newSet.delete(taskId);
      } else {
        newSet.add(taskId);
      }
      return newSet;
    });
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
      icon: Target,
      color: "bg-orange-500 text-white",
      path: "/practice?review=mistakes"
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
          <h1 className="text-4xl md:text-6xl font-bold text-edu-gray-800 mb-2">
            Hi Alex!
          </h1>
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
                        <CardContent className="relative p-6 text-center">
                          <div className="flex justify-center mb-4">
                            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full p-3 shadow-lg">
                              <Calculator className="w-6 h-6 text-white" />
                            </div>
                          </div>
                          <h4 className="font-bold text-xl text-gray-800 mb-4">Algebra</h4>
                          <p className="text-sm text-gray-600 mb-6">Test your current understanding of algebra concepts and get personalized recommendations</p>
                          <Button 
                            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-3"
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
                        <CardContent className="relative p-6 text-center">
                          <div className="flex justify-center mb-4">
                            <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-full p-3 shadow-lg">
                              <Triangle className="w-6 h-6 text-white" />
                            </div>
                          </div>
                          <h4 className="font-bold text-xl text-gray-800 mb-4">Geometry</h4>
                          <p className="text-sm text-gray-600 mb-6">Assess your geometry skills and discover areas for improvement</p>
                          <Button 
                            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3"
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
                        <CardContent className="relative p-6 text-center">
                          <div className="flex justify-center mb-4">
                            <div className="bg-gradient-to-r from-purple-500 to-violet-600 rounded-full p-3 shadow-lg">
                              <Target className="w-6 h-6 text-white" />
                            </div>
                          </div>
                          <h4 className="font-bold text-xl text-gray-800 mb-4">SAT Prep</h4>
                          <p className="text-sm text-gray-600 mb-6">Take a quick SAT assessment to gauge your readiness and get study recommendations</p>
                          <Button 
                            className="w-full bg-gradient-to-r from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700 text-white font-semibold py-3"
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
                            <Trophy className="w-6 h-6 text-white" />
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



            {/* Interactive Study Plan */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <BookOpen className="w-5 h-5" />
                    <span>Study Plan</span>
                  </CardTitle>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setStudyPlanView('day')}
                      className={studyPlanView === 'day' ? 'bg-edu-blue text-white' : ''}
                    >
                      Today
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setStudyPlanView('week')}
                      className={studyPlanView === 'week' ? 'bg-edu-blue text-white' : ''}
                    >
                      This Week
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setStudyPlanView('full')}
                      className={studyPlanView === 'full' ? 'bg-edu-blue text-white' : ''}
                    >
                      Full Plan
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {studyPlanView === 'day' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm font-medium text-edu-gray-600">Today's Schedule - Monday, Jan 27</div>
                      <div className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
                        ✓ On Track
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <input 
                            type="checkbox" 
                            checked={completedTasks.has('algebra-practice')}
                            onChange={() => toggleTask('algebra-practice')}
                            className="w-4 h-4 text-green-600" 
                          />
                          <div>
                            <div className="font-medium text-green-800">Algebra Practice</div>
                            <div className="text-sm text-green-600">Linear equations - 15 questions</div>
                          </div>
                        </div>
                        <div className="text-sm text-green-600">9:00 AM</div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <input 
                            type="checkbox" 
                            checked={completedTasks.has('geometry-review')}
                            onChange={() => toggleTask('geometry-review')}
                            className="w-4 h-4 text-blue-600" 
                          />
                          <div>
                            <div className="font-medium text-blue-800">Geometry Review</div>
                            <div className="text-sm text-blue-600">Triangle theorems - 20 min study</div>
                          </div>
                        </div>
                        <div className="text-sm text-blue-600">2:30 PM</div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-purple-50 border border-purple-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <input 
                            type="checkbox" 
                            checked={completedTasks.has('sat-mock')}
                            onChange={() => toggleTask('sat-mock')}
                            className="w-4 h-4 text-purple-600" 
                          />
                          <div>
                            <div className="font-medium text-purple-800">SAT Mock Test</div>
                            <div className="text-sm text-purple-600">Heart of Algebra section</div>
                          </div>
                        </div>
                        <div className="text-sm text-purple-600">7:00 PM</div>
                      </div>
                    </div>
                  </div>
                )}

                {studyPlanView === 'week' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm font-medium text-edu-gray-600">This Week's Progress</div>
                      <div className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
                        ✓ Ahead of Schedule
                      </div>
                    </div>
                    <div className="grid grid-cols-7 gap-2">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                        <div key={day} className="text-center">
                          <div className="text-xs font-medium text-edu-gray-600 mb-2">{day}</div>
                          <div className={`h-16 rounded-lg border-2 flex flex-col items-center justify-center text-xs ${
                            index === 0 ? 'border-green-300 bg-green-50' :
                            index < 3 ? 'border-blue-300 bg-blue-50' :
                            'border-gray-300 bg-gray-50'
                          }`}>
                            <div className="font-medium">
                              {index === 0 ? '3/3' : index < 3 ? `${2-index}/3` : '0/3'}
                            </div>
                            <div className="text-xs mt-1">
                              {index === 0 ? '✓' : index < 3 ? '○' : '·'}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-edu-light-blue p-3 rounded-lg">
                      <div className="text-sm font-medium text-edu-blue mb-1">Week Goal Progress</div>
                      <div className="flex items-center space-x-2">
                        <Progress value={67} className="flex-1" />
                        <span className="text-sm text-edu-blue font-medium">67%</span>
                      </div>
                      <div className="text-xs text-edu-gray-600 mt-1">8 of 12 sessions completed</div>
                    </div>
                  </div>
                )}

                {studyPlanView === 'full' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm font-medium text-edu-gray-600">30-Day Study Plan Overview</div>
                      <div className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full">
                        ⚡ Slightly Behind
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-green-800">Week 1: Algebra Foundations</div>
                          <Badge className="bg-green-600 text-white">Completed</Badge>
                        </div>
                        <div className="text-sm text-green-600">Linear equations, basic polynomials</div>
                        <Progress value={100} className="mt-2" />
                      </div>
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-blue-800">Week 2: Geometry Basics</div>
                          <Badge className="bg-blue-600 text-white">In Progress</Badge>
                        </div>
                        <div className="text-sm text-blue-600">Triangles, area calculations, angle theorems</div>
                        <Progress value={67} className="mt-2" />
                      </div>
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-gray-800">Week 3: Advanced Algebra</div>
                          <Badge variant="outline">Upcoming</Badge>
                        </div>
                        <div className="text-sm text-gray-600">Quadratic equations, factoring, inequalities</div>
                        <Progress value={0} className="mt-2" />
                      </div>
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-gray-800">Week 4: SAT Prep Review</div>
                          <Badge variant="outline">Upcoming</Badge>
                        </div>
                        <div className="text-sm text-gray-600">Mixed practice, timed tests, final review</div>
                        <Progress value={0} className="mt-2" />
                      </div>
                    </div>
                  </div>
                )}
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
                                  ? 'bg-blue-600' 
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
            {/* Competitive Rankings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5" />
                  <span>Competitive Rankings</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Global AcePrep Ranking */}
                  <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <Trophy className="w-5 h-5 text-yellow-600" />
                      <span className="font-semibold text-yellow-800">AcePrep Global</span>
                    </div>
                    <div className="text-2xl font-bold text-yellow-700">#{dashboardData.rank}</div>
                    <div className="text-sm text-yellow-600">out of 12,847 students</div>
                    <Badge className="bg-yellow-600 text-white mt-2">
                      {dashboardData.currentLevel}
                    </Badge>
                  </div>

                  {/* State Ranking */}
                  <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <Users className="w-4 h-4 text-blue-600" />
                      <span className="font-medium text-blue-800">California State</span>
                    </div>
                    <div className="text-xl font-bold text-blue-700">#127</div>
                    <div className="text-xs text-blue-600">out of 3,256 students</div>
                    <div className="text-xs text-blue-600 mt-1">Top 4% in state</div>
                  </div>

                  {/* School Ranking */}
                  <div className="text-center p-3 bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <GraduationCap className="w-4 h-4 text-green-600" />
                      <span className="font-medium text-green-800">Lincoln High School</span>
                    </div>
                    <div className="text-xl font-bold text-green-700">#3</div>
                    <div className="text-xs text-green-600">out of 156 students</div>
                    <div className="text-xs text-green-600 mt-1">🥉 Bronze Medal</div>
                  </div>

                  {/* Study Streak */}
                  <div className="text-center p-3 bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200 rounded-lg">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <Flame className="w-4 h-4 text-orange-600" />
                      <span className="font-medium text-orange-800">Study Streak</span>
                    </div>
                    <div className="text-xl font-bold text-orange-700">{dashboardData.studyStreak} days</div>
                    <div className="text-xs text-orange-600">Current streak</div>
                    <div className="text-xs text-orange-600 mt-1">🔥 Fire streak!</div>
                  </div>

                  {/* Performance Trend */}
                  <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-violet-50 border border-purple-200 rounded-lg">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-purple-600" />
                      <span className="font-medium text-purple-800">This Week</span>
                    </div>
                    <div className="text-lg font-bold text-purple-700">+12 positions</div>
                    <div className="text-xs text-purple-600">Rising fast! 📈</div>
                    <div className="text-xs text-purple-600 mt-1">Keep it up!</div>
                  </div>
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
