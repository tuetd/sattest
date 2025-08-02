import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Clock, 
  Target, 
  TrendingUp, 
  BookOpen,
  Play,
  BarChart3,
  Calendar
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { toast } from "@/hooks/use-toast";
import type { QuizWithResults, MockTestResult } from "@shared/schema";

export default function MockTests() {
  const [, setLocation] = useLocation();
  const [selectedSubject, setSelectedSubject] = useState("algebra");

  const { data: mockTests, isLoading } = useQuery<QuizWithResults[]>({
    queryKey: ["/api/mock-tests", selectedSubject],
    queryFn: () => fetch(`/api/mock-tests?subject=${selectedSubject}`).then(res => res.json()),
  });

  const { data: results } = useQuery<MockTestResult[]>({
    queryKey: ["/api/mock-test-results", selectedSubject],
    queryFn: () => fetch(`/api/mock-test-results?subject=${selectedSubject}`).then(res => res.json()),
  });

  const startTest = (testId: string) => {
    setLocation(`/mock-tests/${testId}`);
  };

  const subjects = [
    { id: "algebra", name: "Algebra", color: "blue" },
    { id: "geometry", name: "Geometry", color: "green" }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-edu-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
                ))}
              </div>
              <div className="h-64 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const latestResult = results?.[0];
  const averageScore = results?.length ? 
    Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length) : 0;

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-edu-gray-800 mb-4">Mock Tests</h1>
          <p className="text-xl text-edu-gray-600">Assess your knowledge and identify areas for improvement</p>
        </div>

        {/* Subject Tabs */}
        <div className="flex space-x-2 mb-8">
          {subjects.map((subject) => (
            <Button
              key={subject.id}
              variant={selectedSubject === subject.id ? "default" : "outline"}
              onClick={() => setSelectedSubject(subject.id)}
              className={selectedSubject === subject.id ? "bg-edu-blue hover:bg-blue-700" : ""}
            >
              {subject.name}
            </Button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Available Mock Tests */}
            <Card>
              <CardHeader>
                <CardTitle>Available Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockTests?.map((test) => (
                    <div 
                      key={test.id}
                      className="flex items-center justify-between p-4 border border-edu-gray-100 rounded-lg hover:shadow-sm transition-shadow"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-edu-light-blue rounded-lg flex items-center justify-center">
                          <Target className="w-6 h-6 text-edu-blue" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-edu-gray-800">{test.title}</h3>
                          <div className="flex items-center space-x-4 text-sm text-edu-gray-600">
                            <div className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{test.timeLimit} minutes</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <BookOpen className="w-4 h-4" />
                              <span>{(test.questions as any[]).length} questions</span>
                            </div>
                            <Badge variant="secondary" className="capitalize">
                              {test.difficulty}
                            </Badge>
                          </div>
                          {test.lastScore && (
                            <div className="text-sm text-edu-green mt-1">
                              Last score: {test.lastScore}% • {test.attempts} attempts
                            </div>
                          )}
                        </div>
                      </div>
                      <Button 
                        onClick={() => startTest(test.id)}
                        className="bg-edu-blue hover:bg-blue-700"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Start Test
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Results */}
            {results && results.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Recent Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {results.slice(0, 5).map((result) => (
                      <div 
                        key={result.id}
                        className="flex items-center justify-between p-3 bg-edu-gray-50 rounded-lg"
                      >
                        <div>
                          <p className="font-medium text-edu-gray-800">
                            {result.subject.charAt(0).toUpperCase() + result.subject.slice(1)} Assessment
                          </p>
                          <p className="text-sm text-edu-gray-600">
                            {new Date(result.completedAt).toLocaleDateString()} • 
                            {Math.floor(result.timeSpent / 60)}m {result.timeSpent % 60}s
                          </p>
                        </div>
                        <div className="text-right">
                          <div className={`text-lg font-bold ${
                            result.score >= 80 ? 'text-edu-success' :
                            result.score >= 60 ? 'text-edu-warning' : 'text-red-500'
                          }`}>
                            {result.score}%
                          </div>
                          <div className="text-sm text-edu-gray-600">
                            {result.score}/{result.totalQuestions}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Performance Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-edu-gray-600">Average Score</span>
                      <span className="font-bold text-edu-blue">{averageScore}%</span>
                    </div>
                    <Progress value={averageScore} className="h-2" />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-edu-gray-600">Tests Completed</span>
                    <span className="font-bold text-edu-gray-800">{results?.length || 0}</span>
                  </div>
                  {latestResult && (
                    <div className="flex justify-between items-center">
                      <span className="text-edu-gray-600">Latest Score</span>
                      <span className={`font-bold ${
                        latestResult.score >= 80 ? 'text-edu-success' :
                        latestResult.score >= 60 ? 'text-edu-warning' : 'text-red-500'
                      }`}>
                        {latestResult.score}%
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Study Recommendations */}
            {latestResult && latestResult.weakAreas && (latestResult.weakAreas as string[]).length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Areas to Improve</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {(latestResult.weakAreas as string[]).map((area, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-edu-gray-800">{area.replace('_', ' ')}</span>
                        <Button size="sm" variant="outline">
                          Practice
                        </Button>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-4 bg-edu-green hover:bg-green-700">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Create Study Plan
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full bg-edu-blue hover:bg-blue-700">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
                <Button variant="outline" className="w-full">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Test
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}