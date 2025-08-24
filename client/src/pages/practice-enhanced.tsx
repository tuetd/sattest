import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { 
  Target, 
  Clock, 
  BookOpen,
  Play,
  Settings,
  TrendingUp,
  Zap,
  ChevronLeft,
  ChevronRight,
  Timer,
  Lightbulb,
  HelpCircle,
  BookOpenCheck,
  MessageSquare,
  Send,
  Bookmark,
  BookmarkCheck,
  BarChart3,
  Pause,
  RotateCcw,
  Flag,
  Minimize2,
  Maximize2,
  X,
  AlertTriangle,
  MessageCircle,
  Brain,
  ListChecks,
  Calculator,
  Triangle,
  FileText,
  CheckCircle
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import BadgeCelebration from "@/components/badge-celebration";
import { useAchievements } from "@/hooks/use-achievements";
import type { Quiz, PracticeResult } from "@shared/schema";

interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  subject: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export default function Practice() {
  const [, setLocation] = useLocation();
  const [selectedSubject, setSelectedSubject] = useState("algebra");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>(["mixed"]);
  
  // Achievement system
  const { newAchievements, dismissNewAchievements, updateProgress } = useAchievements();
  
  // Practice generator state
  const [showPracticeGenerator, setShowPracticeGenerator] = useState(false);
  const [practiceMode, setPracticeMode] = useState("adaptive");
  const [questionCount, setQuestionCount] = useState("10");
  const [timeLimit, setTimeLimit] = useState("unlimited");
  
  // Practice session state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<Set<string>>(new Set());
  
  // Timer state
  const [timeSpent, setTimeSpent] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState<Date | null>(null);
  
  // AI Chatbot state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'ai',
      content: 'Hi! I\'m your AI tutor. I can help you with hints, explanations, and similar examples. What would you like to know?',
      timestamp: new Date()
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [hintsRevealed, setHintsRevealed] = useState<string[]>([]);
  
  // Chatbot layout state
  const [chatbotSize, setChatbotSize] = useState<'normal' | 'minimized' | 'maximized'>('normal');
  
  // Report question state
  const [reportDialogOpen, setReportDialogOpen] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const [reportDescription, setReportDescription] = useState("");

  // Mock practice questions
  const mockQuestions: Question[] = [
    {
      id: "q1",
      question: "Solve for x: 3x + 7 = 16",
      options: ["x = 3", "x = 5", "x = 7", "x = 9"],
      correctAnswer: 0,
      explanation: "To solve 3x + 7 = 16, subtract 7 from both sides: 3x = 9, then divide by 3: x = 3.",
      subject: "Algebra",
      category: "Linear Equations",
      difficulty: "easy"
    },
    {
      id: "q2",
      question: "What is the area of a triangle with base 8 and height 6?",
      options: ["24", "48", "14", "32"],
      correctAnswer: 0,
      explanation: "The area of a triangle is (1/2) × base × height = (1/2) × 8 × 6 = 24.",
      subject: "Geometry",
      category: "Area and Perimeter",
      difficulty: "easy"
    },
    {
      id: "q3",
      question: "If f(x) = 2x² - 5x + 3, what is f(2)?",
      options: ["1", "3", "5", "7"],
      correctAnswer: 0,
      explanation: "Substitute x = 2: f(2) = 2(2)² - 5(2) + 3 = 2(4) - 10 + 3 = 8 - 10 + 3 = 1.",
      subject: "Algebra",
      category: "Functions",
      difficulty: "medium"
    }
  ];

  const currentQuestion = mockQuestions[currentQuestionIndex];

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimeSpent(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  // Start session
  const startSession = () => {
    setSessionStarted(true);
    setIsTimerRunning(true);
    setQuestionStartTime(new Date());
  };

  const generateCustomPractice = () => {
    // Logic to generate custom practice session based on selected options
    const difficultyText = selectedDifficulties.length === 1 
      ? selectedDifficulties[0] 
      : selectedDifficulties.length === difficulties.length 
        ? "all difficulty levels"
        : `${selectedDifficulties.length} difficulty levels`;
    
    toast({
      title: "Practice Session Generated!",
      description: `Starting ${questionCount} questions with ${difficultyText} in ${selectedSubject}`,
    });
    startSession();
  };

  const generateAdaptivePractice = () => {
    // Logic to generate adaptive practice session
    toast({
      title: "Adaptive Practice Started!",
      description: "Questions will adapt based on your performance",
    });
    startSession();
  };

  const generateFullTest = () => {
    // Logic to generate comprehensive test based on user's past materials and progress
    toast({
      title: "Full Test Generated!",
      description: "Your personalized test is ready with 35 questions covering all your studied topics",
    });
    startSession();
  };

  // Practice subjects, categories, and difficulties
  const subjects = [
    { id: "algebra", name: "Algebra", color: "blue", icon: Calculator },
    { id: "geometry", name: "Geometry", color: "green", icon: Triangle },
    { id: "sat-prep", name: "SAT Prep", color: "purple", icon: Target }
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
    "sat-prep": [
      { id: "all", name: "All Topics" },
      { id: "heart_of_algebra", name: "Heart of Algebra" },
      { id: "problem_solving", name: "Problem Solving & Data Analysis" },
      { id: "passport_to_advanced", name: "Passport to Advanced Math" },
      { id: "additional_topics", name: "Additional Topics in Math" }
    ]
  };

  const difficulties = [
    { id: "mixed", name: "Mixed Levels" },
    { id: "easy", name: "Easy" },
    { id: "medium", name: "Medium" },
    { id: "hard", name: "Hard" }
  ];

  // Answer selection
  const selectAnswer = (answerIndex: number) => {
    if (!showAnswer) {
      setSelectedAnswer(answerIndex);
    }
  };

  // Submit answer
  const submitAnswer = () => {
    if (selectedAnswer !== null) {
      setShowAnswer(true);
      setIsTimerRunning(false);
      
      // Check for achievements when answering questions
      const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
      if (isCorrect) {
        // Simulate achievement progress update
        const newStats = {
          questionsAnswered: 48, // Increment
          correctAnswers: 39, // Increment if correct
          currentStreak: isCorrect ? 4 : 0,
          longestStreak: 8,
          testsCompleted: 2,
          perfectScores: 0,
          daysActive: 5,
          algebraProgress: 87,
          geometryProgress: 72,
          satProgress: 45
        };
        updateProgress(newStats);
      }
      
      // Add AI feedback to chat
      const feedbackMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'ai',
        content: isCorrect 
          ? `Great job! You got it right. ${currentQuestion.explanation}`
          : `Not quite right. The correct answer is ${String.fromCharCode(65 + currentQuestion.correctAnswer)}. ${currentQuestion.explanation}`,
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, feedbackMessage]);
    }
  };

  // Next question
  const nextQuestion = () => {
    if (currentQuestionIndex < mockQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowAnswer(false);
      setQuestionStartTime(new Date());
      setIsTimerRunning(true);
    }
  };

  // Previous question
  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setSelectedAnswer(null);
      setShowAnswer(false);
      setQuestionStartTime(new Date());
      setIsTimerRunning(true);
    }
  };

  // AI Chat functions
  const sendChatMessage = () => {
    if (chatInput.trim()) {
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'user',
        content: chatInput.trim(),
        timestamp: new Date()
      };
      
      setChatMessages(prev => [...prev, userMessage]);
      
      // Mock AI response after a delay
      setTimeout(() => {
        const aiResponse: ChatMessage = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: `I understand you're asking about "${chatInput.trim()}". Let me help you with that concept step by step.`,
          timestamp: new Date()
        };
        setChatMessages(prev => [...prev, aiResponse]);
      }, 1000);
      
      setChatInput("");
    }
  };

  // AI Helper functions
  const askForHint = () => {
    const hintMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'ai',
      content: "Here's a hint: Start by identifying what operation will isolate the variable. In this case, you need to get rid of the constant term first.",
      timestamp: new Date()
    };
    setChatMessages(prev => [...prev, hintMessage]);
  };

  const explainQuestion = () => {
    const explanationMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'ai',
      content: `This is a ${currentQuestion.difficulty} level ${currentQuestion.category} question. The key concept here is understanding how to manipulate equations to solve for the unknown variable.`,
      timestamp: new Date()
    };
    setChatMessages(prev => [...prev, explanationMessage]);
  };

  const showSimilarExample = () => {
    const exampleMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'ai',
      content: "Here's a similar example: Solve 2x + 5 = 11. First subtract 5: 2x = 6, then divide by 2: x = 3. Try applying the same steps!",
      timestamp: new Date()
    };
    setChatMessages(prev => [...prev, exampleMessage]);
  };

  // Report question
  const submitReport = () => {
    if (reportReason && reportDescription) {
      toast({
        title: "Question Reported",
        description: "Thank you for your feedback. We'll review this question.",
      });
      setReportDialogOpen(false);
      setReportReason("");
      setReportDescription("");
    }
  };

  // Bookmark question
  const toggleBookmark = () => {
    const questionId = currentQuestion.id;
    setBookmarkedQuestions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  // Format time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Get chatbot container class based on size
  const getChatbotContainerClass = () => {
    switch (chatbotSize) {
      case 'minimized':
        return 'w-12 h-12 fixed bottom-4 right-4 z-50';
      case 'maximized':
        return 'fixed inset-4 z-50';
      default:
        return 'w-full h-full';
    }
  };

  // Get main content class based on chatbot size
  const getMainContentClass = () => {
    switch (chatbotSize) {
      case 'minimized':
        return 'w-full';
      case 'maximized':
        return 'w-full';
      default:
        return 'w-2/3';
    }
  };

  if (!sessionStarted) {
    return (
      <div className="min-h-screen bg-edu-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-edu-gray-800 mb-4">Practice Questions</h1>
            <p className="text-xl text-edu-gray-600">Test your knowledge with AI-powered practice questions</p>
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
                <subject.icon className="w-4 h-4 mr-2" />
                {subject.name}
              </Button>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Practice Generator */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Brain className="w-5 h-5" />
                    <span>Generate Practice Session</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Generate Full Test Option */}
                  <div className="p-4 border border-blue-200 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-edu-gray-800 mb-1">Generate Full Test</h3>
                        <p className="text-sm text-edu-gray-600">Create a comprehensive test based on your learning history and progress</p>
                      </div>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                        Personalized
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-4 gap-3 mb-4">
                      <div className="text-center p-2 bg-white rounded-lg">
                        <div className="text-lg font-bold text-blue-600">87%</div>
                        <div className="text-xs text-gray-600">Algebra</div>
                      </div>
                      <div className="text-center p-2 bg-white rounded-lg">
                        <div className="text-lg font-bold text-green-600">72%</div>
                        <div className="text-xs text-gray-600">Geometry</div>
                      </div>
                      <div className="text-center p-2 bg-white rounded-lg">
                        <div className="text-lg font-bold text-purple-600">45%</div>
                        <div className="text-xs text-gray-600">SAT Prep</div>
                      </div>
                      <div className="text-center p-2 bg-white rounded-lg">
                        <div className="text-lg font-bold text-orange-600">35</div>
                        <div className="text-xs text-gray-600">Questions</div>
                      </div>
                    </div>
                    
                    <Button onClick={() => generateFullTest()} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      <FileText className="w-4 h-4 mr-2" />
                      Generate My Personal Test
                    </Button>
                  </div>

                  <Separator />

                  {/* Custom Practice Generator */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-edu-gray-800">Custom Practice Generator</h3>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowPracticeGenerator(!showPracticeGenerator)}
                      >
                        <Settings className="w-4 h-4 mr-2" />
                        {showPracticeGenerator ? 'Hide Options' : 'Show Options'}
                      </Button>
                    </div>

                    {showPracticeGenerator && (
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
                            <label className="text-sm font-medium text-edu-gray-600 mb-2 block">Difficulty Levels</label>
                            <div className="space-y-2 p-3 border rounded-lg bg-white">
                              {difficulties.map((difficulty) => (
                                <div key={difficulty.id} className="flex items-center space-x-2">
                                  <Checkbox
                                    id={`difficulty-${difficulty.id}`}
                                    checked={selectedDifficulties.includes(difficulty.id)}
                                    onCheckedChange={(checked) => {
                                      if (checked) {
                                        setSelectedDifficulties(prev => [...prev, difficulty.id]);
                                      } else {
                                        setSelectedDifficulties(prev => prev.filter(d => d !== difficulty.id));
                                      }
                                    }}
                                  />
                                  <label 
                                    htmlFor={`difficulty-${difficulty.id}`}
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                                  >
                                    {difficulty.name}
                                  </label>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <label className="text-sm font-medium text-edu-gray-600 mb-2 block">Number of Questions</label>
                            <Select value={questionCount} onValueChange={setQuestionCount}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="5">5 questions</SelectItem>
                                <SelectItem value="10">10 questions</SelectItem>
                                <SelectItem value="15">15 questions</SelectItem>
                                <SelectItem value="20">20 questions</SelectItem>
                                <SelectItem value="25">25 questions</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div>
                            <label className="text-sm font-medium text-edu-gray-600 mb-2 block">Time Limit</label>
                            <Select value={timeLimit} onValueChange={setTimeLimit}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="unlimited">Unlimited</SelectItem>
                                <SelectItem value="15">15 minutes</SelectItem>
                                <SelectItem value="30">30 minutes</SelectItem>
                                <SelectItem value="45">45 minutes</SelectItem>
                                <SelectItem value="60">60 minutes</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <Button onClick={generateCustomPractice} className="w-full bg-edu-blue hover:bg-blue-700">
                          <Target className="w-4 h-4 mr-2" />
                          Generate Custom Practice
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Start Practice */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Start Practice</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-edu-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-edu-light-blue rounded-lg flex items-center justify-center">
                          <Calculator className="w-6 h-6 text-edu-blue" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-edu-gray-800">Basic Algebra Review</h3>
                          <div className="flex items-center space-x-4 text-sm text-edu-gray-600">
                            <div className="flex items-center space-x-1">
                              <ListChecks className="w-4 h-4" />
                              <span>10 questions</span>
                            </div>
                            <Badge variant="secondary">Easy</Badge>
                          </div>
                        </div>
                      </div>
                      <Button onClick={startSession} variant="outline">
                        <Play className="w-4 h-4 mr-2" />
                        Start
                      </Button>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-edu-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-edu-light-green rounded-lg flex items-center justify-center">
                          <Triangle className="w-6 h-6 text-edu-green" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-edu-gray-800">Geometry Fundamentals</h3>
                          <div className="flex items-center space-x-4 text-sm text-edu-gray-600">
                            <div className="flex items-center space-x-1">
                              <ListChecks className="w-4 h-4" />
                              <span>8 questions</span>
                            </div>
                            <Badge variant="secondary">Medium</Badge>
                          </div>
                        </div>
                      </div>
                      <Button onClick={startSession} variant="outline">
                        <Play className="w-4 h-4 mr-2" />
                        Start
                      </Button>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-edu-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Target className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-edu-gray-800">SAT Math Practice</h3>
                          <div className="flex items-center space-x-4 text-sm text-edu-gray-600">
                            <div className="flex items-center space-x-1">
                              <ListChecks className="w-4 h-4" />
                              <span>15 questions</span>
                            </div>
                            <Badge variant="secondary">Mixed</Badge>
                          </div>
                        </div>
                      </div>
                      <Button onClick={startSession} variant="outline">
                        <Play className="w-4 h-4 mr-2" />
                        Start
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Practice Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5" />
                    <span>Practice Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center p-3 bg-edu-light-blue rounded-lg">
                      <div className="text-2xl font-bold text-edu-blue mb-1">87%</div>
                      <div className="text-sm text-edu-gray-600">Overall Accuracy</div>
                    </div>
                    <div className="text-center p-3 bg-edu-light-green rounded-lg">
                      <div className="text-2xl font-bold text-edu-green mb-1">142</div>
                      <div className="text-sm text-edu-gray-600">Questions Completed</div>
                    </div>
                    <div className="text-center p-3 bg-purple-100 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600 mb-1">12</div>
                      <div className="text-sm text-edu-gray-600">Topics Mastered</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* AI Tutor Features */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Brain className="w-5 h-5" />
                    <span>AI Tutor Features</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <Lightbulb className="w-5 h-5 text-yellow-500" />
                      <div>
                        <div className="font-medium text-sm">Smart Hints</div>
                        <div className="text-xs text-gray-600">Get progressive hints when stuck</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <HelpCircle className="w-5 h-5 text-blue-500" />
                      <div>
                        <div className="font-medium text-sm">Explanations</div>
                        <div className="text-xs text-gray-600">Detailed step-by-step solutions</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <BookOpenCheck className="w-5 h-5 text-green-500" />
                      <div>
                        <div className="font-medium text-sm">Similar Examples</div>
                        <div className="text-xs text-gray-600">Practice with related problems</div>
                      </div>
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

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">Practice Questions</h1>
            <div className="flex items-center space-x-4">
              <Badge variant="outline">
                Question {currentQuestionIndex + 1} of {mockQuestions.length}
              </Badge>
              <Badge variant="outline">
                <Clock className="w-4 h-4 mr-1" />
                {formatTime(timeSpent)}
              </Badge>
            </div>
          </div>
          <Progress value={((currentQuestionIndex + 1) / mockQuestions.length) * 100} className="mt-4 [&>div]:bg-blue-600" />
        </div>

        <div className="flex gap-6 relative">
          {/* Main Question Area */}
          <div className={`${getMainContentClass()} transition-all duration-300`}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Badge className={
                      currentQuestion.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                      currentQuestion.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }>
                      {currentQuestion.difficulty}
                    </Badge>
                    <Badge variant="outline">{currentQuestion.subject}</Badge>
                    <Badge variant="outline">{currentQuestion.category}</Badge>
                  </div>
                  <div className="flex items-center space-x-2">
                    {/* Bookmark Button */}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={toggleBookmark}
                      className={bookmarkedQuestions.has(currentQuestion.id) ? 'text-yellow-600' : ''}
                    >
                      {bookmarkedQuestions.has(currentQuestion.id) ? 
                        <BookmarkCheck className="w-4 h-4" /> : 
                        <Bookmark className="w-4 h-4" />
                      }
                    </Button>
                    
                    {/* Report Question Button */}
                    <Dialog open={reportDialogOpen} onOpenChange={setReportDialogOpen}>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <Flag className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle className="flex items-center">
                            <AlertTriangle className="w-5 h-5 mr-2 text-orange-500" />
                            Report Question
                          </DialogTitle>
                          <DialogDescription>
                            Help us improve by reporting issues with this question.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium mb-2">Reason for reporting</label>
                            <Select value={reportReason} onValueChange={setReportReason}>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a reason" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="incorrect-answer">Incorrect Answer</SelectItem>
                                <SelectItem value="unclear-question">Unclear Question</SelectItem>
                                <SelectItem value="typo">Typo/Grammar Error</SelectItem>
                                <SelectItem value="inappropriate">Inappropriate Content</SelectItem>
                                <SelectItem value="duplicate">Duplicate Question</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">Description</label>
                            <Textarea
                              value={reportDescription}
                              onChange={(e) => setReportDescription(e.target.value)}
                              placeholder="Please provide more details about the issue..."
                              rows={3}
                            />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button variant="outline" onClick={() => setReportDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button onClick={submitReport} disabled={!reportReason || !reportDescription}>
                            Submit Report
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-6">
                  {/* Question */}
                  <div>
                    <h3 className="text-xl font-semibold mb-4">{currentQuestion.question}</h3>
                  </div>

                  {/* Answer Options */}
                  <div className="space-y-3">
                    {currentQuestion.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => selectAnswer(index)}
                        disabled={showAnswer}
                        className={`w-full p-4 text-left border-2 rounded-lg transition-all ${
                          selectedAnswer === index
                            ? showAnswer
                              ? index === currentQuestion.correctAnswer
                                ? 'border-green-500 bg-green-50'
                                : 'border-red-500 bg-red-50'
                              : 'border-blue-500 bg-blue-50'
                            : 'border-gray-300 hover:border-gray-400'
                        } ${
                          showAnswer && index === currentQuestion.correctAnswer
                            ? 'border-green-500 bg-green-50'
                            : ''
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-medium ${
                            selectedAnswer === index
                              ? showAnswer
                                ? index === currentQuestion.correctAnswer
                                  ? 'border-green-500 bg-green-500 text-white'
                                  : 'border-red-500 bg-red-500 text-white'
                                : 'border-blue-500 bg-blue-500 text-white'
                              : 'border-gray-400'
                          } ${
                            showAnswer && index === currentQuestion.correctAnswer
                              ? 'border-green-500 bg-green-500 text-white'
                              : ''
                          }`}>
                            {String.fromCharCode(65 + index)}
                          </div>
                          <span>{option}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-3">
                      <Button variant="outline" onClick={askForHint} disabled={showAnswer}>
                        <Lightbulb className="w-4 h-4 mr-2" />
                        Ask for Hint
                      </Button>
                      <Button variant="outline" onClick={explainQuestion} disabled={showAnswer}>
                        <HelpCircle className="w-4 h-4 mr-2" />
                        Explain Question
                      </Button>
                      <Button variant="outline" onClick={showSimilarExample} disabled={showAnswer}>
                        <BookOpenCheck className="w-4 h-4 mr-2" />
                        Similar Example
                      </Button>
                    </div>
                    
                    {!showAnswer && (
                      <Button
                        onClick={submitAnswer}
                        disabled={selectedAnswer === null}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        Submit Answer
                      </Button>
                    )}
                  </div>

                  {/* Answer Explanation */}
                  {showAnswer && (
                    <div className={`p-4 rounded-lg border ${
                      selectedAnswer === currentQuestion.correctAnswer
                        ? 'bg-green-50 border-green-200'
                        : 'bg-red-50 border-red-200'
                    }`}>
                      <div className="flex items-center mb-2">
                        <span className="font-semibold">
                          {selectedAnswer === currentQuestion.correctAnswer ? '✅ Correct!' : '❌ Incorrect'}
                        </span>
                      </div>
                      <p className="text-gray-700">{currentQuestion.explanation}</p>
                    </div>
                  )}

                  {/* Navigation */}
                  {showAnswer && (
                    <div className="flex justify-between">
                      <Button
                        variant="outline"
                        onClick={previousQuestion}
                        disabled={currentQuestionIndex === 0}
                      >
                        <ChevronLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button
                        onClick={nextQuestion}
                        disabled={currentQuestionIndex === mockQuestions.length - 1}
                      >
                        Next
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Chatbot */}
          <div className={getChatbotContainerClass()}>
            {chatbotSize === 'minimized' ? (
              // Minimized chatbot - just a floating button
              <Button
                onClick={() => setChatbotSize('normal')}
                className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700"
              >
                <MessageCircle className="w-6 h-6" />
              </Button>
            ) : (
              // Normal or maximized chatbot
              <Card className={`${chatbotSize === 'normal' ? 'w-full h-full' : 'w-full h-full'} flex flex-col`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center">
                      <MessageCircle className="w-5 h-5 mr-2" />
                      AI Tutor
                    </CardTitle>
                    <div className="flex items-center space-x-1">
                      {chatbotSize === 'normal' && (
                        <>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setChatbotSize('minimized')}
                          >
                            <Minimize2 className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setChatbotSize('maximized')}
                          >
                            <Maximize2 className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                      {chatbotSize === 'maximized' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setChatbotSize('normal')}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="flex-1 flex flex-col min-h-0">
                  {/* Chat Messages */}
                  <ScrollArea className="flex-1 pr-4">
                    <div className="space-y-4">
                      {chatMessages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[80%] p-3 rounded-lg ${
                              message.type === 'user'
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-900'
                            }`}
                          >
                            <p className="text-sm">{message.content}</p>
                            <p className="text-xs mt-1 opacity-70">
                              {message.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>

                  {/* Chat Input */}
                  <div className="mt-4 flex space-x-2">
                    <Input
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ask me anything..."
                      onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                      className="flex-1"
                    />
                    <Button onClick={sendChatMessage} size="sm">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
      
      {/* Achievement Celebrations */}
      {newAchievements.map((achievement, index) => (
        <BadgeCelebration
          key={achievement.id}
          achievement={achievement}
          isVisible={true}
          onClose={() => dismissNewAchievements()}
        />
      ))}
    </div>
  );
}