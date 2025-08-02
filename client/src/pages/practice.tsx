import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Target, 
  Clock, 
  BookOpen,
  Play,
  Settings,
  TrendingUp,
  Zap
} from "lucide-react";
import type { Quiz, PracticeResult } from "@shared/schema";

export default function Practice() {
  const [, setLocation] = useLocation();
  const [selectedSubject, setSelectedSubject] = useState("algebra");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");

  const { data: practiceQuizzes, isLoading } = useQuery<Quiz[]>({
    queryKey: ["/api/practice-quizzes", selectedSubject, selectedCategory, selectedDifficulty],
    queryFn: () => {
      const params = new URLSearchParams({
        subject: selectedSubject,
        ...(selectedCategory !== "all" && { category: selectedCategory }),
        ...(selectedDifficulty !== "all" && { difficulty: selectedDifficulty })
      });
      return fetch(`/api/practice-quizzes?${params}`).then(res => res.json());
    },
  });

  const { data: results } = useQuery<PracticeResult[]>({
    queryKey: ["/api/practice-results"],
    queryFn: () => fetch("/api/practice-results").then(res => res.json()),
  });

  const subjects = [
    { id: "algebra", name: "Algebra" },
    { id: "geometry", name: "Geometry" }
  ];

  const categories = {
    algebra: [
      { id: "all", name: "All Categories" },
      { id: "linear_equations", name: "Linear Equations" },
      { id: "quadratic_equations", name: "Quadratic Equations" },
      { id: "polynomials", name: "Polynomials" },
      { id: "factoring", name: "Factoring" },
      { id: "inequalities", name: "Inequalities" }
    ],
    geometry: [
      { id: "all", name: "All Categories" },
      { id: "basic_shapes", name: "Basic Shapes" },
      { id: "area_perimeter", name: "Area & Perimeter" },
      { id: "angles", name: "Angles" },
      { id: "triangles", name: "Triangles" },
      { id: "circles", name: "Circles" }
    ]
  };

  const difficulties = [
    { id: "all", name: "All Levels" },
    { id: "easy", name: "Easy" },
    { id: "medium", name: "Medium" },
    { id: "hard", name: "Hard" }
  ];

  const generateCustomQuiz = () => {
    const params = new URLSearchParams({
      subject: selectedSubject,
      category: selectedCategory,
      difficulty: selectedDifficulty,
      count: "10"
    });
    setLocation(`/practice/custom?${params}`);
  };

  const startPractice = (quizId: string) => {
    setLocation(`/practice/${quizId}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-edu-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
                ))}
              </div>
              <div className="h-64 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const recentResults = results?.slice(0, 5) || [];
  const totalPracticed = results?.length || 0;
  const averageScore = results?.length ? 
    Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length) : 0;

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-edu-gray-800 mb-4">Practice Questions</h1>
          <p className="text-xl text-edu-gray-600">Strengthen your skills with targeted practice</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="w-5 h-5" />
                  <span>Customize Your Practice</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="text-sm font-medium text-edu-gray-600 mb-2 block">Subject</label>
                    <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects.map((subject) => (
                          <SelectItem key={subject.id} value={subject.id}>
                            {subject.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-edu-gray-600 mb-2 block">Category</label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories[selectedSubject as keyof typeof categories]?.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-edu-gray-600 mb-2 block">Difficulty</label>
                    <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {difficulties.map((difficulty) => (
                          <SelectItem key={difficulty.id} value={difficulty.id}>
                            {difficulty.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <Button 
                  onClick={generateCustomQuiz}
                  className="w-full bg-edu-green hover:bg-green-700"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Generate Custom Quiz
                </Button>
              </CardContent>
            </Card>

            {/* Available Practice Sets */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Practice</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {practiceQuizzes?.map((quiz) => (
                    <div 
                      key={quiz.id}
                      className="flex items-center justify-between p-4 border border-edu-gray-100 rounded-lg hover:shadow-sm transition-shadow"
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          quiz.difficulty === 'easy' ? 'bg-green-100' :
                          quiz.difficulty === 'medium' ? 'bg-yellow-100' : 'bg-red-100'
                        }`}>
                          <Target className={`w-6 h-6 ${
                            quiz.difficulty === 'easy' ? 'text-green-600' :
                            quiz.difficulty === 'medium' ? 'text-yellow-600' : 'text-red-600'
                          }`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-edu-gray-800">{quiz.title}</h3>
                          <div className="flex items-center space-x-4 text-sm text-edu-gray-600">
                            <div className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{quiz.timeLimit} min</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <BookOpen className="w-4 h-4" />
                              <span>{(quiz.questions as any[]).length} questions</span>
                            </div>
                            <Badge 
                              variant="secondary" 
                              className={`capitalize ${
                                quiz.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                                quiz.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                              }`}
                            >
                              {quiz.difficulty}
                            </Badge>
                            {quiz.category && (
                              <Badge variant="outline" className="capitalize">
                                {quiz.category.replace('_', ' ')}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <Button 
                        onClick={() => startPractice(quiz.id)}
                        className="bg-edu-blue hover:bg-blue-700"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Practice
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Practice Results */}
            {recentResults.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Recent Practice</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentResults.map((result) => (
                      <div 
                        key={result.id}
                        className="flex items-center justify-between p-3 bg-edu-gray-50 rounded-lg"
                      >
                        <div>
                          <p className="font-medium text-edu-gray-800 capitalize">
                            {result.category.replace('_', ' ')} • {result.difficulty}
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
            {/* Practice Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Practice Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-edu-gray-600">Questions Answered</span>
                    <span className="font-bold text-edu-blue">{totalPracticed}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-edu-gray-600">Average Score</span>
                    <span className="font-bold text-edu-green">{averageScore}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-edu-gray-600">This Week</span>
                    <span className="font-bold text-edu-gray-800">
                      {results?.filter(r => {
                        const weekAgo = new Date();
                        weekAgo.setDate(weekAgo.getDate() - 7);
                        return new Date(r.completedAt) > weekAgo;
                      }).length || 0}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Study Streaks */}
            <Card>
              <CardHeader>
                <CardTitle>Study Streak</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-edu-warning mb-2">7</div>
                  <p className="text-edu-gray-600 mb-4">Days in a row</p>
                  <Button variant="outline" className="w-full">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View Progress
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Practice</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full bg-green-500 hover:bg-green-600">
                  <Target className="w-4 h-4 mr-2" />
                  Easy Questions
                </Button>
                <Button className="w-full bg-yellow-500 hover:bg-yellow-600">
                  <Target className="w-4 h-4 mr-2" />
                  Medium Questions
                </Button>
                <Button className="w-full bg-red-500 hover:bg-red-600">
                  <Target className="w-4 h-4 mr-2" />
                  Hard Questions
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}