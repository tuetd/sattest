import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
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

// Helper function to properly format subject names
const formatSubjectName = (subject: string): string => {
  const lowerSubject = subject.toLowerCase();
  if (lowerSubject === 'sat prep' || lowerSubject === 'sat_prep' || lowerSubject === 'sat') {
    return lowerSubject === 'sat' ? 'SAT' : 'SAT Prep';
  }
  return subject.charAt(0).toUpperCase() + subject.slice(1);
};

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
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>(["easy", "medium", "hard"]);
  const [questionCount, setQuestionCount] = useState(20);
  
  // Get target score from localStorage (set in Dashboard)
  const getTargetScore = () => {
    try {
      const stored = localStorage.getItem('satTargetScore');
      return stored ? parseInt(stored) : 1450; // Default to 1450 if not set
    } catch {
      return 1450;
    }
  };

  const { data: mockTests, isLoading } = useQuery<QuizWithResults[]>({
    queryKey: ["/api/mock-tests", selectedSubject],
    queryFn: () => fetch(`/api/mock-tests?subject=${selectedSubject}`).then(res => res.json()),
  });

  // Mock completed test results for all subjects
  const allResults: MockTestResult[] = [
    {
      id: "result-1",
      subject: "algebra",
      userId: "user-1",
      score: 85,
      totalQuestions: 15,
      timeSpent: 1800,
      weakAreas: ["quadratic_equations"],
      completedAt: new Date("2025-01-30T10:30:00Z")
    },
    {
      id: "result-2",
      subject: "algebra",
      userId: "user-1",
      score: 92,
      totalQuestions: 20,
      timeSpent: 2100,
      weakAreas: ["factoring"],
      completedAt: new Date("2025-01-28T14:15:00Z")
    },
    {
      id: "result-3",
      subject: "geometry",
      userId: "user-1",
      score: 78,
      totalQuestions: 12,
      timeSpent: 1500,
      weakAreas: ["area_perimeter", "angles"],
      completedAt: new Date("2025-01-29T16:45:00Z")
    },
    {
      id: "result-4",
      subject: "geometry",
      userId: "user-1",
      score: 88,
      totalQuestions: 18,
      timeSpent: 1950,
      weakAreas: ["triangles"],
      completedAt: new Date("2025-01-27T11:20:00Z")
    },
    {
      id: "result-5",
      subject: "sat",
      userId: "user-1",
      score: 74,
      totalQuestions: 40,
      timeSpent: 3600,
      weakAreas: ["calculator_section", "no_calculator_section"],
      completedAt: new Date("2025-01-26T09:00:00Z")
    },
    {
      id: "result-6",
      subject: "sat",
      userId: "user-1",
      score: 82,
      totalQuestions: 35,
      timeSpent: 3200,
      weakAreas: ["heart_of_algebra"],
      completedAt: new Date("2025-01-24T13:30:00Z")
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
      difficulty: selectedDifficulties[0] || "mixed",
      questions: questionCount.toString(),
      type: 'custom'
    });
    
    toast({
      title: "Generating Custom Test",
      description: `Creating ${questionCount} questions`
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
    { id: "easy", name: "Easy" },
    { id: "medium", name: "Medium" },
    { id: "hard", name: "Hard" }
  ];

  const toggleDifficulty = (difficultyId: string) => {
    setSelectedDifficulties(prev => 
      prev.includes(difficultyId)
        ? prev.filter(d => d !== difficultyId)
        : [...prev, difficultyId]
    );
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
                  <div className="mb-3">
                    <h3 className="font-semibold text-edu-gray-800 mb-1">Comprehensive Test</h3>
                    <p className="text-sm text-edu-gray-600">Based on all your past material and progress</p>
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
                      <div className="grid md:grid-cols-3 gap-4">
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
                          <Select 
                            value={selectedDifficulties.length === 0 ? undefined : "selected"}
                            onValueChange={() => {}}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select Difficulty">
                                {selectedDifficulties.length === 0 ? undefined :
                                selectedDifficulties.length === 1 ? difficulties.find(d => d.id === selectedDifficulties[0])?.name :
                                `${selectedDifficulties.length} selected`}
                              </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                              {difficulties.map((difficulty) => (
                                <div key={difficulty.id} className="flex items-center space-x-2 px-2 py-1.5 hover:bg-gray-50">
                                  <Checkbox 
                                    id={`difficulty-${difficulty.id}`}
                                    checked={selectedDifficulties.includes(difficulty.id)}
                                    onCheckedChange={(e) => {
                                      e?.preventDefault?.();
                                      // Toggle individual difficulty
                                      setSelectedDifficulties(prev => 
                                        prev.includes(difficulty.id)
                                          ? prev.filter(d => d !== difficulty.id)
                                          : [...prev, difficulty.id]
                                      );
                                    }}
                                    data-testid={`checkbox-difficulty-${difficulty.id}`}
                                  />
                                  <label 
                                    htmlFor={`difficulty-${difficulty.id}`}
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer flex-1"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setSelectedDifficulties(prev => 
                                        prev.includes(difficulty.id)
                                          ? prev.filter(d => d !== difficulty.id)
                                          : [...prev, difficulty.id]
                                      );
                                    }}
                                  >
                                    {difficulty.name}
                                  </label>
                                </div>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label className="text-sm font-medium text-edu-gray-600 mb-2 block">Number of Questions</label>
                          <Input
                            type="number"
                            value={questionCount}
                            onChange={(e) => setQuestionCount(Math.max(1, parseInt(e.target.value) || 1))}
                            min="1"
                            placeholder="Enter number of questions"
                            className="text-center"
                          />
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
                              {formatSubjectName(result.subject)} Assessment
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
                              ✓ Completed • Score: {result.score}% • {result.completedAt?.toLocaleDateString()}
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
                                Test Report: {formatSubjectName(result.subject)} Assessment
                              </DialogTitle>
                            </DialogHeader>
                        
                        {/* SAT Section Scores - Only for SAT tests */}
                        {result.subject === 'sat' && (
                          <div className="mb-6">
                            {/* Total SAT Score - Headline */}
                            <div className="text-center mb-8 p-6 bg-gradient-to-r from-edu-purple-ultralight to-edu-blue-ultralight rounded-xl border-2 border-edu-purple-light">
                              <div className="text-6xl font-bold text-edu-purple mb-2">1370</div>
                              <div className="text-2xl font-semibold text-edu-gray-800 mb-1">Total SAT Score</div>
                              <div className="text-lg text-edu-purple font-medium">82nd Percentile</div>
                              <div className="text-sm text-gray-600 mt-2">
                                {(() => {
                                  const targetScore = getTargetScore();
                                  const currentScore = 1370; // This would come from the actual test result
                                  const percentage = Math.round((currentScore / targetScore) * 100);
                                  return `${percentage}% of target goal (${targetScore})`;
                                })()}
                              </div>
                            </div>
                            
                            <h3 className="text-lg font-semibold mb-4">Section Breakdown</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {/* Reading & Writing Pie Chart */}
                              <Card>
                                <CardHeader>
                                  <CardTitle className="text-center">Reading & Writing</CardTitle>
                                </CardHeader>
                                <CardContent className="flex flex-col items-center">
                                  <div className="relative w-32 h-32 mb-4">
                                    <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                                      {/* Background circle */}
                                      <circle
                                        cx="60"
                                        cy="60"
                                        r="54"
                                        stroke="#f3f4f6"
                                        strokeWidth="12"
                                        fill="transparent"
                                      />
                                      {/* Progress circle */}
                                      <circle
                                        cx="60"
                                        cy="60"
                                        r="54"
                                        stroke="#0066FF"
                                        strokeWidth="12"
                                        fill="transparent"
                                        strokeDasharray={`${(650 - 200) / (800 - 200) * 339.292} 339.292`}
                                        strokeLinecap="round"
                                      />
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                      <div className="text-center">
                                        <div className="text-2xl font-bold text-edu-blue">650</div>
                                        <div className="text-xs text-gray-600">out of 800</div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-sm text-gray-600">Score Range: 200-800</div>
                                    <div className="text-xs text-gray-500 mt-1">75th percentile</div>
                                  </div>
                                </CardContent>
                              </Card>

                              {/* Math Pie Chart */}
                              <Card>
                                <CardHeader>
                                  <CardTitle className="text-center">Math</CardTitle>
                                </CardHeader>
                                <CardContent className="flex flex-col items-center">
                                  <div className="relative w-32 h-32 mb-4">
                                    <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                                      {/* Background circle */}
                                      <circle
                                        cx="60"
                                        cy="60"
                                        r="54"
                                        stroke="#f3f4f6"
                                        strokeWidth="12"
                                        fill="transparent"
                                      />
                                      {/* Progress circle */}
                                      <circle
                                        cx="60"
                                        cy="60"
                                        r="54"
                                        stroke="#00CC7A"
                                        strokeWidth="12"
                                        fill="transparent"
                                        strokeDasharray={`${(720 - 200) / (800 - 200) * 339.292} 339.292`}
                                        strokeLinecap="round"
                                      />
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                      <div className="text-center">
                                        <div className="text-2xl font-bold text-edu-green">720</div>
                                        <div className="text-xs text-gray-600">out of 800</div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-sm text-gray-600">Score Range: 200-800</div>
                                    <div className="text-xs text-gray-500 mt-1">88th percentile</div>
                                  </div>
                                </CardContent>
                              </Card>
                            </div>
                          </div>
                        )}
                        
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
                    <span className="font-bold text-edu-gray-800">{filteredResults?.length || 0}</span>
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

          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}