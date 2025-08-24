import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Clock, 
  Target, 
  TrendingUp, 
  BookOpen,
  Play,
  BarChart3,
  Calendar,
  Settings,
  Zap,
  Brain,
  ListChecks,
  Timer,
  FileText,
  CheckCircle,
  XCircle
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { toast } from "@/hooks/use-toast";
import type { QuizWithResults, MockTestResult } from "@shared/schema";
import Footer from "@/components/footer";

// Mock detailed test report data
const mockTestReportData = {
  id: "test-report-1",
  testName: "Algebra Assessment",
  subject: "Algebra",
  completedAt: "2024-01-15T10:30:00Z",
  totalQuestions: 15,
  correctAnswers: 12,
  score: 80,
  timeSpent: 1800, // 30 minutes in seconds
  questions: [
    {
      id: 1,
      section: "Linear Equations",
      domain: "Algebra",
      skill: "Solving Linear Equations",
      difficulty: "Medium",
      type: "Multiple Choice",
      question: "Solve for x: 2x + 5 = 13",
      correctAnswer: "x = 4",
      userAnswer: "x = 4",
      isCorrect: true,
      timeSpent: 120, // 2 minutes
      explanation: "Subtract 5 from both sides: 2x = 8, then divide by 2: x = 4"
    },
    {
      id: 2,
      section: "Quadratic Equations",
      domain: "Algebra",
      skill: "Factoring Quadratics",
      difficulty: "Hard",
      type: "Multiple Choice",
      question: "Factor: x² - 5x + 6",
      correctAnswer: "(x - 2)(x - 3)",
      userAnswer: "(x - 1)(x - 6)",
      isCorrect: false,
      timeSpent: 180, // 3 minutes
      explanation: "Find two numbers that multiply to 6 and add to -5: -2 and -3. So x² - 5x + 6 = (x - 2)(x - 3)"
    },
    {
      id: 3,
      section: "Linear Equations",
      domain: "Algebra", 
      skill: "Systems of Equations",
      difficulty: "Medium",
      type: "Multiple Choice",
      question: "Solve the system: x + y = 5, 2x - y = 1",
      correctAnswer: "x = 2, y = 3",
      userAnswer: "x = 2, y = 3",
      isCorrect: true,
      timeSpent: 150,
      explanation: "Add the equations: 3x = 6, so x = 2. Substitute back: 2 + y = 5, so y = 3"
    },
    {
      id: 4,
      section: "Polynomials",
      domain: "Algebra",
      skill: "Polynomial Operations",
      difficulty: "Easy",
      type: "Multiple Choice", 
      question: "Simplify: (2x + 3) + (4x - 1)",
      correctAnswer: "6x + 2",
      userAnswer: "6x + 2",
      isCorrect: true,
      timeSpent: 90,
      explanation: "Combine like terms: 2x + 4x = 6x and 3 + (-1) = 2, giving 6x + 2"
    },
    {
      id: 5,
      section: "Inequalities",
      domain: "Algebra",
      skill: "Solving Inequalities",
      difficulty: "Medium",
      type: "Multiple Choice",
      question: "Solve: 3x - 7 > 8",
      correctAnswer: "x > 5",
      userAnswer: "x < 5",
      isCorrect: false,
      timeSpent: 135,
      explanation: "Add 7 to both sides: 3x > 15, then divide by 3: x > 5"
    }
  ]
};

