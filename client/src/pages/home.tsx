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
  Timer,
  ChevronDown,
  CheckCircle
} from "lucide-react";
import { Link } from "wouter";
import type { Subject } from "@shared/schema";
import Footer from "@/components/footer";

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
  const [expandedWeeks, setExpandedWeeks] = useState<Set<number>>(new Set());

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

  const toggleWeekExpansion = (weekNumber: number) => {
    setExpandedWeeks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(weekNumber)) {
        newSet.delete(weekNumber);
      } else {
        newSet.add(weekNumber);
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
    <div className="min-h-screen bg-edu-cream">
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
                  <div className="text-center p-4 bg-edu-blue-light rounded-lg">
                    <div className="text-2xl font-bold text-edu-blue mb-1">{dashboardData.overallAccuracy}%</div>
                    <div className="text-sm text-edu-gray-600">Overall Accuracy</div>
                  </div>
                  <div className="text-center p-4 bg-edu-green-light rounded-lg">
                    <div className="text-2xl font-bold text-edu-green mb-1">{dashboardData.averageScore}%</div>
                    <div className="text-sm text-edu-gray-600">Average Score</div>
                  </div>
                  <div className="text-center p-4 bg-edu-purple-light rounded-lg">
                    <div className="text-2xl font-bold text-edu-purple mb-1">{dashboardData.topicsMastered}</div>
                    <div className="text-sm text-edu-gray-600">Topics Mastered</div>
                  </div>
                  <div className="text-center p-4 bg-edu-orange-light rounded-lg">
                    <div className="text-2xl font-bold text-edu-orange mb-1">{dashboardData.studyStreak}</div>
                    <div className="text-sm text-edu-gray-600">Day Streak</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Learning Progress Dashboard */}
            <div className="relative">
              <Card className="border bg-gradient-to-br from-indigo-50 via-white to-cyan-50 overflow-hidden">

                
                <div className="relative z-10">
                  <CardHeader className="pb-8 pt-8">
                    <div className="text-center">
                      <div className="inline-flex items-center space-x-3 bg-white/70 backdrop-blur-sm px-6 py-3 rounded-full mb-4">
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
                      <Card className="group relative overflow-hidden border bg-edu-blue-ultralight hover:bg-edu-blue-light transition-all duration-300 hover:scale-105">
                        <div className="absolute inset-0 bg-edu-blue-ultralight"></div>
                        <CardContent className="relative p-6 text-center">
                          <div className="flex justify-center mb-4">
                            <div className="bg-edu-blue rounded-full p-3">
                              <Calculator className="w-6 h-6 text-white" />
                            </div>
                          </div>
                          <h4 className="font-bold text-xl text-gray-800 mb-4">Algebra</h4>
                          <p className="text-sm text-gray-600 mb-6">Test your current understanding of algebra concepts and get personalized study recommendations</p>
                          <Button 
                            className="w-full bg-edu-blue hover:bg-edu-cyan text-white font-semibold py-3"
                            onClick={() => handleEvaluateLevel('algebra', 'Algebra')}
                          >
                            <Target className="w-4 h-4 mr-2" />
                            Evaluate My Level
                          </Button>
                        </CardContent>
                      </Card>

                      {/* Geometry Card */}
                      <Card className="group relative overflow-hidden border bg-edu-green-ultralight hover:bg-edu-green-light transition-all duration-300 hover:scale-105">
                        <div className="absolute inset-0 bg-edu-green-ultralight"></div>
                        <CardContent className="relative p-6 text-center">
                          <div className="flex justify-center mb-4">
                            <div className="bg-edu-green rounded-full p-3">
                              <Triangle className="w-6 h-6 text-white" />
                            </div>
                          </div>
                          <h4 className="font-bold text-xl text-gray-800 mb-4">Geometry</h4>
                          <p className="text-sm text-gray-600 mb-6">Assess your geometry skills and discover areas that need improvement with personalized insights</p>
                          <Button 
                            className="w-full bg-edu-green hover:bg-edu-teal text-white font-semibold py-3"
                            onClick={() => handleEvaluateLevel('geometry', 'Geometry')}
                          >
                            <Target className="w-4 h-4 mr-2" />
                            Evaluate My Level
                          </Button>
                        </CardContent>
                      </Card>

                      {/* SAT Prep Card */}
                      <Card className="group relative overflow-hidden border bg-edu-purple-ultralight hover:bg-edu-purple-light transition-all duration-300 hover:scale-105">
                        <div className="absolute inset-0 bg-edu-purple-ultralight"></div>
                        <CardContent className="relative p-6 text-center">
                          <div className="flex justify-center mb-4">
                            <div className="bg-edu-purple rounded-full p-3">
                              <Target className="w-6 h-6 text-white" />
                            </div>
                          </div>
                          <h4 className="font-bold text-xl text-gray-800 mb-4">SAT Prep</h4>
                          <p className="text-sm text-gray-600 mb-6">Take a quick SAT assessment to gauge your readiness and get personalized study recommendations</p>
                          <Button 
                            className="w-full bg-edu-purple hover:bg-edu-pink text-white font-semibold py-3"
                            onClick={() => handleEvaluateLevel('sat-prep', 'SAT Prep')}
                          >
                            <Target className="w-4 h-4 mr-2" />
                            Evaluate My Level
                          </Button>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Achievement Banner */}
                    <div className="bg-edu-primary-ultralight rounded-2xl p-6 border border-edu-primary-light">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="bg-edu-primary rounded-full p-3">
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
                        On Track
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <div className="font-medium text-gray-800">Algebra Practice</div>
                          <div className="text-sm text-gray-600">Linear equations - 15 questions</div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => window.location.href = '/practice?subject=algebra&category=linear_equations'}
                          className="bg-edu-blue hover:bg-blue-700"
                        >
                          <Play className="w-4 h-4 mr-1" />
                          Start
                        </Button>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <div className="font-medium text-gray-800">Geometry Review</div>
                          <div className="text-sm text-gray-600">Triangle theorems</div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => window.location.href = '/practice?subject=geometry&category=triangles'}
                          className="bg-edu-blue hover:bg-blue-700"
                        >
                          <Play className="w-4 h-4 mr-1" />
                          Start
                        </Button>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <div className="font-medium text-gray-800">SAT Mock Test</div>
                          <div className="text-sm text-gray-600">Heart of Algebra section</div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => window.location.href = '/mock-tests?subject=sat-prep&category=heart_of_algebra'}
                          className="bg-edu-blue hover:bg-blue-700"
                        >
                          <Timer className="w-4 h-4 mr-1" />
                          Start
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {studyPlanView === 'week' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm font-medium text-edu-gray-600">This Week's Progress</div>
                      <div className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
                        Ahead of Schedule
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
                        Slightly Behind
                      </div>
                    </div>
                    <div className="space-y-3">
                      {/* Week 1 */}
                      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                        <div 
                          className="flex items-center justify-between mb-2 cursor-pointer"
                          onClick={() => toggleWeekExpansion(1)}
                        >
                          <div className="flex items-center space-x-2">
                            <ChevronDown className={`w-4 h-4 text-green-600 transition-transform ${
                              expandedWeeks.has(1) ? 'rotate-180' : ''
                            }`} />
                            <div className="font-medium text-green-800">Week 1: Algebra Foundations</div>
                          </div>
                          <Badge className="bg-green-600 text-white">Completed</Badge>
                        </div>
                        <div className="text-sm text-green-600">Linear equations, basic polynomials</div>
                        <Progress value={100} className="mt-2" />
                        
                        {expandedWeeks.has(1) && (
                          <div className="mt-4 space-y-3 bg-white p-3 rounded-lg border border-green-100">
                            <div>
                              <h5 className="font-medium text-green-800 mb-2">Unit 1: Linear Equations</h5>
                              <div className="space-y-1 text-sm">
                                <div className="flex items-center space-x-2">
                                  <CheckCircle className="w-3 h-3 text-green-500" />
                                  <span className="text-green-700">Lecture 1.1: Introduction to Linear Equations</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <CheckCircle className="w-3 h-3 text-green-500" />
                                  <span className="text-green-700">Lecture 1.2: Solving Single-Variable Equations</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <CheckCircle className="w-3 h-3 text-green-500" />
                                  <span className="text-green-700">Lecture 1.3: Word Problems with Linear Equations</span>
                                </div>
                              </div>
                            </div>
                            <div>
                              <h5 className="font-medium text-green-800 mb-2">Unit 2: Basic Polynomials</h5>
                              <div className="space-y-1 text-sm">
                                <div className="flex items-center space-x-2">
                                  <CheckCircle className="w-3 h-3 text-green-500" />
                                  <span className="text-green-700">Lecture 2.1: Polynomial Basics and Terminology</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <CheckCircle className="w-3 h-3 text-green-500" />
                                  <span className="text-green-700">Lecture 2.2: Adding and Subtracting Polynomials</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Week 2 */}
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div 
                          className="flex items-center justify-between mb-2 cursor-pointer"
                          onClick={() => toggleWeekExpansion(2)}
                        >
                          <div className="flex items-center space-x-2">
                            <ChevronDown className={`w-4 h-4 text-blue-600 transition-transform ${
                              expandedWeeks.has(2) ? 'rotate-180' : ''
                            }`} />
                            <div className="font-medium text-blue-800">Week 2: Geometry Basics</div>
                          </div>
                          <Badge className="bg-blue-600 text-white">In Progress</Badge>
                        </div>
                        <div className="text-sm text-blue-600">Triangles, area calculations, angle theorems</div>
                        <Progress value={67} className="mt-2" />
                        
                        {expandedWeeks.has(2) && (
                          <div className="mt-4 space-y-3 bg-white p-3 rounded-lg border border-blue-100">
                            <div>
                              <h5 className="font-medium text-blue-800 mb-2">Unit 3: Triangle Properties</h5>
                              <div className="space-y-1 text-sm">
                                <div className="flex items-center space-x-2">
                                  <CheckCircle className="w-3 h-3 text-green-500" />
                                  <span className="text-blue-700">Lecture 3.1: Types of Triangles</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <CheckCircle className="w-3 h-3 text-green-500" />
                                  <span className="text-blue-700">Lecture 3.2: Triangle Angle Sum Theorem</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Clock className="w-3 h-3 text-orange-500" />
                                  <span className="text-edu-gray-600">Lecture 3.3: Congruent Triangles</span>
                                </div>
                              </div>
                            </div>
                            <div>
                              <h5 className="font-medium text-blue-800 mb-2">Unit 4: Area and Perimeter</h5>
                              <div className="space-y-1 text-sm">
                                <div className="flex items-center space-x-2">
                                  <div className="w-3 h-3 rounded-full border-2 border-edu-gray-300"></div>
                                  <span className="text-edu-gray-600">Lecture 4.1: Area of Basic Shapes</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <div className="w-3 h-3 rounded-full border-2 border-edu-gray-300"></div>
                                  <span className="text-edu-gray-600">Lecture 4.2: Perimeter Calculations</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Week 3 */}
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div 
                          className="flex items-center justify-between mb-2 cursor-pointer"
                          onClick={() => toggleWeekExpansion(3)}
                        >
                          <div className="flex items-center space-x-2">
                            <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform ${
                              expandedWeeks.has(3) ? 'rotate-180' : ''
                            }`} />
                            <div className="font-medium text-gray-800">Week 3: Advanced Algebra</div>
                          </div>
                          <Badge variant="outline">Upcoming</Badge>
                        </div>
                        <div className="text-sm text-gray-600">Quadratic equations, factoring, inequalities</div>
                        <Progress value={0} className="mt-2" />
                        
                        {expandedWeeks.has(3) && (
                          <div className="mt-4 space-y-3 bg-white p-3 rounded-lg border border-gray-100">
                            <div>
                              <h5 className="font-medium text-gray-800 mb-2">Unit 5: Quadratic Equations</h5>
                              <div className="space-y-1 text-sm">
                                <div className="flex items-center space-x-2">
                                  <div className="w-3 h-3 rounded-full border-2 border-edu-gray-300"></div>
                                  <span className="text-edu-gray-600">Lecture 5.1: Introduction to Quadratics</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <div className="w-3 h-3 rounded-full border-2 border-edu-gray-300"></div>
                                  <span className="text-edu-gray-600">Lecture 5.2: Solving by Factoring</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <div className="w-3 h-3 rounded-full border-2 border-edu-gray-300"></div>
                                  <span className="text-edu-gray-600">Lecture 5.3: Quadratic Formula</span>
                                </div>
                              </div>
                            </div>
                            <div>
                              <h5 className="font-medium text-gray-800 mb-2">Unit 6: Inequalities</h5>
                              <div className="space-y-1 text-sm">
                                <div className="flex items-center space-x-2">
                                  <div className="w-3 h-3 rounded-full border-2 border-edu-gray-300"></div>
                                  <span className="text-edu-gray-600">Lecture 6.1: Linear Inequalities</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <div className="w-3 h-3 rounded-full border-2 border-edu-gray-300"></div>
                                  <span className="text-edu-gray-600">Lecture 6.2: Compound Inequalities</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Week 4 */}
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div 
                          className="flex items-center justify-between mb-2 cursor-pointer"
                          onClick={() => toggleWeekExpansion(4)}
                        >
                          <div className="flex items-center space-x-2">
                            <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform ${
                              expandedWeeks.has(4) ? 'rotate-180' : ''
                            }`} />
                            <div className="font-medium text-gray-800">Week 4: SAT Prep Review</div>
                          </div>
                          <Badge variant="outline">Upcoming</Badge>
                        </div>
                        <div className="text-sm text-gray-600">Mixed practice, timed tests, final review</div>
                        <Progress value={0} className="mt-2" />
                        
                        {expandedWeeks.has(4) && (
                          <div className="mt-4 space-y-3 bg-white p-3 rounded-lg border border-gray-100">
                            <div>
                              <h5 className="font-medium text-gray-800 mb-2">Unit 7: SAT Math Review</h5>
                              <div className="space-y-1 text-sm">
                                <div className="flex items-center space-x-2">
                                  <div className="w-3 h-3 rounded-full border-2 border-edu-gray-300"></div>
                                  <span className="text-edu-gray-600">Lecture 7.1: SAT Math Strategy Overview</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <div className="w-3 h-3 rounded-full border-2 border-edu-gray-300"></div>
                                  <span className="text-edu-gray-600">Lecture 7.2: Calculator vs No-Calculator Sections</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <div className="w-3 h-3 rounded-full border-2 border-edu-gray-300"></div>
                                  <span className="text-edu-gray-600">Lecture 7.3: Time Management Techniques</span>
                                </div>
                              </div>
                            </div>
                            <div>
                              <h5 className="font-medium text-gray-800 mb-2">Unit 8: Practice Tests</h5>
                              <div className="space-y-1 text-sm">
                                <div className="flex items-center space-x-2">
                                  <div className="w-3 h-3 rounded-full border-2 border-edu-gray-300"></div>
                                  <span className="text-edu-gray-600">Lecture 8.1: Full-Length Practice Test</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <div className="w-3 h-3 rounded-full border-2 border-edu-gray-300"></div>
                                  <span className="text-edu-gray-600">Lecture 8.2: Error Analysis and Review</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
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
            <Card className="border-2 border-edu-green-light bg-edu-green-ultralight">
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
                        <Card className="hover:bg-gray-50 transition-colors cursor-pointer group">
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
                <CardTitle className="flex items-center justify-center space-x-2">
                  <Trophy className="w-5 h-5" />
                  <span>Competitive Rankings</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Global AcePrep Ranking */}
                  <div className="text-center p-4 bg-edu-cyan-light rounded-lg">
                    <div className="mb-2">
                      <span className="text-lg font-bold text-edu-cyan">AcePrep Global</span>
                    </div>
                    <div className="text-2xl font-bold text-edu-cyan">#{dashboardData.rank}</div>
                    <div className="text-sm text-cyan-700">out of 12,847 students</div>
                    <div className="flex justify-center mt-2">
                      <Badge className="bg-edu-cyan text-white">
                        {dashboardData.currentLevel}
                      </Badge>
                    </div>
                  </div>

                  {/* State Ranking */}
                  <div className="text-center p-3 bg-edu-blue-light rounded-lg">
                    <div className="mb-2">
                      <span className="text-lg font-bold text-blue-800">California State</span>
                    </div>
                    <div className="text-xl font-bold text-blue-700">#127</div>
                    <div className="text-xs text-blue-600">out of 3,256 students</div>
                    <div className="text-xs text-blue-600 mt-1">Top 4% in state</div>
                  </div>

                  {/* School Ranking */}
                  <div className="text-center p-3 bg-edu-green-light rounded-lg">
                    <div className="mb-2">
                      <span className="text-lg font-bold text-green-800">Lincoln High School</span>
                    </div>
                    <div className="text-xl font-bold text-green-700">#3</div>
                    <div className="text-xs text-green-600">out of 156 students</div>
                    <div className="text-xs text-green-600 mt-1">Bronze Medal</div>
                  </div>

                  {/* Study Streak */}
                  <div className="text-center p-3 bg-edu-orange-light rounded-lg">
                    <div className="mb-2">
                      <span className="text-lg font-bold text-edu-orange">Study Streak</span>
                    </div>
                    <div className="text-xl font-bold text-edu-orange">{dashboardData.studyStreak} days</div>
                    <div className="text-xs text-edu-orange">Current streak</div>
                    <div className="text-xs text-edu-orange mt-1">Fire streak!</div>
                  </div>

                  {/* Performance Trend */}
                  <div className="text-center p-3 bg-edu-purple-light rounded-lg">
                    <div className="mb-2">
                      <span className="text-lg font-bold text-purple-800">This Week</span>
                    </div>
                    <div className="text-lg font-bold text-purple-700">+12 positions</div>
                    <div className="text-xs text-purple-600">Rising fast!</div>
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
                className="w-full p-6 h-auto bg-edu-blue hover:bg-edu-cyan text-white"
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
      
      <Footer />
    </div>
  );
}
