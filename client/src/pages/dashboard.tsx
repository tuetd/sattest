import { useState } from "react";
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
  Settings
} from "lucide-react";
import { Link } from "wouter";
import type { CourseWithSubject, Achievement, DashboardStats } from "@shared/schema";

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
  selectedCourse: 'algebra' | 'geometry' | 'sat';
  setSelectedCourse: (course: 'algebra' | 'geometry' | 'sat') => void;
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
    if (goalType === 'score') {
      setStudyMonths(calculateStudyTime(score));
    }
  };

  const courseData = {
    algebra: {
      name: 'Algebra',
      bgClass: 'bg-blue-50',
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
      bgClass: 'bg-green-50',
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
    sat: {
      name: 'SAT Prep',
      bgClass: 'bg-purple-50',
      borderClass: 'border-purple-600',
      iconColorClass: 'text-purple-600',
      progressColorClass: 'bg-purple-600',
      textColorClass: 'text-purple-600',
      progress: 45,
      target: `Target SAT Score: ${targetScore}`,
      level: 'Beginner',
      milestone: `${studyMonths} months to reach target`,
      milestoneProgress: 45,
      timeRemaining: `${studyMonths} months`,
      coursesRemaining: Math.ceil(studyMonths * 1.5) // Estimate 1.5 courses per month
    }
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
                variant={selectedCourse === 'sat' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCourse('sat')}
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
        {selectedCourse === 'sat' && showSettings && (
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
              <p className="text-edu-gray-600">Current Level: {currentData.level}</p>
              
              {/* SAT Goal Selection - Compact Inline Version */}
              {selectedCourse === 'sat' && (
                <div className="bg-white border border-edu-gray-200 rounded-lg p-3 mt-3">
                  <div className="text-sm font-medium text-edu-gray-700 mb-2">Goal Settings</div>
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
  const [selectedCourse, setSelectedCourse] = useState<'algebra' | 'geometry' | 'sat'>('algebra');
  const [goalType, setGoalType] = useState<'score' | 'time'>('score');
  const [targetScore, setTargetScore] = useState(1450);
  const [studyMonths, setStudyMonths] = useState(3);
  
  const { data: dashboardData, isLoading } = useQuery<DashboardData>({
    queryKey: ["/api/dashboard"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-edu-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-64 bg-gray-200 rounded-lg"></div>
                <div className="h-48 bg-gray-200 rounded-lg"></div>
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
    <div className="min-h-screen bg-edu-gray-50">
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
                    sat: {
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
                <CardTitle className="flex items-center space-x-2">
                  <Target className="w-5 h-5" />
                  <span>Study Plan & Progress - {selectedCourse === 'algebra' ? 'Algebra' : selectedCourse === 'geometry' ? 'Geometry' : 'SAT Prep'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {(() => {
                  const studyPlanData = {
                    algebra: {
                      targetTitle: "Algebra Mastery Target",
                      currentStatus: "Intermediate Level • Chapter 8 of 12",
                      progressPercent: 72,
                      timeRemaining: "2 months",
                      gradientFrom: "from-blue-500",
                      gradientTo: "to-blue-600",
                      textColor: "text-blue-600",
                      borderColor: "border-blue-200",
                      bgGradient: "from-blue-50 to-indigo-50",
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
                      gradientFrom: "from-green-500",
                      gradientTo: "to-emerald-600",
                      textColor: "text-green-600",
                      borderColor: "border-green-200",
                      bgGradient: "from-green-50 to-emerald-50",
                      lessons: { completed: 18, total: 20, remaining: 2, progress: 90 },
                      practice: { completed: 480, total: 500, remaining: 20, progress: 96 },
                      mockTests: { completed: 5, total: 6, remaining: 1, progress: 83 },
                      weeklyPlan: [
                        { title: "Triangle Theorems", status: "completed", icon: "check" },
                        { title: "Circle Properties", status: "progress", icon: "clock" },
                        { title: "Area & Volume", status: "upcoming", icon: "circle" }
                      ]
                    },
                    sat: (() => {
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
                          ? `Current Score: ${Math.round(currentScore)} • Need: +${targetScore - Math.round(currentScore)} points`
                          : `Study Duration: ${studyMonths} months • Expected Score: ~${Math.round(1200 + studyMonths * 33)}`,
                        progressPercent,
                        timeRemaining: goalType === 'score' 
                          ? `${Math.ceil((targetScore - currentScore) / 33)} months`
                          : `${studyMonths} months`,
                        gradientFrom: "from-purple-500",
                        gradientTo: "to-violet-600",
                        textColor: "text-purple-600",
                        borderColor: "border-purple-200", 
                        bgGradient: "from-purple-50 to-violet-50",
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
                  
                  return (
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
                          <Progress value={data.progressPercent} className="h-3 bg-edu-gray-100" />
                          <div className="absolute inset-0 h-3 rounded-full overflow-hidden">
                            <div className={`h-full bg-gradient-to-r ${data.gradientFrom} ${data.gradientTo} rounded-full relative`} 
                                 style={{width: `${data.progressPercent}%`}}>
                              <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full"></div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Countdown Timer */}
                      <div className={`bg-gradient-to-r ${data.bgGradient} border ${data.borderColor} rounded-lg p-4`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className={`w-10 h-10 bg-gradient-to-r ${data.gradientFrom} ${data.gradientTo} rounded-full flex items-center justify-center`}>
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

                      {/* Weekly Schedule */}
                      <div className="bg-white border border-edu-gray-200 rounded-lg p-4">
                        <h4 className="font-semibold text-edu-gray-800 mb-3">This Week's Plan</h4>
                        <div className="space-y-2">
                          {data.weeklyPlan.map((item, index) => (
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
                              <Badge 
                                variant={item.status === 'completed' ? 'secondary' : 'outline'} 
                                className={`text-xs ${item.status === 'upcoming' ? 'text-edu-gray-500' : ''}`}
                              >
                                {item.status === 'completed' ? 'Completed' : 
                                 item.status === 'progress' ? 'In Progress' : 'Upcoming'}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>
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

            {/* Current Courses */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Current Courses</CardTitle>
                  <Link to="/courses">
                    <Button variant="ghost" size="sm">View All</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                {currentCourses.length > 0 ? (
                  <div className="space-y-4">
                    {currentCourses.map((course) => (
                      <div 
                        key={course.id} 
                        className="flex items-center space-x-4 p-4 border border-edu-gray-100 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          course.subject.name === 'Programming' 
                            ? 'bg-purple-100' 
                            : course.subject.name === 'Mathematics'
                            ? 'bg-edu-light-blue'
                            : 'bg-edu-light-green'
                        }`}>
                          <BookOpen className={`w-6 h-6 ${
                            course.subject.name === 'Programming' 
                              ? 'text-purple-500' 
                              : course.subject.name === 'Mathematics'
                              ? 'text-edu-blue'
                              : 'text-edu-green'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-edu-gray-800">{course.title}</h4>
                          <p className="text-sm text-edu-gray-600">Next lesson available</p>
                          <div className="w-full bg-edu-gray-100 rounded-full h-2 mt-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                              style={{ width: `${course.progress}%` }}
                            />
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-edu-blue">{course.progress}%</div>
                          <div className="text-xs text-edu-gray-600">
                            {course.lessonsRemaining} lessons left
                          </div>
                        </div>
                        <Link to={`/courses/${course.id}`}>
                          <Button size="sm" className="bg-edu-blue hover:bg-blue-700">
                            Continue
                          </Button>
                        </Link>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <BookOpen className="w-12 h-12 text-edu-gray-600 mx-auto mb-4" />
                    <p className="text-edu-gray-600 mb-4">No courses in progress</p>
                    <Link to="/courses">
                      <Button className="bg-edu-blue hover:bg-blue-700">
                        Browse Courses
                      </Button>
                    </Link>
                  </div>
                )}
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

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link to="/courses">
                  <Button className="w-full bg-edu-blue hover:bg-blue-700">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Browse Courses
                  </Button>
                </Link>
                <Button variant="outline" className="w-full">
                  <Calendar className="w-4 h-4 mr-2" />
                  Study Schedule
                </Button>
                <Button variant="outline" className="w-full">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Progress Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
