import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  BookOpen, 
  Target,
  TrendingUp, 
  AlertTriangle,
  Calendar,
  ClipboardList,
  GraduationCap,
  Award,
  Clock,
  CheckCircle,
  UserCheck,
  MessageSquare,
  BarChart3,
  Plus,
  Settings,
  Bell
} from "lucide-react";
import { Link } from "wouter";

interface ClassOverview {
  id: string;
  name: string;
  studentCount: number;
  completionRate: number;
  averageScore: number;
  activeAssignments: number;
  recentActivity: string;
}

interface StudentAlert {
  id: string;
  studentName: string;
  type: 'missed_assignment' | 'low_score' | 'inactive';
  message: string;
  date: string;
  urgent: boolean;
}

interface RecentActivity {
  id: string;
  studentName: string;
  className: string;
  activity: string;
  score?: number;
  timestamp: string;
}

export default function TeacherDashboard() {
  // Mock data for teacher dashboard
  const teacherStats = {
    totalClasses: 4,
    totalStudents: 127,
    averageClassScore: 82,
    activeAssignments: 12,
    pendingGrading: 23
  };

  const classes: ClassOverview[] = [
    {
      id: "class-1",
      name: "Algebra 1 - Period 3",
      studentCount: 28,
      completionRate: 87,
      averageScore: 84,
      activeAssignments: 3,
      recentActivity: "Quiz completed by 24 students"
    },
    {
      id: "class-2", 
      name: "SAT Prep - Morning",
      studentCount: 22,
      completionRate: 91,
      averageScore: 79,
      activeAssignments: 2,
      recentActivity: "Mock test assigned yesterday"
    },
    {
      id: "class-3",
      name: "Geometry - Period 5",
      studentCount: 31,
      completionRate: 73,
      averageScore: 77,
      activeAssignments: 4,
      recentActivity: "Practice set due tomorrow"
    },
    {
      id: "class-4",
      name: "Advanced Algebra",
      studentCount: 19,
      completionRate: 95,
      averageScore: 88,
      activeAssignments: 3,
      recentActivity: "All assignments up to date"
    }
  ];

  const alerts: StudentAlert[] = [
    {
      id: "alert-1",
      studentName: "Emma Martinez",
      type: "missed_assignment",
      message: "Missed 2 consecutive assignments in Algebra 1",
      date: "2025-01-30",
      urgent: true
    },
    {
      id: "alert-2",
      studentName: "James Wilson",
      type: "low_score",
      message: "Scored below 60% on last 3 quizzes",
      date: "2025-01-29",
      urgent: true
    },
    {
      id: "alert-3",
      studentName: "Sofia Chen",
      type: "inactive",
      message: "No activity for 5 days in SAT Prep",
      date: "2025-01-28",
      urgent: false
    }
  ];

  const recentActivity: RecentActivity[] = [
    {
      id: "activity-1",
      studentName: "Alex Rodriguez",
      className: "Algebra 1",
      activity: "Completed Linear Equations Quiz",
      score: 92,
      timestamp: "2 hours ago"
    },
    {
      id: "activity-2",
      studentName: "Maya Patel",
      className: "SAT Prep",
      activity: "Submitted practice test",
      score: 87,
      timestamp: "4 hours ago"
    },
    {
      id: "activity-3",
      studentName: "Jordan Kim",
      className: "Geometry",
      activity: "Started Area & Perimeter lesson",
      timestamp: "6 hours ago"
    }
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'missed_assignment': return <ClipboardList className="w-4 h-4" />;
      case 'low_score': return <TrendingUp className="w-4 h-4" />;
      case 'inactive': return <Clock className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getAlertColor = (type: string, urgent: boolean) => {
    if (urgent) return 'bg-red-100 border-red-200 text-red-800';
    switch (type) {
      case 'missed_assignment': return 'bg-orange-100 border-orange-200 text-orange-800';
      case 'low_score': return 'bg-yellow-100 border-yellow-200 text-yellow-800';
      case 'inactive': return 'bg-blue-100 border-blue-200 text-blue-800';
      default: return 'bg-gray-100 border-gray-200 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-edu-gray-800 mb-2">Teacher Dashboard</h1>
              <p className="text-xl text-edu-gray-600">Manage your classes and track student progress</p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
              </Button>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Assignment
              </Button>
            </div>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-edu-blue mb-1">{teacherStats.totalClasses}</div>
              <div className="text-sm text-edu-gray-600">Active Classes</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-edu-green mb-1">{teacherStats.totalStudents}</div>
              <div className="text-sm text-edu-gray-600">Total Students</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-edu-purple mb-1">{teacherStats.averageClassScore}%</div>
              <div className="text-sm text-edu-gray-600">Avg Score</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-edu-warning mb-1">{teacherStats.activeAssignments}</div>
              <div className="text-sm text-edu-gray-600">Active Assignments</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-red-500 mb-1">{teacherStats.pendingGrading}</div>
              <div className="text-sm text-edu-gray-600">Pending Grading</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Class Overview */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="w-5 h-5" />
                    <span>Your Classes</span>
                  </CardTitle>
                  <Link to="/teacher/classes">
                    <Button variant="outline" size="sm">Manage All</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {classes.map((classItem) => (
                    <div key={classItem.id} className="p-4 border rounded-lg hover:bg-edu-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-edu-gray-800">{classItem.name}</h3>
                          <p className="text-sm text-edu-gray-600">{classItem.studentCount} students • {classItem.activeAssignments} active assignments</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-edu-blue">{classItem.averageScore}%</div>
                          <div className="text-xs text-edu-gray-600">Avg Score</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                          <span>Completion Rate</span>
                          <span className="font-semibold">{classItem.completionRate}%</span>
                        </div>
                        <Progress value={classItem.completionRate} className="h-2" />
                      </div>
                      
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm text-edu-gray-600">{classItem.recentActivity}</span>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">View Details</Button>
                          <Button size="sm">Assign Work</Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Student Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>Recent Student Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-4 p-3 bg-edu-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-edu-blue rounded-full flex items-center justify-center">
                        <UserCheck className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-edu-gray-800">{activity.studentName}</h4>
                        <p className="text-sm text-edu-gray-600">{activity.activity}</p>
                        <p className="text-xs text-edu-gray-500">{activity.className} • {activity.timestamp}</p>
                      </div>
                      {activity.score && (
                        <div className="text-right">
                          <div className="text-lg font-bold text-edu-green">{activity.score}%</div>
                          <div className="text-xs text-edu-gray-600">Score</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Student Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5" />
                  <span>Student Alerts</span>
                  {alerts.filter(a => a.urgent).length > 0 && (
                    <Badge variant="destructive">{alerts.filter(a => a.urgent).length}</Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <div 
                      key={alert.id} 
                      className={`p-3 rounded-lg border ${getAlertColor(alert.type, alert.urgent)}`}
                    >
                      <div className="flex items-start space-x-2">
                        {getAlertIcon(alert.type)}
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm">{alert.studentName}</h4>
                          <p className="text-xs mt-1">{alert.message}</p>
                          <p className="text-xs opacity-75 mt-1">{alert.date}</p>
                        </div>
                        {alert.urgent && (
                          <Badge variant="destructive" className="text-xs">Urgent</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4" size="sm">
                  View All Alerts
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Class
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <ClipboardList className="w-4 h-4 mr-2" />
                  Assign Practice Set
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Target className="w-4 h-4 mr-2" />
                  Create Mock Test
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Student Messages
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Deadlines */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Upcoming Deadlines</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-2 bg-red-50 rounded">
                    <div>
                      <p className="font-semibold text-sm">Geometry Quiz</p>
                      <p className="text-xs text-edu-gray-600">Period 5</p>
                    </div>
                    <Badge variant="destructive">Tomorrow</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                    <div>
                      <p className="font-semibold text-sm">SAT Practice Test</p>
                      <p className="text-xs text-edu-gray-600">Morning Class</p>
                    </div>
                    <Badge variant="secondary">3 days</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                    <div>
                      <p className="font-semibold text-sm">Algebra Project</p>
                      <p className="text-xs text-edu-gray-600">Period 3</p>
                    </div>
                    <Badge variant="outline">1 week</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}