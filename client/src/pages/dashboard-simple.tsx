import { useState } from "react";
import Navigation from "@/components/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  BookOpen, 
  Clock, 
  Award, 
  Flame,
  TrendingUp,
  Target,
  CheckCircle,
  BarChart3
} from "lucide-react";
import { Link } from "wouter";
import Footer from "@/components/footer";

export default function DashboardSimple() {
  const [selectedCourse, setSelectedCourse] = useState<'algebra' | 'geometry' | 'SAT'>('algebra');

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
            {/* Goal Progress Tracking */}
            <Card className="border-2 border-edu-blue bg-edu-blue-ultralight">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center justify-between text-edu-gray-800">
                  <div className="flex items-center space-x-3">
                    <Target className="w-6 h-6 text-edu-blue" />
                    <span className="text-xl">Learning Progress</span>
                  </div>
                  <div className="flex items-center space-x-2">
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
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-2xl font-bold mb-1 text-edu-gray-800">
                        {selectedCourse === 'algebra' ? 'Master Linear Functions' :
                         selectedCourse === 'geometry' ? 'Master Triangle Theorems' :
                         'Target SAT Score: 1450'}
                      </h3>
                      <p className="text-edu-gray-600">
                        {selectedCourse === 'algebra' ? 'Intermediate Level • Chapter 8 of 12' :
                         selectedCourse === 'geometry' ? 'Advanced Level • Chapter 10 of 12' :
                         'Current Score: 1320 • 91% of target goal'}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm text-edu-gray-700">
                        <span>Progress</span>
                        <span className="font-semibold">
                          {selectedCourse === 'algebra' ? '72' :
                           selectedCourse === 'geometry' ? '85' : '68'}% Complete
                        </span>
                      </div>
                      <Progress 
                        value={selectedCourse === 'algebra' ? 72 :
                               selectedCourse === 'geometry' ? 85 : 68} 
                        className="h-4 [&>div]:bg-blue-600" 
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-edu-blue rounded-lg p-4 text-center text-white">
                      <div className="text-3xl font-bold mb-1">
                        {selectedCourse === 'algebra' ? '72' :
                         selectedCourse === 'geometry' ? '85' : '68'}%
                      </div>
                      <div className="text-sm">Goal Achievement</div>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-sm text-edu-gray-700">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="font-medium">You're ahead of schedule!</span>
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
                  <span>Progress Summary - {selectedCourse === 'algebra' ? 'Algebra' : selectedCourse === 'geometry' ? 'Geometry' : 'SAT Prep'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-blue-100 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-1">
                      {selectedCourse === 'algebra' ? '82' :
                       selectedCourse === 'geometry' ? '89' : '76'}%
                    </div>
                    <div className="text-sm text-edu-gray-600">Overall Accuracy</div>
                  </div>
                  <div className="text-center p-4 bg-indigo-100 rounded-lg">
                    <div className="text-2xl font-bold text-indigo-600 mb-1">
                      {selectedCourse === 'algebra' ? '85' :
                       selectedCourse === 'geometry' ? '92' : '68'}%
                    </div>
                    <div className="text-sm text-edu-gray-600">Average Score</div>
                  </div>
                  <div className="text-center p-4 bg-cyan-100 rounded-lg">
                    <div className="text-2xl font-bold text-cyan-600 mb-1">
                      {selectedCourse === 'algebra' ? '8' :
                       selectedCourse === 'geometry' ? '15' : '4'}
                    </div>
                    <div className="text-sm text-edu-gray-600">Topics Mastered</div>
                  </div>
                  <div className="text-center p-4 bg-green-100 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-1">
                      {selectedCourse === 'algebra' ? '5' :
                       selectedCourse === 'geometry' ? '12' : '3'}
                    </div>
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
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                    <div key={day} className="text-center">
                      <div className="text-xs text-edu-gray-600 mb-2">{day}</div>
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        [2, 3, 1, 4, 2, 1, 0][index] > 0 
                          ? [2, 3, 1, 4, 2, 1, 0][index] >= 4 
                            ? 'bg-green-500' 
                            : [2, 3, 1, 4, 2, 1, 0][index] >= 2 
                            ? 'bg-blue-500' 
                            : 'bg-yellow-500'
                          : 'bg-gray-100'
                      }`}>
                        <span className={`text-xs font-bold ${
                          [2, 3, 1, 4, 2, 1, 0][index] > 0 ? 'text-white' : 'text-gray-600'
                        }`}>
                          {[2, 3, 1, 4, 2, 1, 0][index]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-edu-gray-600">
                  13 lessons completed this week • 
                  <span className="text-green-600 font-semibold ml-1">+12%</span> from last week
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
                    <span className="font-bold text-edu-gray-800">45</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <BookOpen className="w-4 h-4 text-edu-gray-600" />
                      <span className="text-edu-gray-600">Courses Completed</span>
                    </div>
                    <span className="font-bold text-edu-gray-800">3</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <Flame className="w-4 h-4 text-yellow-500" />
                      <span className="text-edu-gray-600">Current Streak</span>
                    </div>
                    <span className="font-bold text-yellow-500">7 days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <Award className="w-4 h-4 text-green-500" />
                      <span className="text-edu-gray-600">Certificates</span>
                    </div>
                    <span className="font-bold text-green-500">2</span>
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
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-lg">🎯</span>
                    </div>
                    <div>
                      <div className="font-medium text-edu-gray-800">First Steps</div>
                      <div className="text-sm text-edu-gray-600">Complete your first lesson</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <span className="text-lg">🔥</span>
                    </div>
                    <div>
                      <div className="font-medium text-edu-gray-800">Streak Master</div>
                      <div className="text-sm text-edu-gray-600">Maintain a 7-day study streak</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