export default function MockTests() {
  const [, setLocation] = useLocation();
  const [selectedSubject, setSelectedSubject] = useState("algebra");
  const [showTestPlanGenerator, setShowTestPlanGenerator] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("mixed");
  const [testDuration, setTestDuration] = useState("30");
  const [questionCount, setQuestionCount] = useState("20");

  const { data: mockTests, isLoading } = useQuery<QuizWithResults[]>({
    queryKey: ["/api/mock-tests", selectedSubject],
    queryFn: () => fetch(`/api/mock-tests?subject=${selectedSubject}`).then(res => res.json()),
  });

  // Mock completed test results for all subjects
  const allResults: MockTestResult[] = [
    {
      id: "result-1",
      testId: "algebra-1",
      subject: "algebra",
      score: 85,
      totalQuestions: 15,
      timeSpent: 1800,
      completedAt: "2025-01-30T10:30:00Z"
    },
    {
      id: "result-2",
      testId: "algebra-2",
      subject: "algebra",
      score: 92,
      totalQuestions: 20,
      timeSpent: 2100,
      completedAt: "2025-01-28T14:15:00Z"
    },
    {
      id: "result-3",
      testId: "geometry-1",
      subject: "geometry",
      score: 78,
      totalQuestions: 12,
      timeSpent: 1500,
      completedAt: "2025-01-29T16:45:00Z"
    },
    {
      id: "result-4",
      testId: "geometry-2",
      subject: "geometry",
      score: 88,
      totalQuestions: 18,
      timeSpent: 1950,
      completedAt: "2025-01-27T11:20:00Z"
    },
    {
      id: "result-5",
      testId: "sat-1",
      subject: "sat",
      score: 74,
      totalQuestions: 40,
      timeSpent: 3600,
      completedAt: "2025-01-26T09:00:00Z"
    },
    {
      id: "result-6",
      testId: "sat-2",
      subject: "sat",
      score: 82,
      totalQuestions: 35,
      timeSpent: 3200,
      completedAt: "2025-01-24T13:30:00Z"
    }
  ];

  // Filter results based on selected subject
  const filteredResults = allResults.filter(result => result.subject === selectedSubject);

  const { data: results } = useQuery<MockTestResult[]>({
    queryKey: ["/api/mock-test-results", selectedSubject],
    queryFn: () => fetch(`/api/mock-test-results?subject=${selectedSubject}`).then(res => res.json()),
  });

  const startTest = (testId: string) => {
    setLocation(`/mock-tests/${testId}`);
  };

  const generateCustomTest = () => {
    const params = new URLSearchParams({
      subject: selectedSubject,
      category: selectedCategory,
      difficulty: selectedDifficulty,
      duration: testDuration,
      questions: questionCount,
      type: 'custom'
    });
    
    toast({
      title: "Generating Custom Test",
      description: `Creating ${questionCount} questions for ${testDuration} minutes`
    });
    
    // Navigate to generated test
    setLocation(`/mock-tests/custom?${params}`);
  };

  const generateFullTest = () => {
    const params = new URLSearchParams({
      subject: selectedSubject,
      type: 'comprehensive',
      duration: '60',
      questions: '40'
    });
    
    toast({
      title: "Generating Comprehensive Test",
      description: "Based on all your past material and progress"
    });
    
    setLocation(`/mock-tests/comprehensive?${params}`);
  };

  const subjects = [
    { id: "algebra", name: "Algebra", color: "blue" },
    { id: "geometry", name: "Geometry", color: "green" },
    { id: "sat", name: "SAT Prep", color: "purple" }
  ];

  const categories = {
    algebra: [
      { id: "all", name: "All Topics" },
      { id: "linear_equations", name: "Linear Equations" },
      { id: "quadratic_equations", name: "Quadratic Equations" },
      { id: "polynomials", name: "Polynomials" },
      { id: "factoring", name: "Factoring" },
      { id: "inequalities", name: "Inequalities" }
    ],
    geometry: [
      { id: "all", name: "All Topics" },
      { id: "basic_shapes", name: "Basic Shapes" },
      { id: "area_perimeter", name: "Area & Perimeter" },
      { id: "angles", name: "Angles" },
      { id: "triangles", name: "Triangles" },
      { id: "circles", name: "Circles" }
    ],
    sat: [
      { id: "all", name: "All Topics" },
      { id: "heart_of_algebra", name: "Heart of Algebra" },
      { id: "problem_solving", name: "Problem Solving & Data Analysis" },
      { id: "passport_to_advanced", name: "Passport to Advanced Math" },
      { id: "additional_topics", name: "Additional Topics in Math" },
      { id: "full_practice", name: "Full Practice Test" }
    ]
  };

  const difficulties = [
    { id: "mixed", name: "Mixed Levels" },
    { id: "easy", name: "Easy" },
    { id: "medium", name: "Medium" },
    { id: "hard", name: "Hard" }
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
            {/* Test Plan Generation */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="w-5 h-5" />
                  <span>Generate Test Plan</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Full Test Option */}
                <div className="p-4 border border-edu-blue/40 bg-edu-light-blue rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-edu-gray-800 mb-1">Comprehensive Test</h3>
                      <p className="text-sm text-edu-gray-600">Based on all your past material and progress</p>
                    </div>
                    <div className="text-right text-sm text-edu-gray-600">
                      <div className="flex items-center space-x-2">
                        <Timer className="w-4 h-4" />
                        <span>60 minutes</span>
                      </div>
                      <div className="flex items-center space-x-2 mt-1">
                        <ListChecks className="w-4 h-4" />
                        <span>40 questions</span>
                      </div>
                    </div>
                  </div>
                  <Button onClick={generateFullTest} className="w-full bg-edu-blue hover:bg-blue-700">
                    <Zap className="w-4 h-4 mr-2" />
                    Generate Full Test
                  </Button>
                </div>

                <Separator />

                {/* Custom Test Generator */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-edu-gray-800">Custom Test Generator</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowTestPlanGenerator(!showTestPlanGenerator)}
                    >
                      <Settings className="w-4 h-4 mr-2" />
                      {showTestPlanGenerator ? 'Hide Options' : 'Show Options'}
                    </Button>
                  </div>

                  {showTestPlanGenerator && (
                    <div className="space-y-4 p-4 bg-edu-gray-50 rounded-lg">
                      <div className="grid md:grid-cols-2 gap-4">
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

                        <div>
                          <label className="text-sm font-medium text-edu-gray-600 mb-2 block">Duration (minutes)</label>
                          <Select value={testDuration} onValueChange={setTestDuration}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="15">15 minutes</SelectItem>
                              <SelectItem value="30">30 minutes</SelectItem>
                              <SelectItem value="45">45 minutes</SelectItem>
                              <SelectItem value="60">60 minutes</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label className="text-sm font-medium text-edu-gray-600 mb-2 block">Questions</label>
                          <Select value={questionCount} onValueChange={setQuestionCount}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="10">10 questions</SelectItem>
                              <SelectItem value="15">15 questions</SelectItem>
                              <SelectItem value="20">20 questions</SelectItem>
                              <SelectItem value="25">25 questions</SelectItem>
                              <SelectItem value="30">30 questions</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <Button onClick={generateCustomTest} className="w-full bg-edu-green hover:bg-green-700">
                        <Target className="w-4 h-4 mr-2" />
                        Generate Custom Test
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Available Preset Tests */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Start Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockTests?.map((test) => (
                    <div 
                      key={test.id}
                      className="flex items-center justify-between p-4 border border-edu-gray-100 rounded-lg hover:bg-gray-50 transition-colors"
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
                        variant="outline"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Start Test
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Completed Tests Section */}
            {filteredResults.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Completed {subjects.find(s => s.id === selectedSubject)?.name} Tests</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {filteredResults.map((result) => (
                      <div key={result.id} className="flex items-center justify-between p-4 border border-edu-gray-100 rounded-lg bg-green-25 hover:bg-green-50 transition-colors">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                            <CheckCircle className="w-6 h-6 text-green-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-edu-gray-800">
                              {result.subject.charAt(0).toUpperCase() + result.subject.slice(1)} Assessment
                            </h3>
                            <div className="flex items-center space-x-4 text-sm text-edu-gray-600">
                              <div className="flex items-center space-x-1">
                                <Clock className="w-4 h-4" />
                                <span>{Math.floor(result.timeSpent / 60)} minutes</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <BookOpen className="w-4 h-4" />
                                <span>{result.totalQuestions} questions</span>
                              </div>
                              <Badge variant="secondary">Mixed</Badge>
                            </div>
                            <div className="text-sm text-green-600 mt-1 font-medium">
                              ✓ Completed • Score: {result.score}% • {new Date(result.completedAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              className="bg-green-600 hover:bg-green-700 text-white"
                              data-testid={`report-summary-${result.id}`}
                            >
                              <BarChart3 className="w-4 h-4 mr-2" />
                              Report Summary
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle className="text-2xl font-bold">
                                Test Report: {result.subject.charAt(0).toUpperCase() + result.subject.slice(1)} Assessment
                              </DialogTitle>
                            </DialogHeader>
                        
                        {/* Report Overview */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                          <Card>
                            <CardContent className="p-4 text-center">
                              <div className="text-2xl font-bold text-edu-blue">80%</div>
                              <div className="text-sm text-gray-600">Final Score</div>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardContent className="p-4 text-center">
                              <div className="text-2xl font-bold text-edu-green">12</div>
                              <div className="text-sm text-gray-600">Correct Answers</div>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardContent className="p-4 text-center">
                              <div className="text-2xl font-bold text-edu-gray-800">15</div>
                              <div className="text-sm text-gray-600">Total Questions</div>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardContent className="p-4 text-center">
                              <div className="text-2xl font-bold text-edu-warning">30m 0s</div>
                              <div className="text-sm text-gray-600">Time Spent</div>
                            </CardContent>
                          </Card>
                        </div>

                        {/* Detailed Question Analysis */}
                        <div className="space-y-4">
                          <h3 className="text-xl font-semibold">Detailed Question Analysis</h3>
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead className="w-12">#</TableHead>
                                <TableHead>Section</TableHead>
                                <TableHead>Domain</TableHead>
                                <TableHead>Skill</TableHead>
                                <TableHead>Difficulty</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Time Spent</TableHead>
                                <TableHead className="w-16">Result</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {mockTestReportData.questions.map((question, index) => (
                                <TableRow key={question.id} className={question.isCorrect ? "" : "bg-red-50"}>
                                  <TableCell className="font-medium">{index + 1}</TableCell>
                                  <TableCell className="font-medium">{question.section}</TableCell>
                                  <TableCell>{question.domain}</TableCell>
                                  <TableCell>{question.skill}</TableCell>
                                  <TableCell>
                                    <Badge 
                                      variant={
                                        question.difficulty === "Easy" ? "secondary" :
                                        question.difficulty === "Medium" ? "default" : "destructive"
                                      }
                                    >
                                      {question.difficulty}
                                    </Badge>
                                  </TableCell>
                                  <TableCell>{question.type}</TableCell>
                                  <TableCell>{Math.floor(question.timeSpent / 60)}m {question.timeSpent % 60}s</TableCell>
                                  <TableCell>
                                    {question.isCorrect ? (
                                      <CheckCircle className="w-5 h-5 text-green-500" />
                                    ) : (
                                      <XCircle className="w-5 h-5 text-red-500" />
                                    )}
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>

                            {/* Report Overview */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                              <Card>
                                <CardContent className="p-4 text-center">
                                  <div className="text-2xl font-bold text-edu-blue">{result.score}%</div>
                                  <div className="text-sm text-gray-600">Final Score</div>
                                </CardContent>
                              </Card>
                              <Card>
                                <CardContent className="p-4 text-center">
                                  <div className="text-2xl font-bold text-edu-green">{Math.round(result.score * result.totalQuestions / 100)}</div>
                                  <div className="text-sm text-gray-600">Correct Answers</div>
                                </CardContent>
                              </Card>
                              <Card>
                                <CardContent className="p-4 text-center">
                                  <div className="text-2xl font-bold text-edu-gray-800">{result.totalQuestions}</div>
                                  <div className="text-sm text-gray-600">Total Questions</div>
                                </CardContent>
                              </Card>
                              <Card>
                                <CardContent className="p-4 text-center">
                                  <div className="text-2xl font-bold text-edu-warning">
                                    {Math.floor(result.timeSpent / 60)}m {result.timeSpent % 60}s
                                  </div>
                                  <div className="text-sm text-gray-600">Time Spent</div>
                                </CardContent>
                              </Card>
                            </div>

                            {/* Performance Summary */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                              <Card>
                                <CardHeader>
                                  <CardTitle>Performance Summary</CardTitle>
                                </CardHeader>
                                <CardContent>
                                  <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                      <span>Overall Performance</span>
                                      <span className={`font-bold ${result.score >= 80 ? 'text-green-600' : result.score >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                                        {result.score >= 80 ? 'Excellent' : result.score >= 60 ? 'Good' : 'Needs Improvement'}
                                      </span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                      <span>Time Management</span>
                                      <span className="font-bold text-blue-600">Efficient</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                      <span>Accuracy Rate</span>
                                      <span className="font-bold text-green-600">{result.score}%</span>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Recent Results */}
            {filteredResults.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Recent {subjects.find(s => s.id === selectedSubject)?.name} Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {filteredResults.slice(0, 5).map((result) => (
                      <div 
                        key={result.id}
                        className="flex items-center justify-between p-3 bg-edu-gray-50 rounded-lg"
                      >
                        <div className="flex-1">
                          <p className="font-medium text-edu-gray-800">
                            {result.subject.charAt(0).toUpperCase() + result.subject.slice(1)} Assessment
                          </p>
                          <p className="text-sm text-edu-gray-600">
                            {new Date(result.completedAt).toLocaleDateString()} • 
                            {Math.floor(result.timeSpent / 60)}m {result.timeSpent % 60}s
                          </p>
                        </div>
                        <div className="flex items-center space-x-3">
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
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm" data-testid={`test-report-${result.id}`}>
                                <FileText className="w-4 h-4 mr-1" />
                                Test Report
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle className="text-2xl font-bold">
                                  Test Report: {result.subject.charAt(0).toUpperCase() + result.subject.slice(1)} Assessment
                                </DialogTitle>
                              </DialogHeader>
                              
                              {/* Report Overview */}
                              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                                <Card>
                                  <CardContent className="p-4 text-center">
                                    <div className="text-2xl font-bold text-edu-blue">{result.score}%</div>
                                    <div className="text-sm text-gray-600">Final Score</div>
                                  </CardContent>
                                </Card>
                                <Card>
                                  <CardContent className="p-4 text-center">
                                    <div className="text-2xl font-bold text-edu-green">{result.score}</div>
                                    <div className="text-sm text-gray-600">Correct Answers</div>
                                  </CardContent>
                                </Card>
                                <Card>
                                  <CardContent className="p-4 text-center">
                                    <div className="text-2xl font-bold text-edu-gray-800">{result.totalQuestions}</div>
                                    <div className="text-sm text-gray-600">Total Questions</div>
                                  </CardContent>
                                </Card>
                                <Card>
                                  <CardContent className="p-4 text-center">
                                    <div className="text-2xl font-bold text-edu-warning">
                                      {Math.floor(result.timeSpent / 60)}m {result.timeSpent % 60}s
                                    </div>
                                    <div className="text-sm text-gray-600">Time Spent</div>
                                  </CardContent>
                                </Card>
                              </div>

                              {/* Detailed Question Analysis */}
                              <div className="space-y-4">
                                <h3 className="text-xl font-semibold">Detailed Question Analysis</h3>
                                <Table>
                                  <TableHeader>
                                    <TableRow>
                                      <TableHead className="w-12">#</TableHead>
                                      <TableHead>Section</TableHead>
                                      <TableHead>Domain</TableHead>
                                      <TableHead>Skill</TableHead>
                                      <TableHead>Difficulty</TableHead>
                                      <TableHead>Type</TableHead>
                                      <TableHead>Correct Answer</TableHead>
                                      <TableHead>Your Answer</TableHead>
                                      <TableHead>Time</TableHead>
                                      <TableHead className="w-16">Result</TableHead>
                                    </TableRow>
                                  </TableHeader>
                                  <TableBody>
                                    {mockTestReportData.questions.map((question, index) => (
                                      <TableRow key={question.id} className={question.isCorrect ? "" : "bg-red-50"}>
                                        <TableCell className="font-medium">{index + 1}</TableCell>
                                        <TableCell className="font-medium">{question.section}</TableCell>
                                        <TableCell>{question.domain}</TableCell>
                                        <TableCell>{question.skill}</TableCell>
                                        <TableCell>
                                          <Badge 
                                            variant={
                                              question.difficulty === "Easy" ? "secondary" :
                                              question.difficulty === "Medium" ? "default" : "destructive"
                                            }
                                          >
                                            {question.difficulty}
                                          </Badge>
                                        </TableCell>
                                        <TableCell>{question.type}</TableCell>
                                        <TableCell className="font-mono text-sm">{question.correctAnswer}</TableCell>
                                        <TableCell className={`font-mono text-sm ${question.isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                                          {question.userAnswer}
                                        </TableCell>
                                        <TableCell>{Math.floor(question.timeSpent / 60)}m {question.timeSpent % 60}s</TableCell>
                                        <TableCell>
                                          {question.isCorrect ? (
                                            <CheckCircle className="w-5 h-5 text-green-500" />
                                          ) : (
                                            <XCircle className="w-5 h-5 text-red-500" />
                                          )}
                                        </TableCell>
                                      </TableRow>
                                    ))}
                                  </TableBody>
                                </Table>
                              </div>

                              {/* Performance Summary */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                                <Card>
                                  <CardHeader>
                                    <CardTitle>Performance by Section</CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <div className="space-y-3">
                                      <div className="flex justify-between items-center">
                                        <span>Linear Equations</span>
                                        <span className="font-bold text-green-600">2/2 (100%)</span>
                                      </div>
                                      <div className="flex justify-between items-center">
                                        <span>Quadratic Equations</span>
                                        <span className="font-bold text-red-600">0/1 (0%)</span>
                                      </div>
                                      <div className="flex justify-between items-center">
                                        <span>Polynomials</span>
                                        <span className="font-bold text-green-600">1/1 (100%)</span>
                                      </div>
                                      <div className="flex justify-between items-center">
                                        <span>Inequalities</span>
                                        <span className="font-bold text-red-600">0/1 (0%)</span>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                                
                                <Card>
                                  <CardHeader>
                                    <CardTitle>Performance by Difficulty</CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <div className="space-y-3">
                                      <div className="flex justify-between items-center">
                                        <span>Easy</span>
                                        <span className="font-bold text-green-600">1/1 (100%)</span>
                                      </div>
                                      <div className="flex justify-between items-center">
                                        <span>Medium</span>
                                        <span className="font-bold text-orange-600">2/3 (67%)</span>
                                      </div>
                                      <div className="flex justify-between items-center">
                                        <span>Hard</span>
                                        <span className="font-bold text-red-600">0/1 (0%)</span>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                              </div>

                              {/* Recommendations */}
                              <Card className="mt-6">
                                <CardHeader>
                                  <CardTitle>Recommendations for Improvement</CardTitle>
                                </CardHeader>
                                <CardContent>
                                  <div className="space-y-3">
                                    <div className="p-3 bg-red-50 rounded-lg border-l-4 border-red-400">
                                      <h4 className="font-semibold text-red-800">Focus Area: Quadratic Equations</h4>
                                      <p className="text-sm text-red-700">Review factoring techniques and practice identifying factor pairs.</p>
                                    </div>
                                    <div className="p-3 bg-red-50 rounded-lg border-l-4 border-red-400">
                                      <h4 className="font-semibold text-red-800">Focus Area: Inequalities</h4>
                                      <p className="text-sm text-red-700">Practice solving linear inequalities and remember to flip the inequality sign when dividing by negative numbers.</p>
                                    </div>
                                    <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-400">
                                      <h4 className="font-semibold text-green-800">Strength: Linear Equations</h4>
                                      <p className="text-sm text-green-700">Excellent work! You've mastered basic linear equation solving.</p>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </DialogContent>
                          </Dialog>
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
      
      <Footer />
    </div>
  );
}