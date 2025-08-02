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
  Download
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
    targetScore: 1400,
    profilePicture: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    joinDate: "2024-09-15",
    totalStudyHours: 47,
    currentStreak: 12
  };

  // Mock achievements data
  const achievements: Achievement[] = [
    {
      id: "first-perfect",
      title: "Perfect Score",
      description: "Achieved 100% on a practice test",
      icon: "trophy",
      unlockedDate: "2025-01-28",
      rarity: "epic"
    },
    {
      id: "week-streak",
      title: "Week Warrior",
      description: "Studied for 7 consecutive days",
      icon: "flame",
      unlockedDate: "2025-01-25",
      rarity: "rare"
    },
    {
      id: "algebra-master",
      title: "Algebra Master",
      description: "Completed all algebra fundamentals",
      icon: "calculator",
      unlockedDate: "2025-01-20",
      rarity: "common"
    }
  ];

  // Mock test results
  const testResults: TestResult[] = [
    {
      id: "test-1",
      testName: "Algebra Mock Test",
      score: 85,
      accuracy: 89,
      timeSpent: 45,
      subject: "Algebra",
      completedAt: "2025-01-30"
    },
    {
      id: "test-2", 
      testName: "Geometry Practice",
      score: 78,
      accuracy: 82,
      timeSpent: 38,
      subject: "Geometry",
      completedAt: "2025-01-28"
    }
  ];

  // Mock chat history
  const chatHistory: ChatHistory[] = [
    {
      id: "chat-1",
      subject: "Algebra",
      topic: "Linear Equations",
      messageCount: 8,
      lastMessage: "Thanks for the explanation on solving for x!",
      date: "2025-01-30"
    },
    {
      id: "chat-2",
      subject: "Geometry", 
      topic: "Area and Perimeter",
      messageCount: 5,
      lastMessage: "How do I find the area of irregular shapes?",
      date: "2025-01-29"
    }
  ];

  const [notifications, setNotifications] = useState({
    dailyReminders: true,
    weeklyProgress: true,
    achievementUpdates: true,
    testReminders: false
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
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="progress">Progress History</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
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
                        <div className="grid grid-cols-3 gap-4 pt-4">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-edu-blue">{userProfile.totalStudyHours}h</div>
                            <div className="text-sm text-edu-gray-600">Total Study Time</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-edu-green">{userProfile.currentStreak}</div>
                            <div className="text-sm text-edu-gray-600">Day Streak</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-edu-purple">{achievements.length}</div>
                            <div className="text-sm text-edu-gray-600">Achievements</div>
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
                    <span>Test Results</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {testResults.map((result) => (
                      <div key={result.id} className="flex items-center justify-between p-4 border rounded-lg">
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
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold">{result.score}%</div>
                          <div className="text-sm text-edu-gray-600">{result.accuracy}% accuracy</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MessageSquare className="w-5 h-5" />
                    <span>AI Chat History</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {chatHistory.map((chat) => (
                      <div key={chat.id} className="flex items-start space-x-4 p-4 border rounded-lg">
                        <div className="w-10 h-10 rounded-full bg-edu-light-blue flex items-center justify-center">
                          <MessageSquare className="w-5 h-5 text-edu-blue" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-semibold">{chat.subject} - {chat.topic}</h4>
                            <Badge variant="outline">{chat.messageCount} messages</Badge>
                          </div>
                          <p className="text-sm text-edu-gray-600 mb-2">{chat.lastMessage}</p>
                          <p className="text-xs text-edu-gray-500">{chat.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5" />
                  <span>Your Achievements</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {achievements.map((achievement) => (
                    <div key={achievement.id} className={`p-4 rounded-lg text-white ${getRarityColor(achievement.rarity)}`}>
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                          <Award className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-bold">{achievement.title}</h4>
                          <p className="text-sm opacity-90">{achievement.description}</p>
                          <p className="text-xs opacity-75 mt-1">Unlocked {achievement.unlockedDate}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="billing" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CreditCard className="w-5 h-5" />
                  <span>Current Plan</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 bg-edu-light-blue rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-edu-blue rounded-full flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-edu-blue">Free Plan</h4>
                      <p className="text-sm text-edu-gray-600">Basic features with limited access</p>
                    </div>
                  </div>
                  <Button className="bg-edu-blue hover:bg-blue-700">
                    Upgrade Plan
                  </Button>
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

              <div className="grid md:grid-cols-2 gap-6">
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
                      <p>Try these codes:</p>
                      <ul className="mt-1 space-y-1">
                        <li>• STUDENT20 (20% off)</li>
                        <li>• WELCOME10 (10% off)</li>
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
                    <div className="text-center py-6 text-edu-gray-500">
                      <CreditCard className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No payment history available</p>
                      <p className="text-sm">Your payments will appear here</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="w-5 h-5" />
                  <span>Notification Settings</span>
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
                      <p className="text-sm text-edu-gray-600">Receive summaries of your weekly progress</p>
                    </div>
                    <Switch 
                      checked={notifications.weeklyProgress}
                      onCheckedChange={(checked) => handleNotificationChange('weeklyProgress', checked)}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Achievement Updates</h4>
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
                      <h4 className="font-medium">Test Reminders</h4>
                      <p className="text-sm text-edu-gray-600">Reminders for upcoming scheduled tests</p>
                    </div>
                    <Switch 
                      checked={notifications.testReminders}
                      onCheckedChange={(checked) => handleNotificationChange('testReminders', checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Subscription Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 bg-edu-light-blue rounded-lg">
                  <div>
                    <h4 className="font-semibold text-edu-blue">Free Plan</h4>
                    <p className="text-sm text-edu-gray-600">Basic features with limited access</p>
                  </div>
                  <Button>Upgrade Plan</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}