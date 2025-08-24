import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  User, 
  Edit, 
  Trophy, 
  History, 
  Bell, 
  Target, 
  GraduationCap,
  MessageSquare,
  BookOpen,
  Award,
  Zap,
  Calendar,
  Clock,
  CheckCircle,
  TrendingUp,
  CreditCard,
  Crown,
  Gift,
  Download,
  BarChart3,
  FileText,
  Star,
  Brain,
  Shield,
  Mail,
  Phone,
  Trash2,
  Settings,
  X,
  AlertTriangle,
  Pause,
  Play,
  RotateCcw
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  grade: string;
  targetScore: number;
  profilePicture: string;
  joinDate: string;
  totalStudyHours: number;
  currentStreak: number;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedDate: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface TestResult {
  id: string;
  testName: string;
  score: number;
  accuracy: number;
  timeSpent: number;
  subject: string;
  completedAt: string;
}

interface ChatHistory {
  id: string;
  subject: string;
  topic: string;
  messageCount: number;
  lastMessage: string;
  date: string;
}

interface PaymentHistory {
  id: string;
  date: string;
  amount: number;
  plan: string;
  status: 'completed' | 'pending' | 'failed';
  invoiceUrl: string;
}

interface StudySession {
  id: string;
  date: string;
  subject: string;
  duration: number;
  questionsAnswered: number;
  accuracy: number;
  topicsStudied: string[];
}

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    grade: "",
    targetScore: 0
  });

  // Mock user profile data
  const userProfile: UserProfile = {
    id: "user-1",
    name: "Alex Johnson",
    email: "alex@example.com",
    grade: "11th Grade",
    targetScore: 1450,
    profilePicture: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    joinDate: "2024-09-15",
    totalStudyHours: 87,
    currentStreak: 23
  };

  // Mock achievements data
  const achievements: Achievement[] = [
    {
      id: "perfect-score",
      title: "Perfect Score",
      description: "Achieved 100% on a practice test",
      icon: "trophy",
      unlockedDate: "2025-01-28",
      rarity: "legendary"
    },
    {
      id: "speed-demon",
      title: "Speed Demon",
      description: "Completed 50 questions in under 30 minutes",
      icon: "zap",
      unlockedDate: "2025-01-30",
      rarity: "epic"
    },
    {
      id: "algebra-master",
      title: "Algebra Master",
      description: "Completed all algebra fundamentals",
      icon: "calculator",
      unlockedDate: "2025-01-20",
      rarity: "epic"
    },
    {
      id: "geometry-guru",
      title: "Geometry Guru", 
      description: "Mastered all geometry concepts",
      icon: "triangle",
      unlockedDate: "2025-01-25",
      rarity: "rare"
    },
    {
      id: "streak-master",
      title: "Streak Master",
      description: "Maintained 20+ day study streak",
      icon: "flame",
      unlockedDate: "2025-01-29",
      rarity: "rare"
    },
    {
      id: "first-test",
      title: "Test Taker",
      description: "Completed your first mock test",
      icon: "check",
      unlockedDate: "2025-01-15",
      rarity: "common"
    },
    {
      id: "question-master",
      title: "Question Master",
      description: "Answered 500 practice questions",
      icon: "brain",
      unlockedDate: "2025-01-22",
      rarity: "rare"
    },
    {
      id: "improvement-star",
      title: "Improvement Star",
      description: "Increased accuracy by 20% in one week",
      icon: "star",
      unlockedDate: "2025-01-26",
      rarity: "epic"
    }
  ];

  // Mock test results
  const testResults: TestResult[] = [
    {
      id: "test-1",
      testName: "SAT Math Full Practice Test",
      score: 92,
      accuracy: 94,
      timeSpent: 75,
      subject: "SAT Prep",
      completedAt: "2025-01-30"
    },
    {
      id: "test-2",
      testName: "Algebra Comprehensive Test",
      score: 88,
      accuracy: 91,
      timeSpent: 45,
      subject: "Algebra",
      completedAt: "2025-01-28"
    },
    {
      id: "test-3", 
      testName: "Geometry Advanced Practice",
      score: 85,
      accuracy: 87,
      timeSpent: 42,
      subject: "Geometry",
      completedAt: "2025-01-26"
    },
    {
      id: "test-4",
      testName: "Linear Equations Quiz",
      score: 96,
      accuracy: 98,
      timeSpent: 25,
      subject: "Algebra",
      completedAt: "2025-01-24"
    },
    {
      id: "test-5",
      testName: "Triangle Theorems Test",
      score: 79,
      accuracy: 83,
      timeSpent: 35,
      subject: "Geometry",
      completedAt: "2025-01-22"
    }
  ];

  // Mock chat history
  const chatHistory: ChatHistory[] = [
    {
      id: "chat-1",
      subject: "Algebra",
      topic: "Quadratic Equations",
      messageCount: 12,
      lastMessage: "Perfect! Now I understand the discriminant method.",
      date: "2025-01-30"
    },
    {
      id: "chat-2",
      subject: "Geometry", 
      topic: "Circle Theorems",
      messageCount: 8,
      lastMessage: "Can you explain the inscribed angle theorem again?",
      date: "2025-01-29"
    },
    {
      id: "chat-3",
      subject: "SAT Prep",
      topic: "Word Problems",
      messageCount: 15,
      lastMessage: "Thanks for breaking down that complex problem step by step!",
      date: "2025-01-28"
    },
    {
      id: "chat-4",
      subject: "Algebra",
      topic: "Systems of Equations",
      messageCount: 6,
      lastMessage: "What's the best method for solving 3-variable systems?",
      date: "2025-01-27"
    }
  ];

  // Mock payment history
  const paymentHistory: PaymentHistory[] = [
    {
      id: "payment-1",
      date: "2025-01-15",
      amount: 30,
      plan: "Premium Monthly",
      status: "completed",
      invoiceUrl: "/invoices/inv-001.pdf"
    },
    {
      id: "payment-2",
      date: "2024-12-15",
      amount: 30,
      plan: "Premium Monthly", 
      status: "completed",
      invoiceUrl: "/invoices/inv-002.pdf"
    }
  ];

  // Mock study sessions
  const studySessions: StudySession[] = [
    {
      id: "session-1",
      date: "2025-01-30",
      subject: "Algebra",
      duration: 45,
      questionsAnswered: 25,
      accuracy: 92,
      topicsStudied: ["Quadratic Equations", "Factoring", "Completing the Square"]
    },
    {
      id: "session-2",
      date: "2025-01-29",
      subject: "Geometry",
      duration: 38,
      questionsAnswered: 18,
      accuracy: 85,
      topicsStudied: ["Circle Theorems", "Arc Length", "Sector Area"]
    },
    {
      id: "session-3",
      date: "2025-01-28",
      subject: "SAT Prep",
      duration: 52,
      questionsAnswered: 30,
      accuracy: 87,
      topicsStudied: ["Word Problems", "Data Analysis", "Advanced Functions"]
    }
  ];

  const [notifications, setNotifications] = useState({
    dailyReminders: true,
    weeklyProgress: true,
    achievementUpdates: true,
    testReminders: true,
    emailNotifications: true,
    pushNotifications: false,
    weeklyReports: true,
    studyBreakReminders: true
  });

  const [currentPlan, setCurrentPlan] = useState({
    name: "Premium Monthly",
    price: 30,
    period: "month",
    status: "active",
    nextBilling: "2025-02-15",
    features: [
      "Unlimited mock tests",
      "AI tutoring assistance", 
      "Advanced analytics",
      "Priority support",
      "Personalized study plans",
      "Progress tracking"
    ]
  });

  const handleEditProfile = () => {
    setEditForm({
      name: userProfile.name,
      grade: userProfile.grade,
      targetScore: userProfile.targetScore
    });
    setIsEditing(true);
  };

  const handleSaveProfile = () => {
    // Mock save operation
    toast({
      title: "Profile Updated",
      description: "Your profile has been successfully updated.",
    });
    setIsEditing(false);
  };

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications(prev => ({
      ...prev,
      [key]: value
    }));
    
    toast({
      title: "Settings Updated",
      description: `${key.replace(/([A-Z])/g, ' $1').toLowerCase()} ${value ? 'enabled' : 'disabled'}.`,
    });
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'bg-gradient-to-r from-yellow-400 to-orange-500';
      case 'epic': return 'bg-gradient-to-r from-purple-500 to-pink-500';
      case 'rare': return 'bg-gradient-to-r from-blue-500 to-indigo-500';
      default: return 'bg-gradient-to-r from-gray-400 to-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-edu-gray-800 mb-2">My Profile</h1>
          <p className="text-xl text-edu-gray-600">Manage your account and track your progress</p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <User className="w-5 h-5" />
                    <span>Profile Information</span>
                  </CardTitle>
                  <Button 
                    onClick={isEditing ? handleSaveProfile : handleEditProfile}
                    variant={isEditing ? "default" : "outline"}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    {isEditing ? "Save Changes" : "Edit Profile"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <Avatar className="w-24 h-24">
                      <AvatarImage src={userProfile.profilePicture} alt={userProfile.name} />
                      <AvatarFallback className="text-xl">
                        {userProfile.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    {isEditing && (
                      <Button variant="outline" size="sm" className="mt-2 w-full">
                        Change Photo
                      </Button>
                    )}
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    {isEditing ? (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Name</Label>
                          <Input 
                            value={editForm.name}
                            onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                          />
                        </div>
                        <div>
                          <Label>Grade</Label>
                          <Input 
                            value={editForm.grade}
                            onChange={(e) => setEditForm(prev => ({ ...prev, grade: e.target.value }))}
                          />
                        </div>
                        <div>
                          <Label>Target SAT Score</Label>
                          <Input 
                            type="number"
                            value={editForm.targetScore}
                            onChange={(e) => setEditForm(prev => ({ ...prev, targetScore: parseInt(e.target.value) || 0 }))}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div>
                          <h3 className="text-2xl font-bold text-edu-gray-800">{userProfile.name}</h3>
                          <p className="text-edu-gray-600">{userProfile.email}</p>
                        </div>
                        <div className="flex items-center space-x-4">
                          <Badge variant="secondary">{userProfile.grade}</Badge>
                          <div className="flex items-center space-x-1">
                            <Target className="w-4 h-4 text-edu-blue" />
                            <span className="text-sm">Target: {userProfile.targetScore} SAT</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-4 gap-4 pt-4">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-edu-blue">{userProfile.totalStudyHours}h</div>
                            <div className="text-sm text-edu-gray-600">Total Study Time</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-edu-green">{userProfile.currentStreak}</div>
                            <div className="text-sm text-edu-gray-600">Day Streak</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-purple-600">{achievements.length}</div>
                            <div className="text-sm text-edu-gray-600">Achievements</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-orange-600">
                              {Math.round(testResults.reduce((sum, r) => sum + r.score, 0) / testResults.length)}%
                            </div>
                            <div className="text-sm text-edu-gray-600">Avg Score</div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <History className="w-5 h-5" />
                    <span>Recent Test Results</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {testResults.slice(0, 3).map((result) => (
                      <div key={result.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-edu-gray-50 transition-colors">
                        <div className="flex items-center space-x-4">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            result.score >= 90 ? 'bg-green-100 text-green-600' :
                            result.score >= 80 ? 'bg-blue-100 text-blue-600' :
                            result.score >= 70 ? 'bg-yellow-100 text-yellow-600' :
                            'bg-red-100 text-red-600'
                          }`}>
                            <TrendingUp className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{result.testName}</h4>
                            <p className="text-sm text-edu-gray-600">{result.subject} • {result.completedAt}</p>
                            <div className="flex items-center space-x-3 mt-1">
                              <span className="text-xs text-edu-gray-500">
                                <Clock className="w-3 h-3 inline mr-1" />
                                {result.timeSpent}min
                              </span>
                              <span className="text-xs text-edu-gray-500">
                                {result.accuracy}% accuracy
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold">{result.score}%</div>
                          <Badge variant={result.score >= 90 ? "default" : result.score >= 80 ? "secondary" : "outline"}>
                            {result.score >= 90 ? "Excellent" : result.score >= 80 ? "Good" : "Needs Work"}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    <FileText className="w-4 h-4 mr-2" />
                    View All Test Results
                  </Button>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MessageSquare className="w-5 h-5" />
                      <span>AI Chat History</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {chatHistory.slice(0, 2).map((chat) => (
                        <div key={chat.id} className="flex items-start space-x-4 p-4 border rounded-lg">
                          <div className="w-10 h-10 rounded-full bg-edu-light-blue flex items-center justify-center">
                            <Brain className="w-5 h-5 text-edu-blue" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h4 className="font-semibold text-sm">{chat.subject}</h4>
                              <Badge variant="outline" className="text-xs">{chat.messageCount} msgs</Badge>
                            </div>
                            <p className="text-xs text-edu-gray-600 mb-1">{chat.topic}</p>
                            <p className="text-xs text-edu-gray-500">{chat.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      View All Conversations
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BookOpen className="w-5 h-5" />
                      <span>Study Sessions</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {studySessions.slice(0, 2).map((session) => (
                        <div key={session.id} className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-sm">{session.subject}</h4>
                            <Badge variant="secondary">{session.duration}min</Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs text-edu-gray-600">
                            <span>{session.questionsAnswered} questions</span>
                            <span>{session.accuracy}% accuracy</span>
                          </div>
                          <p className="text-xs text-edu-gray-500 mt-2">{session.date}</p>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      View All Sessions
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Trophy className="w-5 h-5" />
                      <span>Your Achievements</span>
                    </div>
                    <Badge variant="secondary">{achievements.length}/12 Unlocked</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {achievements.map((achievement) => (
                      <div key={achievement.id} className={`p-4 rounded-lg text-white ${getRarityColor(achievement.rarity)} hover:scale-105 transition-transform cursor-pointer`}>
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                            <Award className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h4 className="font-bold">{achievement.title}</h4>
                              <Badge variant="outline" className="text-xs bg-white/20 border-white/30">
                                {achievement.rarity}
                              </Badge>
                            </div>
                            <p className="text-sm opacity-90">{achievement.description}</p>
                            <p className="text-xs opacity-75 mt-1">Unlocked {achievement.unlockedDate}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Target className="w-5 h-5" />
                    <span>Next Goals</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">SAT Score Milestone</h4>
                        <Badge variant="outline">In Progress</Badge>
                      </div>
                      <p className="text-sm text-edu-gray-600 mb-3">Achieve your target SAT score of 1450</p>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{width: '75%'}}></div>
                      </div>
                      <p className="text-xs text-edu-gray-500 mt-1">75% complete</p>
                    </div>
                    
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">Study Streak Champion</h4>
                        <Badge variant="outline">Locked</Badge>
                      </div>
                      <p className="text-sm text-edu-gray-600 mb-1">Maintain a 30-day study streak</p>
                      <p className="text-xs text-edu-gray-500">{userProfile.currentStreak}/30 days</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5" />
                    <span>Performance Analytics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
                      <div className="text-3xl font-bold text-blue-600 mb-2">88%</div>
                      <div className="text-sm text-edu-gray-600">Overall Accuracy</div>
                      <div className="text-xs text-green-600 mt-1">↗ +5% this week</div>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
                      <div className="text-3xl font-bold text-green-600 mb-2">42min</div>
                      <div className="text-sm text-edu-gray-600">Avg Session Time</div>
                      <div className="text-xs text-blue-600 mt-1">↗ +8min this week</div>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-violet-50 rounded-lg">
                      <div className="text-3xl font-bold text-purple-600 mb-2">187</div>
                      <div className="text-sm text-edu-gray-600">Questions This Week</div>
                      <div className="text-xs text-green-600 mt-1">↗ +23 from last week</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <TrendingUp className="w-5 h-5" />
                      <span>Subject Strengths</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Algebra</span>
                          <span className="text-sm text-edu-gray-600">92%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{width: '92%'}}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Geometry</span>
                          <span className="text-sm text-edu-gray-600">85%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{width: '85%'}}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">SAT Prep</span>
                          <span className="text-sm text-edu-gray-600">78%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-orange-600 h-2 rounded-full" style={{width: '78%'}}></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Clock className="w-5 h-5" />
                      <span>Study Patterns</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-edu-gray-50 rounded-lg">
                        <div>
                          <h4 className="font-medium text-sm">Peak Performance Time</h4>
                          <p className="text-xs text-edu-gray-600">4:00 PM - 6:00 PM</p>
                        </div>
                        <Badge variant="secondary">+15% accuracy</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-edu-gray-50 rounded-lg">
                        <div>
                          <h4 className="font-medium text-sm">Preferred Session Length</h4>
                          <p className="text-xs text-edu-gray-600">30-45 minutes</p>
                        </div>
                        <Badge variant="secondary">Optimal</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-edu-gray-50 rounded-lg">
                        <div>
                          <h4 className="font-medium text-sm">Most Active Day</h4>
                          <p className="text-xs text-edu-gray-600">Tuesday</p>
                        </div>
                        <Badge variant="secondary">3.2 hrs avg</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Target className="w-5 h-5" />
                    <span>Weekly Progress Chart</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end space-x-2 h-40 p-4">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
                      const heights = [60, 80, 45, 95, 70, 85, 75];
                      return (
                        <div key={day} className="flex-1 flex flex-col items-center">
                          <div 
                            className="w-full bg-gradient-to-t from-blue-500 to-blue-600 rounded-t"
                            style={{ height: `${heights[index]}%` }}
                          ></div>
                          <span className="text-xs text-edu-gray-600 mt-2">{day}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="text-center text-sm text-edu-gray-600 mt-4">
                    Study hours per day (This week: 8.5 hours total)
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="billing" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CreditCard className="w-5 h-5" />
                    <span>Current Subscription</span>
                  </div>
                  <Badge variant={currentPlan.status === 'active' ? 'default' : 'secondary'}>
                    {currentPlan.status}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                      <Crown className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-blue-700">{currentPlan.name}</h4>
                      <p className="text-sm text-edu-gray-600">
                        ${currentPlan.price}/{currentPlan.period} • Next billing: {currentPlan.nextBilling}
                      </p>
                      <div className="flex items-center space-x-4 mt-2">
                        <Button variant="outline" size="sm">
                          <Pause className="w-3 h-3 mr-1" />
                          Pause
                        </Button>
                        <Button variant="outline" size="sm">
                          <X className="w-3 h-3 mr-1" />
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-700">${currentPlan.price}</div>
                    <div className="text-sm text-edu-gray-600">per {currentPlan.period}</div>
                    <Button className="mt-2 bg-blue-600 hover:bg-blue-700">
                      Manage Plan
                    </Button>
                  </div>
                </div>

                <div className="mt-6">
                  <h5 className="font-semibold mb-3">Your Plan Features</h5>
                  <div className="grid md:grid-cols-2 gap-2">
                    {currentPlan.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Available Plans</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-edu-blue bg-edu-light-blue rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Crown className="w-6 h-6 text-edu-blue" />
                        <h3 className="text-xl font-bold">Premium Monthly</h3>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">$30</div>
                        <div className="text-sm text-edu-gray-600">per month</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Unlimited mock tests</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>AI tutoring assistance</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Advanced analytics</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Priority support</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Crown className="w-6 h-6 text-yellow-500" />
                        <h3 className="text-xl font-bold">Premium Yearly</h3>
                        <Badge className="bg-green-500">Save $60</Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">$300</div>
                        <div className="text-sm text-edu-gray-600">per year</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>All Premium features</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Early access to features</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Priority phone support</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Yearly insights report</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Gift className="w-5 h-5" />
                      <span>Apply Coupon</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Input placeholder="Enter coupon code" />
                    <Button className="w-full" variant="outline">
                      Apply Coupon
                    </Button>
                    <div className="text-sm text-edu-gray-500">
                      <p>Available codes:</p>
                      <ul className="mt-1 space-y-1 text-xs">
                        <li>• STUDENT20 (20% off first month)</li>
                        <li>• YEARLY25 (25% off annual plans)</li>
                        <li>• FRIEND15 (15% off referral)</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <History className="w-5 h-5" />
                      <span>Payment History</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {paymentHistory.map((payment) => (
                        <div key={payment.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <div className="font-medium text-sm">${payment.amount}</div>
                            <div className="text-xs text-edu-gray-600">{payment.plan}</div>
                            <div className="text-xs text-edu-gray-500">{payment.date}</div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant={payment.status === 'completed' ? 'default' : 'secondary'}>
                              {payment.status}
                            </Badge>
                            <Button variant="ghost" size="sm">
                              <Download className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      View All Invoices
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Settings className="w-5 h-5" />
                      <span>Usage Analytics</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center p-3 bg-edu-gray-50 rounded-lg">
                        <div className="text-lg font-bold text-edu-blue">Unlimited</div>
                        <div className="text-xs text-edu-gray-600">Mock Tests Used</div>
                      </div>
                      <div className="text-center p-3 bg-edu-gray-50 rounded-lg">
                        <div className="text-lg font-bold text-edu-green">47 hrs</div>
                        <div className="text-xs text-edu-gray-600">AI Tutoring This Month</div>
                      </div>
                      <div className="text-center p-3 bg-edu-gray-50 rounded-lg">
                        <div className="text-lg font-bold text-purple-600">12</div>
                        <div className="text-xs text-edu-gray-600">Reports Generated</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bell className="w-5 h-5" />
                    <span>Notification Preferences</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Daily Study Reminders</h4>
                        <p className="text-sm text-edu-gray-600">Get reminded to maintain your study streak</p>
                      </div>
                      <Switch 
                        checked={notifications.dailyReminders}
                        onCheckedChange={(checked) => handleNotificationChange('dailyReminders', checked)}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Weekly Progress Reports</h4>
                        <p className="text-sm text-edu-gray-600">Receive detailed summaries of your weekly progress</p>
                      </div>
                      <Switch 
                        checked={notifications.weeklyProgress}
                        onCheckedChange={(checked) => handleNotificationChange('weeklyProgress', checked)}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Achievement Notifications</h4>
                        <p className="text-sm text-edu-gray-600">Get notified when you unlock new achievements</p>
                      </div>
                      <Switch 
                        checked={notifications.achievementUpdates}
                        onCheckedChange={(checked) => handleNotificationChange('achievementUpdates', checked)}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Test & Assignment Reminders</h4>
                        <p className="text-sm text-edu-gray-600">Reminders for upcoming scheduled tests and assignments</p>
                      </div>
                      <Switch 
                        checked={notifications.testReminders}
                        onCheckedChange={(checked) => handleNotificationChange('testReminders', checked)}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Email Notifications</h4>
                        <p className="text-sm text-edu-gray-600">Receive notifications via email</p>
                      </div>
                      <Switch 
                        checked={notifications.emailNotifications}
                        onCheckedChange={(checked) => handleNotificationChange('emailNotifications', checked)}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Study Break Reminders</h4>
                        <p className="text-sm text-edu-gray-600">Gentle reminders to take breaks during long study sessions</p>
                      </div>
                      <Switch 
                        checked={notifications.studyBreakReminders}
                        onCheckedChange={(checked) => handleNotificationChange('studyBreakReminders', checked)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <User className="w-5 h-5" />
                      <span>Account Settings</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">Preferred Study Time</Label>
                      <Select defaultValue="afternoon">
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="morning">Morning (6AM - 12PM)</SelectItem>
                          <SelectItem value="afternoon">Afternoon (12PM - 6PM)</SelectItem>
                          <SelectItem value="evening">Evening (6PM - 10PM)</SelectItem>
                          <SelectItem value="night">Night (10PM - 2AM)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Difficulty Preference</Label>
                      <Select defaultValue="adaptive">
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="easy">Easy</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="hard">Hard</SelectItem>
                          <SelectItem value="adaptive">Adaptive (Recommended)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Session Length</Label>
                      <Select defaultValue="45">
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 minutes</SelectItem>
                          <SelectItem value="30">30 minutes</SelectItem>
                          <SelectItem value="45">45 minutes</SelectItem>
                          <SelectItem value="60">60 minutes</SelectItem>
                          <SelectItem value="unlimited">Unlimited</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Shield className="w-5 h-5" />
                      <span>Privacy & Security</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button variant="outline" className="w-full justify-start">
                      <Mail className="w-4 h-4 mr-2" />
                      Change Email Address
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Shield className="w-4 h-4 mr-2" />
                      Change Password
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Download className="w-4 h-4 mr-2" />
                      Export Data
                    </Button>
                    <Separator />
                    <Button variant="destructive" className="w-full justify-start">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete Account
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}