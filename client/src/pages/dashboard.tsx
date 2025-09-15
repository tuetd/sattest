import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import CourseCard from "@/components/course-card";
import AchievementBadge from "@/components/achievement-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  BookOpen, 
  Clock, 
  Award, 
  Flame,
  TrendingUp,
  Calendar,
  Target,
  CheckCircle,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronRight,
  ChevronLeft
} from "lucide-react";
import { Link } from "wouter";
import type { CourseWithSubject, Achievement, DashboardStats } from "@shared/schema";
import Footer from "@/components/footer";

interface DashboardData {
  stats: DashboardStats;
  currentCourses: (CourseWithSubject & { lessonsRemaining: number })[];
  recentAchievements: Achievement[];
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Goal Progress Card Component with Course Filter
function GoalProgressCard({ 
  selectedCourse, 
  setSelectedCourse,
  goalType,
  setGoalType,
  targetScore,
  setTargetScore,
  studyMonths,
  setStudyMonths
}: { 
  selectedCourse: 'algebra' | 'geometry' | 'SAT';
  setSelectedCourse: (course: 'algebra' | 'geometry' | 'SAT') => void;
  goalType: 'score' | 'time';
  setGoalType: (type: 'score' | 'time') => void;
  targetScore: number;
  setTargetScore: (score: number) => void;
  studyMonths: number;
  setStudyMonths: (months: number) => void;
}) {
  const [showSettings, setShowSettings] = useState(false);

  // Calculate target score based on study time
  const calculateTargetScore = (months: number) => {
    const baseScore = 1200;
    const maxScore = 1600;
    const scorePerMonth = (maxScore - baseScore) / 12; // Assuming 12 months for max improvement
    return Math.min(baseScore + (months * scorePerMonth), maxScore);
  };

  // Calculate study time based on target score
  const calculateStudyTime = (score: number) => {
    const baseScore = 1200;
    const maxScore = 1600;
    const scorePerMonth = (maxScore - baseScore) / 12;
    return Math.max(1, Math.ceil((score - baseScore) / scorePerMonth));
  };

  // Update target score when study time changes
  const handleStudyTimeChange = (months: number) => {
    setStudyMonths(months);
    if (goalType === 'time') {
      setTargetScore(Math.round(calculateTargetScore(months)));
    }
  };

  // Update study time when target score changes
  const handleTargetScoreChange = (score: number) => {
    setTargetScore(score);
    // Save target score to localStorage for access in mock tests
    try {
      localStorage.setItem('satTargetScore', score.toString());
    } catch (error) {
      console.error('Failed to save target score to localStorage:', error);
    }
    if (goalType === 'score') {
      setStudyMonths(calculateStudyTime(score));
    }
  };

  const courseData = {
    algebra: {
      name: 'Algebra',
      bgClass: 'bg-edu-blue-ultralight',
      borderClass: 'border-edu-blue',
      iconColorClass: 'text-edu-blue',
      progressColorClass: 'bg-edu-blue',
      textColorClass: 'text-edu-blue',
      progress: 72,
      target: 'Master Linear Functions',
      level: 'Intermediate',
      milestone: 'Complete 3 more algebra topics',
      milestoneProgress: 85,
      timeRemaining: '2 months',
      coursesRemaining: 3
    },
    geometry: {
      name: 'Geometry',
      bgClass: 'bg-edu-green-ultralight',
      borderClass: 'border-edu-green',
      iconColorClass: 'text-edu-green',
      progressColorClass: 'bg-edu-green',
      textColorClass: 'text-edu-green',
      progress: 85,
      target: 'Master Triangle Theorems',
      level: 'Advanced',
      milestone: 'Complete 2 more geometry topics',
      milestoneProgress: 90,
      timeRemaining: '1 month',
      coursesRemaining: 2
    },
    SAT: (() => {
      // Calculate current score and progress based on goal type
      const currentScore = goalType === 'score' ? 1200 + ((targetScore - 1200) * 0.68) : 1200 + (studyMonths * 33);
      const progressPercent = goalType === 'score' 
        ? Math.round(((currentScore - 1200) / (targetScore - 1200)) * 100)
        : Math.round((studyMonths <= 3 ? studyMonths / 3 : 1) * 100);
      
      // Calculate time remaining based on goal type
      const timeRemaining = goalType === 'score' 
        ? `${Math.ceil((targetScore - currentScore) / 33)} months`
        : `${studyMonths} months`;
      
      // Calculate milestone based on goal type
      const milestone = goalType === 'score'
        ? `Need +${targetScore - Math.round(currentScore)} points to reach target`
        : `${studyMonths} months of study to reach ~${Math.round(1200 + studyMonths * 33)}`;
      
      // Calculate courses remaining
      const monthsToTarget = goalType === 'score' 
        ? Math.ceil((targetScore - currentScore) / 33)
        : studyMonths;
      
      return {
        name: 'SAT Prep',
        bgClass: 'bg-edu-purple-ultralight',
        borderClass: 'border-edu-purple',
        iconColorClass: 'text-edu-purple',
        progressColorClass: 'bg-edu-purple',
        textColorClass: 'text-edu-purple',
        progress: progressPercent,
        target: goalType === 'score' 
          ? `Target SAT Score: ${targetScore}`
          : `SAT Study Plan: ${studyMonths} Months`,
        level: goalType === 'score' 
          ? `Current Score: ${Math.round(currentScore)} (${Math.round((currentScore/targetScore)*100)}% of target)`
          : `Expected: ~${Math.round(1200 + studyMonths * 33)}`,
        milestone,
        milestoneProgress: progressPercent,
        timeRemaining,
        coursesRemaining: Math.ceil(monthsToTarget * 1.5) // Estimate 1.5 courses per month
      };
    })()
  };

  const currentData = courseData[selectedCourse];

  return (
    <Card className={`border-2 ${currentData.borderClass} ${currentData.bgClass}`}>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center justify-between text-edu-gray-800">
          <div className="flex items-center space-x-3">
            <Target className={`w-6 h-6 ${currentData.iconColorClass}`} />
            <span className="text-xl">Learning Progress</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex space-x-2">
              <Button
                variant={selectedCourse === 'algebra' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCourse('algebra')}
                className="text-xs"
              >
                Algebra
              </Button>
              <Button
                variant={selectedCourse === 'geometry' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCourse('geometry')}
                className="text-xs"
              >
                Geometry
              </Button>
              <Button
                variant={selectedCourse === 'SAT' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCourse('SAT')}
                className="text-xs"
              >
                SAT Prep
              </Button>
            </div>

          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Goal Settings for SAT */}
        {selectedCourse === 'SAT' && showSettings && (
          <Card className="border border-edu-gray-200 bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Goal Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <RadioGroup value={goalType} onValueChange={(value: 'score' | 'time') => setGoalType(value)}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="score" id="score" />
                  <Label htmlFor="score">Set Target Score</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="time" id="time" />
                  <Label htmlFor="time">Set Study Duration</Label>
                </div>
              </RadioGroup>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="target-score">Target SAT Score</Label>
                  <Input
                    id="target-score"
                    type="number"
                    min="400"
                    max="1600"
                    value={targetScore}
                    onChange={(e) => handleTargetScoreChange(Number(e.target.value))}
                    disabled={goalType === 'time'}
                  />
                </div>
                <div>
                  <Label htmlFor="study-months">Study Duration (months)</Label>
                  <Input
                    id="study-months"
                    type="number"
                    min="1"
                    max="24"
                    value={studyMonths}
                    onChange={(e) => handleStudyTimeChange(Number(e.target.value))}
                    disabled={goalType === 'score'}
                  />
                </div>
              </div>
              
              <div className="text-sm text-edu-gray-600 bg-edu-light-blue p-3 rounded-lg">
                {goalType === 'score' 
                  ? `To reach ${targetScore}, you'll need approximately ${studyMonths} months of study.`
                  : `With ${studyMonths} months of study, you can expect to reach approximately ${targetScore}.`
                }
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div>
              <h3 className="text-2xl font-bold mb-1 text-edu-gray-800">{currentData.target}</h3>
              <p className="text-edu-gray-600">{currentData.level}</p>
              
              {/* SAT Goal Selection - Compact Inline Version */}
              {selectedCourse === 'SAT' && (
                <div className="bg-white border border-edu-gray-200 rounded-lg p-3 mt-3">
                  <div className="text-sm font-medium text-edu-gray-700 mb-2">Goal Estimator Settings</div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <Label htmlFor="quick-score" className="text-xs">Target Score</Label>
                      <Input
                        id="quick-score"
                        type="number"
                        min="400"
                        max="1600"
                        value={targetScore}
                        onChange={(e) => handleTargetScoreChange(Number(e.target.value))}
                        className="h-8 text-sm"
                        disabled={goalType === 'time'}
                      />
                    </div>
                    <div>
                      <Label htmlFor="quick-months" className="text-xs">Study Time (months)</Label>
                      <Input
                        id="quick-months"
                        type="number"
                        min="1"
                        max="24"
                        value={studyMonths}
                        onChange={(e) => handleStudyTimeChange(Number(e.target.value))}
                        className="h-8 text-sm"
                        disabled={goalType === 'score'}
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 mt-2 text-xs">
                    <label className="flex items-center space-x-1">
                      <input
                        type="radio"
                        name="goalType"
                        value="score"
                        checked={goalType === 'score'}
                        onChange={() => setGoalType('score')}
                        className="w-3 h-3"
                      />
                      <span>Set by score</span>
                    </label>
                    <label className="flex items-center space-x-1">
                      <input
                        type="radio"
                        name="goalType"
                        value="time"
                        checked={goalType === 'time'}
                        onChange={() => setGoalType('time')}
                        className="w-3 h-3"
                      />
                      <span>Set by time</span>
                    </label>
                  </div>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-edu-gray-700">
                <span>Progress</span>
                <span className="font-semibold">{currentData.progress}% Complete</span>
              </div>
              <Progress value={currentData.progress} className="h-4 [&>div]:bg-blue-600" />
            </div>
          </div>
          
          <div className="space-y-4">
            <div className={`${currentData.progressColorClass} rounded-lg p-4 text-center text-white`}>
              <div className="text-3xl font-bold mb-1">{currentData.progress}%</div>
              <div className="text-sm">Goal Achievement</div>
            </div>
            <div className="flex items-center justify-center space-x-2 text-sm text-edu-gray-700">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="font-medium">You're ahead of schedule!</span>
            </div>
          </div>
        </div>
        
        {/* Timeline Section */}
        <div className="bg-white border border-edu-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-edu-gray-800">Timeline to Target</h4>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-edu-gray-500" />
                <span className="text-sm font-medium text-edu-gray-700">{currentData.timeRemaining}</span>
              </div>
              <div className="flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-edu-gray-500" />
                <span className="text-sm font-medium text-edu-gray-700">{currentData.coursesRemaining} courses</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h5 className="font-medium mb-1 text-edu-gray-800">Next Milestone</h5>
              <p className="text-sm text-edu-gray-600">{currentData.milestone}</p>
            </div>
            <div className="text-right">
              <div className={`text-lg font-bold ${currentData.textColorClass}`}>{currentData.milestoneProgress}%</div>
              <div className="text-xs text-edu-gray-500">progress</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const [selectedCourse, setSelectedCourse] = useState<'algebra' | 'geometry' | 'SAT'>('algebra');
  const [goalType, setGoalType] = useState<'score' | 'time'>('score');
  const [targetScore, setTargetScore] = useState(() => {
    // Initialize from localStorage if available
    try {
      const stored = localStorage.getItem('satTargetScore');
      return stored ? parseInt(stored) : 1450;
    } catch {
      return 1450;
    }
  });
  const [studyMonths, setStudyMonths] = useState(3);
  const [progressView, setProgressView] = useState<'today' | 'week' | 'full'>('full');
  
  // Initialize localStorage with target score on mount
  useEffect(() => {
    try {
      localStorage.setItem('satTargetScore', targetScore.toString());
    } catch (error) {
      console.error('Failed to initialize target score in localStorage:', error);
    }
  }, [targetScore]);
  const [expandedDays, setExpandedDays] = useState<Set<string>>(new Set());
  const [currentWeekOffset, setCurrentWeekOffset] = useState<number>(0); // 0 = this week, -1 = last week, 1 = next week
  
  const toggleExpanded = (day: string) => {
    const newExpanded = new Set(expandedDays);
    if (newExpanded.has(day)) {
      newExpanded.delete(day);
    } else {
      newExpanded.add(day);
    }
    setExpandedDays(newExpanded);
  };

  const navigateWeek = (direction: 'forward' | 'backward') => {
    if (direction === 'forward') {
      setCurrentWeekOffset(currentWeekOffset + 1);
    } else {
      setCurrentWeekOffset(currentWeekOffset - 1);
    }
    setExpandedDays(new Set()); // Reset expanded days when changing weeks
  };

  const getWeekTitle = (offset: number) => {
    if (offset === 0) return 'This Week';
    if (offset === -1) return 'Last Week';
    if (offset === 1) return 'Next Week';
    if (offset < -1) return `${Math.abs(offset)} Weeks Ago`;
    return `${offset} Weeks From Now`;
  };
  
  // Mock data for when API is not available
  const mockDashboardData: DashboardData = {
    stats: {
      totalHours: 45,
      completedCourses: 3,
      currentStreak: 7,
      certificates: 2,
      weeklyProgress: [2, 3, 1, 4, 2, 1, 0],
      mockTestsCompleted: 5,
      practiceQuestions: 150
    },
    currentCourses: [
      {
        id: "1",
        title: "Algebra Fundamentals",
        description: "Master the basics of algebra",
        subject: { 
          id: "1",
          name: "Algebra",
          description: "Algebraic concepts and operations",
          icon: "📐",
          color: "#3B82F6"
        },
        lessonsRemaining: 5,
        progress: 75
      },
      {
        id: "2", 
        title: "Geometry Essentials",
        description: "Learn geometric concepts and proofs",
        subject: { 
          id: "2",
          name: "Geometry",
          description: "Geometric shapes and properties",
          icon: "📏",
          color: "#10B981"
        },
        lessonsRemaining: 3,
        progress: 85
      }
    ],
    recentAchievements: [
      {
        id: "1",
        title: "First Steps",
        description: "Complete your first lesson",
        icon: "🎯",
        earnedAt: new Date()
      },
      {
        id: "2",
        title: "Streak Master",
        description: "Maintain a 7-day study streak",
        icon: "🔥",
        earnedAt: new Date()
      }
    ]
  };

  const { data: dashboardData, isLoading } = useQuery<DashboardData>({
    queryKey: ["/api/dashboard"],
    queryFn: async () => {
      try {
        const response = await fetch("http://localhost:3001/api/dashboard");
        if (response.ok) {
          return response.json();
        }
      } catch (error) {
        console.log("API not available, using mock data");
      }
      return mockDashboardData;
    },
    retry: false,
    refetchOnWindowFocus: false,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-edu-cream">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-edu-gray-100 rounded w-1/3 mb-8"></div>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-64 bg-edu-gray-100 rounded-lg"></div>
                <div className="h-48 bg-edu-gray-100 rounded-lg"></div>
              </div>
              <div className="space-y-6">
                <div className="h-32 bg-edu-gray-100 rounded-lg"></div>
                <div className="h-48 bg-edu-gray-100 rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="min-h-screen bg-edu-cream">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-edu-gray-800 mb-4">Dashboard not available</h1>
            <Link to="/courses">
              <Button>Browse Courses</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const { stats, currentCourses, recentAchievements } = dashboardData;

  return (
    <div className="min-h-screen bg-edu-cream">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-edu-gray-800 mb-4">Learning Dashboard</h1>
          <p className="text-xl text-edu-gray-600">Track your progress and achievements</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Goal Progress Tracking with Filter */}
            <GoalProgressCard 
              selectedCourse={selectedCourse}
              setSelectedCourse={setSelectedCourse}
              goalType={goalType}
              setGoalType={setGoalType}
              targetScore={targetScore}
              setTargetScore={setTargetScore}
              studyMonths={studyMonths}
              setStudyMonths={setStudyMonths}
            />

            {/* Progress Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>Progress Summary - {selectedCourse === 'algebra' ? 'Algebra' : selectedCourse === 'geometry' ? 'Geometry' : 'SAT Prep'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {(() => {
                  const summaryData = {
                    algebra: {
                      accuracy: 82,
                      avgScore: 85,
                      topicsMastered: 8,
                      streak: 5,
                      bgColors: ['bg-blue-100', 'bg-blue-200', 'bg-indigo-100', 'bg-cyan-100'],
                      textColors: ['text-blue-600', 'text-blue-700', 'text-indigo-600', 'text-cyan-600']
                    },
                    geometry: {
                      accuracy: 89,
                      avgScore: 92,
                      topicsMastered: 15,
                      streak: 12,
                      bgColors: ['bg-green-100', 'bg-emerald-100', 'bg-teal-100', 'bg-lime-100'],
                      textColors: ['text-green-600', 'text-emerald-600', 'text-teal-600', 'text-lime-600']
                    },
                    SAT: {
                      accuracy: goalType === 'score' ? 76 : 72,
                      avgScore: goalType === 'score' ? 68 : 74,
                      topicsMastered: goalType === 'score' ? 4 : 6,
                      streak: goalType === 'score' ? 3 : 5,
                      bgColors: ['bg-purple-100', 'bg-violet-100', 'bg-fuchsia-100', 'bg-pink-100'],
                      textColors: ['text-purple-600', 'text-violet-600', 'text-fuchsia-600', 'text-pink-600']
                    }
                  };
                  
                  const data = summaryData[selectedCourse];
                  
                  return (
                    <div className="grid md:grid-cols-4 gap-4">
                      <div className={`text-center p-4 ${data.bgColors[0]} rounded-lg`}>
                        <div className={`text-2xl font-bold ${data.textColors[0]} mb-1`}>{data.accuracy}%</div>
                        <div className="text-sm text-edu-gray-600">Overall Accuracy</div>
                      </div>
                      <div className={`text-center p-4 ${data.bgColors[1]} rounded-lg`}>
                        <div className={`text-2xl font-bold ${data.textColors[1]} mb-1`}>{data.avgScore}%</div>
                        <div className="text-sm text-edu-gray-600">Average Score</div>
                      </div>
                      <div className={`text-center p-4 ${data.bgColors[2]} rounded-lg`}>
                        <div className={`text-2xl font-bold ${data.textColors[2]} mb-1`}>{data.topicsMastered}</div>
                        <div className="text-sm text-edu-gray-600">Topics Mastered</div>
                      </div>
                      <div className={`text-center p-4 ${data.bgColors[3]} rounded-lg`}>
                        <div className={`text-2xl font-bold ${data.textColors[3]} mb-1`}>{data.streak}</div>
                        <div className="text-sm text-edu-gray-600">Day Streak</div>
                      </div>
                    </div>
                  );
                })()}
              </CardContent>
            </Card>

            {/* Study Plan & Progress Visualization */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Target className="w-5 h-5" />
                    <span>Study Plan & Progress - {selectedCourse === 'algebra' ? 'Algebra' : selectedCourse === 'geometry' ? 'Geometry' : 'SAT Prep'}</span>
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant={progressView === 'today' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setProgressView('today')}
                      className={progressView === 'today' ? 'bg-edu-blue hover:bg-blue-700' : ''}
                    >
                      Today
                    </Button>
                    <Button
                      variant={progressView === 'week' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setProgressView('week')}
                      className={progressView === 'week' ? 'bg-edu-blue hover:bg-blue-700' : ''}
                    >
                      This Week
                    </Button>
                    <Button
                      variant={progressView === 'full' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setProgressView('full')}
                      className={progressView === 'full' ? 'bg-edu-blue hover:bg-blue-700' : ''}
                    >
                      Full Plan
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {(() => {
                  const studyPlanData = {
                    algebra: {
                      targetTitle: "Algebra Mastery Target",
                      currentStatus: "Intermediate Level • Chapter 8 of 12",
                      progressPercent: 72,
                      timeRemaining: "2 months",
                      bgColor: "bg-edu-blue",
                      textColor: "text-edu-blue",
                      borderColor: "border-edu-blue-light",
                      bgGradient: "bg-edu-blue-ultralight",
                      lessons: { completed: 15, total: 20, remaining: 5, progress: 75 },
                      practice: { completed: 320, total: 400, remaining: 80, progress: 80 },
                      mockTests: { completed: 3, total: 4, remaining: 1, progress: 75 },
                      weeklyPlan: [
                        { title: "Linear Equations Review", status: "completed", icon: "check" },
                        { title: "Quadratic Functions", status: "progress", icon: "clock" },
                        { title: "Polynomial Operations", status: "upcoming", icon: "circle" }
                      ]
                    },
                    geometry: {
                      targetTitle: "Geometry Excellence Target",
                      currentStatus: "Advanced Level • Chapter 10 of 12", 
                      progressPercent: 85,
                      timeRemaining: "1 month",
                      bgColor: "bg-edu-green",
                      textColor: "text-edu-green",
                      borderColor: "border-edu-green-light",
                      bgGradient: "bg-edu-green-ultralight",
                      lessons: { completed: 18, total: 20, remaining: 2, progress: 90 },
                      practice: { completed: 480, total: 500, remaining: 20, progress: 96 },
                      mockTests: { completed: 5, total: 6, remaining: 1, progress: 83 },
                      weeklyPlan: [
                        { title: "Triangle Theorems", status: "completed", icon: "check" },
                        { title: "Circle Properties", status: "progress", icon: "clock" },
                        { title: "Area & Volume", status: "upcoming", icon: "circle" }
                      ]
                    },
                    SAT: (() => {
                      const currentScore = goalType === 'score' ? 1200 + ((targetScore - 1200) * 0.68) : 1200 + (studyMonths * 33);
                      const progressPercent = goalType === 'score' 
                        ? Math.round(((currentScore - 1200) / (targetScore - 1200)) * 100)
                        : Math.round((studyMonths <= 3 ? studyMonths / 3 : 1) * 100);
                      
                      const lessonProgress = goalType === 'score' 
                        ? { completed: Math.round(24 * progressPercent / 100), total: 24, progress: progressPercent }
                        : { completed: Math.round(studyMonths * 6), total: studyMonths * 8, progress: 75 };
                      
                      const practiceProgress = goalType === 'score'
                        ? { completed: Math.round(600 * progressPercent / 100), total: 600, progress: progressPercent }
                        : { completed: Math.round(studyMonths * 150), total: studyMonths * 200, progress: 75 };
                      
                      const mockTestProgress = goalType === 'score'
                        ? { completed: Math.round(6 * progressPercent / 100), total: 6, progress: progressPercent }
                        : { completed: Math.round(studyMonths * 1.5), total: studyMonths * 2, progress: 75 };

                      return {
                        targetTitle: goalType === 'score' 
                          ? `SAT Math Target: ${targetScore}`
                          : `SAT Study Plan: ${studyMonths} Months`,
                        currentStatus: goalType === 'score'
                          ? `Current Score: ${Math.round(currentScore)} • ${Math.round((currentScore/targetScore)*100)}% of target goal`
                          : `Study Duration: ${studyMonths} months • Expected Score: ~${Math.round(1200 + studyMonths * 33)}`,
                        progressPercent,
                        timeRemaining: goalType === 'score' 
                          ? `${Math.ceil((targetScore - currentScore) / 33)} months`
                          : `${studyMonths} months`,
                        bgColor: "bg-edu-purple",
                        textColor: "text-edu-purple",
                        borderColor: "border-edu-purple-light", 
                        bgGradient: "bg-edu-purple-ultralight",
                        lessons: { 
                          completed: lessonProgress.completed, 
                          total: lessonProgress.total, 
                          remaining: lessonProgress.total - lessonProgress.completed, 
                          progress: lessonProgress.progress 
                        },
                        practice: { 
                          completed: practiceProgress.completed, 
                          total: practiceProgress.total, 
                          remaining: practiceProgress.total - practiceProgress.completed, 
                          progress: practiceProgress.progress 
                        },
                        mockTests: { 
                          completed: mockTestProgress.completed, 
                          total: mockTestProgress.total, 
                          remaining: mockTestProgress.total - mockTestProgress.completed, 
                          progress: mockTestProgress.progress 
                        },
                        weeklyPlan: goalType === 'score' ? [
                          { title: "Focus on Weak Areas", status: "completed", icon: "check" },
                          { title: "Targeted Practice Sets", status: "progress", icon: "clock" },
                          { title: "Score-Focused Mock Test", status: "upcoming", icon: "circle" }
                        ] : [
                          { title: "Systematic Chapter Review", status: "completed", icon: "check" },
                          { title: "Comprehensive Practice", status: "progress", icon: "clock" },
                          { title: "Monthly Progress Test", status: "upcoming", icon: "circle" }
                        ]
                      };
                    })()
                  };
                  
                  const data = studyPlanData[selectedCourse];

                  // Define view-specific data
                  const getViewSpecificData = () => {
                    switch (progressView) {
                      case 'today':
                        const todayUnits = {
                          algebra: [
                            { unit: "Linear Equations - Chapter 3", status: "completed" },
                            { unit: "Quadratic Functions - Chapter 4", status: "progress" },
                            { unit: "Polynomial Operations - Chapter 5", status: "pending" }
                          ],
                          geometry: [
                            { unit: "Triangle Properties - Chapter 8", status: "completed" },
                            { unit: "Circle Theorems - Chapter 9", status: "progress" },
                            { unit: "Area & Perimeter - Chapter 10", status: "pending" }
                          ],
                          SAT: [
                            { unit: "Algebra Review - Functions", status: "completed" },
                            { unit: "Geometry - Coordinate Plane", status: "progress" },
                            { unit: "Data Analysis - Statistics", status: "pending" }
                          ]
                        };
                        return {
                          title: `Today's Study Units - ${selectedCourse === 'algebra' ? 'Algebra' : selectedCourse === 'geometry' ? 'Geometry' : 'SAT Prep'}`,
                          units: todayUnits[selectedCourse],
                          timeSpent: "1h 25m",
                          targetTime: "2h 0m"
                        };
                      case 'week':
                        const getWeeklyUnits = (offset: number) => {
                          // Generate different content based on week offset
                          const baseStatuses = offset === 0 ? ['completed', 'completed', 'progress', 'pending', 'pending'] :
                                             offset === -1 ? ['completed', 'completed', 'completed', 'completed', 'completed'] :
                                             ['pending', 'pending', 'pending', 'pending', 'pending'];
                          
                          const weekTopics = {
                            current: {
                              algebra: ['Linear Equations', 'Quadratic Functions', 'Practice Test', 'Review Session', 'Mock Test'],
                              geometry: ['Triangle Properties', 'Circle Theorems', 'Area Calculations', 'Review Session', 'Mock Test'],
                              SAT: ['Algebra Review', 'Geometry Review', 'Data Analysis', 'Practice Test', 'Review and Strategy']
                            },
                            past: {
                              algebra: ['Basic Algebra', 'Polynomial Operations', 'Systems of Equations', 'Factoring', 'Practice Test'],
                              geometry: ['Basic Shapes', 'Angles and Lines', 'Coordinate Geometry', 'Similarity', 'Practice Test'],
                              SAT: ['Math Fundamentals', 'Problem Solving', 'Heart of Algebra', 'Passport to Advanced Math', 'Additional Topics']
                            },
                            future: {
                              algebra: ['Advanced Functions', 'Logarithms', 'Sequences and Series', 'Complex Numbers', 'Advanced Test'],
                              geometry: ['3D Geometry', 'Transformations', 'Advanced Theorems', 'Coordinate Geometry', 'Final Assessment'],
                              SAT: ['Advanced Practice', 'Test Strategies', 'Time Management', 'Full Practice Test', 'Final Review']
                            }
                          };
                          
                          const currentTopics = offset === 0 ? weekTopics.current : 
                                              offset < 0 ? weekTopics.past : weekTopics.future;
                          
                          return {
                            algebra: [
                            { 
                              day: "Monday", 
                              topic: currentTopics.algebra[0], 
                              status: baseStatuses[0],
                              units: [
                                { name: "Solving Basic Linear Equations", status: "completed" },
                                { name: "Graphing Linear Functions", status: "completed" },
                                { name: "Word Problems with Linear Equations", status: "completed" }
                              ]
                            },
                            { 
                              day: "Tuesday", 
                              topic: currentTopics.algebra[1], 
                              status: baseStatuses[1],
                              units: [
                                { name: "Introduction to Quadratics", status: "completed" },
                                { name: "Factoring Quadratic Expressions", status: "completed" },
                                { name: "Quadratic Formula", status: "progress" }
                              ]
                            },
                            { 
                              day: "Wednesday", 
                              topic: currentTopics.algebra[2], 
                              status: baseStatuses[2],
                              units: [
                                { name: "Mixed Practice Problems", status: "completed" },
                                { name: "Timed Practice Session", status: "progress" },
                                { name: "Review Incorrect Answers", status: "pending" }
                              ]
                            },
                            { 
                              day: "Thursday", 
                              topic: "Review Session", 
                              status: "pending",
                              units: [
                                { name: "Review Linear Equations", status: "pending" },
                                { name: "Review Quadratic Functions", status: "pending" },
                                { name: "Practice Mixed Problems", status: "pending" }
                              ]
                            },
                            { 
                              day: "Friday", 
                              topic: "Mock Test", 
                              status: "pending",
                              units: [
                                { name: "Full Practice Test", status: "pending" },
                                { name: "Performance Analysis", status: "pending" },
                                { name: "Study Plan Update", status: "pending" }
                              ]
                            }
                          ],
                          geometry: [
                            { 
                              day: "Monday", 
                              topic: "Triangle Properties", 
                              status: "completed",
                              units: [
                                { name: "Triangle Types and Classification", status: "completed" },
                                { name: "Pythagorean Theorem", status: "completed" },
                                { name: "Triangle Inequality", status: "completed" }
                              ]
                            },
                            { 
                              day: "Tuesday", 
                              topic: "Circle Theorems", 
                              status: "completed",
                              units: [
                                { name: "Circle Properties", status: "completed" },
                                { name: "Arc and Angle Relationships", status: "completed" },
                                { name: "Inscribed and Central Angles", status: "progress" }
                              ]
                            },
                            { 
                              day: "Wednesday", 
                              topic: "Area Calculations", 
                              status: "progress",
                              units: [
                                { name: "Triangle Area Formulas", status: "completed" },
                                { name: "Circle Area and Circumference", status: "progress" },
                                { name: "Composite Shapes", status: "pending" }
                              ]
                            },
                            { 
                              day: "Thursday", 
                              topic: "Review Session", 
                              status: "pending",
                              units: [
                                { name: "Review Triangle Properties", status: "pending" },
                                { name: "Review Circle Theorems", status: "pending" },
                                { name: "Practice Area Problems", status: "pending" }
                              ]
                            },
                            { 
                              day: "Friday", 
                              topic: "Mock Test", 
                              status: "pending",
                              units: [
                                { name: "Geometry Practice Test", status: "pending" },
                                { name: "Performance Analysis", status: "pending" },
                                { name: "Weak Areas Identification", status: "pending" }
                              ]
                            }
                          ],
                          SAT: [
                            { 
                              day: "Monday", 
                              topic: "Algebra Review", 
                              status: "completed",
                              units: [
                                { name: "Linear Functions Review", status: "completed" },
                                { name: "Systems of Equations", status: "completed" },
                                { name: "Exponential Functions", status: "completed" }
                              ]
                            },
                            { 
                              day: "Tuesday", 
                              topic: "Geometry Review", 
                              status: "completed",
                              units: [
                                { name: "Coordinate Geometry", status: "completed" },
                                { name: "Volume and Surface Area", status: "completed" },
                                { name: "Trigonometry Basics", status: "progress" }
                              ]
                            },
                            { 
                              day: "Wednesday", 
                              topic: "Data Analysis", 
                              status: "progress",
                              units: [
                                { name: "Statistics and Probability", status: "completed" },
                                { name: "Data Interpretation", status: "progress" },
                                { name: "Scatterplots and Correlation", status: "pending" }
                              ]
                            },
                            { 
                              day: "Thursday", 
                              topic: "Practice Test", 
                              status: "pending",
                              units: [
                                { name: "Full SAT Math Section", status: "pending" },
                                { name: "Calculator vs No-Calculator", status: "pending" },
                                { name: "Time Management Practice", status: "pending" }
                              ]
                            },
                            { 
                              day: "Friday", 
                              topic: "Review and Strategy", 
                              status: "pending",
                              units: [
                                { name: "Review Incorrect Answers", status: "pending" },
                                { name: "Test-Taking Strategies", status: "pending" },
                                { name: "Final Prep for Next Test", status: "pending" }
                              ]
                            }
                          ]
                        };
                        };
                        
                        const weeklyUnits = getWeeklyUnits(currentWeekOffset);
                        return {
                          title: `${getWeekTitle(currentWeekOffset)}'s ${selectedCourse === 'algebra' ? 'Algebra' : selectedCourse === 'geometry' ? 'Geometry' : 'SAT'} Progress`,
                          weeklyUnits: weeklyUnits[selectedCourse],
                          timeSpent: "6h 45m",
                          targetTime: "10h 0m"
                        };
                      default:
                        return null;
                    }
                  };

                  const viewData = getViewSpecificData();
                  
                  return (
                    <div className="space-y-4">
                      {viewData ? (
                        // Today/This Week View
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div>
                                <h3 className="text-lg font-semibold text-edu-gray-800">{viewData.title}</h3>
                                <p className="text-sm text-edu-gray-600">Time spent: {viewData.timeSpent} / {viewData.targetTime}</p>
                              </div>
                              
                              {/* Week Navigation Buttons - Only show for weekly view */}
                              {progressView === 'week' && (
                                <div className="flex items-center space-x-2">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => navigateWeek('backward')}
                                    className="h-8 w-8 p-0"
                                    data-testid="button-previous-week"
                                  >
                                    <ChevronLeft className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => navigateWeek('forward')}
                                    className="h-8 w-8 p-0"
                                    data-testid="button-next-week"
                                  >
                                    <ChevronRight className="w-4 h-4" />
                                  </Button>
                                </div>
                              )}
                            </div>
                            <div className="text-right">
                              <div className={`text-2xl font-bold ${data.textColor}`}>
                                {viewData.units ? 
                                  Math.round((viewData.units.filter(u => u.status === 'completed').length / viewData.units.length) * 100) :
                                  viewData.weeklyUnits ? 
                                    Math.round((viewData.weeklyUnits.filter(d => d.status === 'completed').length / viewData.weeklyUnits.length) * 100) :
                                  viewData.tasks ? 
                                    Math.round((viewData.tasks.filter(t => t.status === 'completed').length / viewData.tasks.length) * 100) :
                                    0
                                }%
                              </div>
                              <div className="text-xs text-edu-gray-500">Complete</div>
                            </div>
                          </div>

                          {/* Progress Bar */}
                          <div className="space-y-2">
                            <div className="flex justify-between text-xs text-edu-gray-600">
                              <span>Progress toward target</span>
                              <span>
                                {viewData.units ? 
                                  Math.round((viewData.units.filter(u => u.status === 'completed').length / viewData.units.length) * 100) :
                                  viewData.weeklyUnits ? 
                                    Math.round((viewData.weeklyUnits.filter(d => d.status === 'completed').length / viewData.weeklyUnits.length) * 100) :
                                  viewData.tasks ? 
                                    Math.round((viewData.tasks.filter(t => t.status === 'completed').length / viewData.tasks.length) * 100) :
                                    0
                                }% Complete
                              </span>
                            </div>
                            <div className="relative">
                              <div className="h-3 bg-edu-gray-100 rounded-full overflow-hidden">
                                <div className={`h-full ${data.bgColor} rounded-full relative`} 
                                     style={{width: `${viewData.units ? 
                                       Math.round((viewData.units.filter(u => u.status === 'completed').length / viewData.units.length) * 100) :
                                       viewData.weeklyUnits ? 
                                         Math.round((viewData.weeklyUnits.filter(d => d.status === 'completed').length / viewData.weeklyUnits.length) * 100) :
                                       viewData.tasks ? 
                                         Math.round((viewData.tasks.filter(t => t.status === 'completed').length / viewData.tasks.length) * 100) :
                                         0
                                     }%`}}>
                                  <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full"></div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Study Units List */}
                          <div className="space-y-2">
                            {viewData.units ? viewData.units.map((unit, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-edu-gray-100">
                                <div className="flex items-center space-x-3">
                                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                    unit.status === 'completed' ? 'bg-edu-green-light text-edu-green' :
                                    unit.status === 'progress' ? 'bg-edu-blue-light text-edu-blue' :
                                    'bg-orange-100 text-orange-600'
                                  }`}>
                                    {unit.status === 'completed' ? <CheckCircle className="w-4 h-4" /> :
                                     unit.status === 'progress' ? <Clock className="w-4 h-4" /> :
                                     <BookOpen className="w-4 h-4" />}
                                  </div>
                                  <span className="text-sm font-medium text-edu-gray-800">{unit.unit}</span>
                                </div>
                                <span className={`text-xs px-2 py-1 rounded ${
                                  unit.status === 'completed' ? 'bg-edu-green-light text-edu-green' :
                                  unit.status === 'progress' ? 'bg-edu-blue-light text-edu-blue' :
                                  'bg-orange-100 text-orange-700'
                                }`}>
                                  {unit.status === 'completed' ? 'Completed' :
                                   unit.status === 'progress' ? 'In Progress' : 'To Study'}
                                </span>
                              </div>
                            )) : viewData.weeklyUnits ? viewData.weeklyUnits.map((dayData, index) => (
                              <div key={index} className="bg-white rounded-lg border border-edu-gray-100 overflow-hidden">
                                {/* Day Header with Dropdown */}
                                <div 
                                  className="flex items-center justify-between p-3 cursor-pointer hover:bg-edu-gray-50"
                                  onClick={() => toggleExpanded(dayData.day)}
                                >
                                  <div className="flex items-center space-x-3">
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                      dayData.status === 'completed' ? 'bg-edu-green-light text-edu-green' :
                                      dayData.status === 'progress' ? 'bg-edu-blue-light text-edu-blue' :
                                      'bg-gray-100 text-gray-400'
                                    }`}>
                                      {dayData.status === 'completed' ? <CheckCircle className="w-4 h-4" /> :
                                       dayData.status === 'progress' ? <Clock className="w-4 h-4" /> :
                                       <Calendar className="w-4 h-4" />}
                                    </div>
                                    <div>
                                      <span className="text-sm font-medium text-edu-gray-800">{dayData.day}: {dayData.topic}</span>
                                      <div className="text-xs text-edu-gray-500">
                                        {dayData.units.filter(u => u.status === 'completed').length} / {dayData.units.length} units completed
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <span className={`text-xs px-2 py-1 rounded ${
                                      dayData.status === 'completed' ? 'bg-edu-green-light text-edu-green' :
                                      dayData.status === 'progress' ? 'bg-edu-blue-light text-edu-blue' :
                                      'bg-gray-100 text-gray-700'
                                    }`}>
                                      {dayData.status === 'completed' ? 'Completed' :
                                       dayData.status === 'progress' ? 'In Progress' : 'Upcoming'}
                                    </span>
                                    {expandedDays.has(dayData.day) ? (
                                      <ChevronDown className="w-4 h-4 text-edu-gray-400" />
                                    ) : (
                                      <ChevronRight className="w-4 h-4 text-edu-gray-400" />
                                    )}
                                  </div>
                                </div>
                                
                                {/* Expanded Units */}
                                {expandedDays.has(dayData.day) && (
                                  <div className="border-t border-edu-gray-100 bg-edu-gray-25 p-3">
                                    <div className="space-y-2">
                                      {dayData.units.map((unit, unitIndex) => (
                                        <div key={unitIndex} className="flex items-center justify-between p-2 bg-white rounded border border-edu-gray-100">
                                          <div className="flex items-center space-x-2">
                                            <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                                              unit.status === 'completed' ? 'bg-edu-green-light text-edu-green' :
                                              unit.status === 'progress' ? 'bg-edu-blue-light text-edu-blue' :
                                              'bg-orange-100 text-orange-600'
                                            }`}>
                                              {unit.status === 'completed' ? <CheckCircle className="w-3 h-3" /> :
                                               unit.status === 'progress' ? <Clock className="w-3 h-3" /> :
                                               <BookOpen className="w-3 h-3" />}
                                            </div>
                                            <span className="text-xs text-edu-gray-800">{unit.name}</span>
                                          </div>
                                          <span className={`text-xs px-1.5 py-0.5 rounded ${
                                            unit.status === 'completed' ? 'bg-edu-green-light text-edu-green' :
                                            unit.status === 'progress' ? 'bg-edu-blue-light text-edu-blue' :
                                            'bg-orange-100 text-orange-700'
                                          }`}>
                                            {unit.status === 'completed' ? 'Done' :
                                             unit.status === 'progress' ? 'Active' : 'Todo'}
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            )) : viewData.tasks && viewData.tasks.map((task, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-edu-gray-100">
                                <div className="flex items-center space-x-3">
                                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                    task.status === 'completed' ? 'bg-edu-green-light text-edu-green' :
                                    task.status === 'progress' ? 'bg-edu-blue-light text-edu-blue' :
                                    'bg-gray-100 text-gray-400'
                                  }`}>
                                    {task.status === 'completed' ? <CheckCircle className="w-4 h-4" /> :
                                     task.status === 'progress' ? <Clock className="w-4 h-4" /> :
                                     <span className="w-2 h-2 bg-gray-400 rounded-full"></span>}
                                  </div>
                                  <span className="text-sm font-medium text-edu-gray-800">{task.name}</span>
                                </div>
                                <span className="text-xs text-edu-gray-500">
                                  {task.completed}/{task.total}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        // Full Plan View
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="text-lg font-semibold text-edu-gray-800">{data.targetTitle}</h3>
                              <p className="text-sm text-edu-gray-600">{data.currentStatus}</p>
                            </div>
                            <div className="text-right">
                              <div className={`text-2xl font-bold ${data.textColor}`}>{data.progressPercent}%</div>
                              <div className="text-xs text-edu-gray-500">Complete</div>
                            </div>
                          </div>
                      
                      {/* Progress Bar with Segments */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-edu-gray-600">
                          <span>Progress toward target</span>
                          <span>{data.progressPercent}% Complete</span>
                        </div>
                        <div className="relative">
                          <div className="h-3 bg-edu-gray-100 rounded-full overflow-hidden">
                            <div className={`h-full ${data.bgColor} rounded-full relative`} 
                                 style={{width: `${data.progressPercent}%`}}>
                              <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full"></div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Countdown Timer */}
                      <div className={`${data.bgGradient} border ${data.borderColor} rounded-lg p-4`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className={`w-10 h-10 ${data.bgColor} rounded-full flex items-center justify-center`}>
                              <Clock className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-edu-gray-800">Time to Target</h4>
                              <p className="text-sm text-edu-gray-600">Based on current progress</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className={`text-2xl font-bold ${data.textColor}`}>{data.timeRemaining}</div>
                            <div className="text-xs text-edu-gray-500">remaining</div>
                          </div>
                        </div>
                      </div>

                      {/* Study Plan Breakdown */}
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className={`bg-${selectedCourse === 'algebra' ? 'blue' : selectedCourse === 'geometry' ? 'green' : 'purple'}-50 border border-${selectedCourse === 'algebra' ? 'blue' : selectedCourse === 'geometry' ? 'green' : 'purple'}-300 rounded-lg p-4`}>
                          <div className="flex items-center space-x-2 mb-2">
                            <BookOpen className={`w-4 h-4 ${data.textColor}`} />
                            <h4 className="font-medium text-edu-gray-800">Lessons</h4>
                          </div>
                          <div className={`text-xl font-bold ${data.textColor} mb-1`}>
                            {data.lessons.completed} / {data.lessons.total}
                          </div>
                          <div className="text-xs text-edu-gray-600">{data.lessons.remaining} lessons remaining</div>
                          <Progress value={data.lessons.progress} className={`h-2 mt-2 [&>div]:bg-${selectedCourse === 'algebra' ? 'blue' : selectedCourse === 'geometry' ? 'green' : 'purple'}-600`} />
                        </div>
                        
                        <div className={`bg-${selectedCourse === 'algebra' ? 'indigo' : selectedCourse === 'geometry' ? 'emerald' : 'violet'}-50 border border-${selectedCourse === 'algebra' ? 'indigo' : selectedCourse === 'geometry' ? 'emerald' : 'violet'}-300 rounded-lg p-4`}>
                          <div className="flex items-center space-x-2 mb-2">
                            <Target className={`w-4 h-4 ${selectedCourse === 'algebra' ? 'text-indigo-600' : selectedCourse === 'geometry' ? 'text-emerald-600' : 'text-violet-600'}`} />
                            <h4 className="font-medium text-edu-gray-800">Practice</h4>
                          </div>
                          <div className={`text-xl font-bold ${selectedCourse === 'algebra' ? 'text-indigo-600' : selectedCourse === 'geometry' ? 'text-emerald-600' : 'text-violet-600'} mb-1`}>
                            {data.practice.completed} / {data.practice.total}
                          </div>
                          <div className="text-xs text-edu-gray-600">{data.practice.remaining} questions left</div>
                          <Progress value={data.practice.progress} className={`h-2 mt-2 [&>div]:bg-${selectedCourse === 'algebra' ? 'indigo' : selectedCourse === 'geometry' ? 'emerald' : 'violet'}-600`} />
                        </div>
                        
                        <div className={`bg-${selectedCourse === 'algebra' ? 'cyan' : selectedCourse === 'geometry' ? 'teal' : 'fuchsia'}-50 border border-${selectedCourse === 'algebra' ? 'cyan' : selectedCourse === 'geometry' ? 'teal' : 'fuchsia'}-300 rounded-lg p-4`}>
                          <div className="flex items-center space-x-2 mb-2">
                            <Award className={`w-4 h-4 ${selectedCourse === 'algebra' ? 'text-cyan-600' : selectedCourse === 'geometry' ? 'text-teal-600' : 'text-fuchsia-600'}`} />
                            <h4 className="font-medium text-edu-gray-800">Mock Tests</h4>
                          </div>
                          <div className={`text-xl font-bold ${selectedCourse === 'algebra' ? 'text-cyan-600' : selectedCourse === 'geometry' ? 'text-teal-600' : 'text-fuchsia-600'} mb-1`}>
                            {data.mockTests.completed} / {data.mockTests.total}
                          </div>
                          <div className="text-xs text-edu-gray-600">{data.mockTests.remaining} tests remaining</div>
                          <Progress value={data.mockTests.progress} className={`h-2 mt-2 [&>div]:bg-${selectedCourse === 'algebra' ? 'cyan' : selectedCourse === 'geometry' ? 'teal' : 'fuchsia'}-600`} />
                        </div>
                      </div>

                      {/* Weekly Schedule with Navigation */}
                      <div className="bg-white border border-edu-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-edu-gray-800">
                            {currentWeekOffset === 0 ? "This Week's Plan" :
                             currentWeekOffset === -1 ? "Last Week's Plan" :
                             currentWeekOffset === 1 ? "Next Week's Plan" :
                             currentWeekOffset < 0 ? `${Math.abs(currentWeekOffset)} Weeks Ago` :
                             `${currentWeekOffset} Weeks Ahead`}
                          </h4>
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => navigateWeek('backward')}
                              className="h-7 w-7 p-0"
                              data-testid="previous-week"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => navigateWeek('forward')}
                              className="h-7 w-7 p-0"
                              data-testid="next-week"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="space-y-2">
                          {(() => {
                            // Generate weekly plan based on current week offset
                            const getWeeklyPlan = (weekOffset: number) => {
                              if (weekOffset === 0) {
                                return data.weeklyPlan; // Current week data
                              } else if (weekOffset === -1) {
                                // Last week - mostly completed
                                return [
                                  { title: 'Linear Systems Review', status: 'completed', icon: 'check' },
                                  { title: 'Graphing Functions', status: 'completed', icon: 'check' },
                                  { title: 'Word Problems Practice', status: 'completed', icon: 'check' },
                                  { title: 'Quiz: Linear Algebra', status: 'completed', icon: 'check' }
                                ];
                              } else if (weekOffset === 1) {
                                // Next week - all upcoming
                                return [
                                  { title: 'Exponential Functions', status: 'upcoming', icon: 'circle' },
                                  { title: 'Logarithmic Functions', status: 'upcoming', icon: 'circle' },
                                  { title: 'Function Transformations', status: 'upcoming', icon: 'circle' },
                                  { title: 'Practice Test #3', status: 'upcoming', icon: 'circle' }
                                ];
                              } else if (weekOffset === -2) {
                                // Two weeks ago
                                return [
                                  { title: 'Factoring Review', status: 'completed', icon: 'check' },
                                  { title: 'Quadratic Formula', status: 'completed', icon: 'check' },
                                  { title: 'Completing the Square', status: 'completed', icon: 'check' },
                                  { title: 'Mock Test #1', status: 'completed', icon: 'check' }
                                ];
                              } else if (weekOffset === 2) {
                                // Two weeks ahead
                                return [
                                  { title: 'Rational Functions', status: 'upcoming', icon: 'circle' },
                                  { title: 'Sequences and Series', status: 'upcoming', icon: 'circle' },
                                  { title: 'Probability Basics', status: 'upcoming', icon: 'circle' },
                                  { title: 'Comprehensive Review', status: 'upcoming', icon: 'circle' }
                                ];
                              } else {
                                // Default plan for other weeks
                                return [
                                  { title: 'Topic Review', status: 'upcoming', icon: 'circle' },
                                  { title: 'Practice Problems', status: 'upcoming', icon: 'circle' },
                                  { title: 'Assessment', status: 'upcoming', icon: 'circle' }
                                ];
                              }
                            };

                            const weekPlan = getWeeklyPlan(currentWeekOffset);
                            
                            return weekPlan.map((item, index) => (
                              <div key={index} className={`flex items-center justify-between p-2 rounded ${
                                item.status === 'completed' ? 'bg-green-50 border border-green-200' :
                                item.status === 'progress' ? 'bg-yellow-50 border border-yellow-200' :
                                'bg-edu-gray-50'
                              }`}>
                                <div className="flex items-center space-x-2">
                                  {item.icon === 'check' && <CheckCircle className="w-4 h-4 text-green-500" />}
                                  {item.icon === 'clock' && <Clock className="w-4 h-4 text-orange-500" />}
                                  {item.icon === 'circle' && <div className="w-4 h-4 rounded-full border-2 border-edu-gray-300"></div>}
                                  <span className="text-sm">{item.title}</span>
                                </div>
                                <span className={`text-xs px-2 py-1 rounded ${
                                  item.status === 'completed' ? 'bg-edu-green-light text-edu-green' :
                                  item.status === 'progress' ? 'bg-edu-blue-light text-edu-blue' :
                                  'bg-gray-100 text-gray-700'
                                }`}>
                                  {item.status === 'completed' ? 'Completed' : 
                                   item.status === 'progress' ? 'In Progress' : 'Upcoming'}
                                </span>
                              </div>
                            ));
                          })()}
                        </div>
                        {currentWeekOffset !== 0 && (
                          <div className="mt-3 pt-3 border-t border-edu-gray-100">
                            <div className="flex items-center justify-center">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setCurrentWeekOffset(0)}
                                className="text-xs"
                                data-testid="back-to-current-week"
                              >
                                <Calendar className="w-3 h-3 mr-1" />
                                Back to Current Week
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </CardContent>
            </Card>

            {/* Weekly Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Weekly Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {DAYS.map((day, index) => (
                    <div key={day} className="text-center">
                      <div className="text-xs text-edu-gray-600 mb-2">{day}</div>
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        stats.weeklyProgress[index] > 0 
                          ? stats.weeklyProgress[index] >= 4 
                            ? 'bg-edu-success' 
                            : stats.weeklyProgress[index] >= 2 
                            ? 'bg-edu-blue' 
                            : 'bg-edu-warning'
                          : 'bg-edu-gray-100'
                      }`}>
                        <span className={`text-xs font-bold ${
                          stats.weeklyProgress[index] > 0 ? 'text-white' : 'text-edu-gray-600'
                        }`}>
                          {stats.weeklyProgress[index]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-edu-gray-600">
                  {stats.weeklyProgress.reduce((a, b) => a + b, 0)} lessons completed this week • 
                  <span className="text-edu-green font-semibold ml-1">+12%</span> from last week
                </p>
              </CardContent>
            </Card>


          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Learning Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Learning Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-edu-gray-600" />
                      <span className="text-edu-gray-600">Total Hours</span>
                    </div>
                    <span className="font-bold text-edu-gray-800">{stats.totalHours}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <BookOpen className="w-4 h-4 text-edu-gray-600" />
                      <span className="text-edu-gray-600">Courses Completed</span>
                    </div>
                    <span className="font-bold text-edu-gray-800">{stats.completedCourses}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <Flame className="w-4 h-4 text-edu-warning" />
                      <span className="text-edu-gray-600">Current Streak</span>
                    </div>
                    <span className="font-bold text-edu-warning">{stats.currentStreak} days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <Award className="w-4 h-4 text-edu-green" />
                      <span className="text-edu-gray-600">Certificates</span>
                    </div>
                    <span className="font-bold text-edu-green">{stats.certificates}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Achievements */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Recent Achievements</CardTitle>
                  <Button variant="ghost" size="sm">View All</Button>
                </div>
              </CardHeader>
              <CardContent>
                {recentAchievements.length > 0 ? (
                  <div className="space-y-3">
                    {recentAchievements.map((achievement) => (
                      <AchievementBadge key={achievement.id} achievement={achievement} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <Award className="w-8 h-8 text-edu-gray-600 mx-auto mb-2" />
                    <p className="text-sm text-edu-gray-600">No achievements yet</p>
                    <p className="text-xs text-edu-gray-600">Complete lessons to earn badges</p>
                  </div>
                )}
              </CardContent>
            </Card>


          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
