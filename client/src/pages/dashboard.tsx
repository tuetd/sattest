import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import CourseCard from "@/components/course-card";
import AchievementBadge from "@/components/achievement-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  BookOpen, 
  Clock, 
  Award, 
  Flame,
  TrendingUp,
  Calendar,
  Target,
  CheckCircle,
  BarChart3
} from "lucide-react";
import { Link } from "wouter";
import type { CourseWithSubject, Achievement, DashboardStats } from "@shared/schema";

interface DashboardData {
  stats: DashboardStats;
  currentCourses: (CourseWithSubject & { lessonsRemaining: number })[];
  recentAchievements: Achievement[];
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function Dashboard() {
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
            {/* Goal Progress Tracking */}
            <Card className="border-2 border-edu-blue bg-edu-light-blue">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center justify-between text-edu-gray-800">
                  <div className="flex items-center space-x-3">
                    <Target className="w-6 h-6 text-edu-blue" />
                    <span className="text-xl">Your Learning Goal</span>
                  </div>
                  <Badge className="bg-edu-blue text-white">
                    6 months left
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-2xl font-bold mb-1 text-edu-gray-800">Target SAT Score: 1450</h3>
                      <p className="text-edu-gray-600">Current Level: Intermediate</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm text-edu-gray-700">
                        <span>Progress</span>
                        <span className="font-semibold">68% Complete</span>
                      </div>
                      <Progress value={68} className="h-4" />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-edu-blue rounded-lg p-4 text-center text-white">
                      <div className="text-3xl font-bold mb-1">68%</div>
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

            {/* Progress Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>Progress Summary</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-edu-light-blue rounded-lg">
                    <div className="text-2xl font-bold text-edu-blue mb-1">85%</div>
                    <div className="text-sm text-edu-gray-600">Overall Accuracy</div>
                  </div>
                  <div className="text-center p-4 bg-edu-light-green rounded-lg">
                    <div className="text-2xl font-bold text-edu-green mb-1">78%</div>
                    <div className="text-sm text-edu-gray-600">Average Score</div>
                  </div>
                  <div className="text-center p-4 bg-purple-100 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600 mb-1">12</div>
                    <div className="text-sm text-edu-gray-600">Topics Mastered</div>
                  </div>
                  <div className="text-center p-4 bg-orange-100 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600 mb-1">7</div>
                    <div className="text-sm text-edu-gray-600">Day Streak</div>
                  </div>
                </div>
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
                        className="flex items-center space-x-4 p-4 border border-edu-gray-100 rounded-lg hover:shadow-sm transition-shadow"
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
                              className="bg-edu-blue h-2 rounded-full transition-all duration-300" 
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
