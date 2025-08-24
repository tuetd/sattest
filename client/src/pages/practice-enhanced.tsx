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
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export default function Practice() {
  const [, setLocation] = useLocation();
  const [selectedSubject, setSelectedSubject] = useState("algebra");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>(["mixed"]);
  
  // Practice generator state
  const [showPracticeGenerator, setShowPracticeGenerator] = useState(false);
  const [practiceMode, setPracticeMode] = useState("adaptive");
  const [questionCount, setQuestionCount] = useState(10);
  const [timeLimit, setTimeLimit] = useState("unlimited");
  
  // Practice session state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<Set<string>>(new Set());
  const [userAnswers, setUserAnswers] = useState<Map<number, number>>(new Map());
  const [submittedQuestions, setSubmittedQuestions] = useState<Set<number>>(new Set());
  const [showSimilarQuestion, setShowSimilarQuestion] = useState(false);
  const [similarQuestions, setSimilarQuestions] = useState<Question[]>([]);
  const [similarAnswers, setSimilarAnswers] = useState<Map<string, number>>(new Map());
  const [similarSubmitted, setSimilarSubmitted] = useState<Set<string>>(new Set());
  const [similarQuestionsSource, setSimilarQuestionsSource] = useState<number | null>(null); // Track which question generated similar questions
  
  // Timer state - includes countdown timer for suggested time per question (2 minutes = 120 seconds)
  const SUGGESTED_TIME_PER_QUESTION = 120;
  const [timeSpent, setTimeSpent] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState<Date | null>(null);
  const [questionCountdown, setQuestionCountdown] = useState<number>(SUGGESTED_TIME_PER_QUESTION);
  const [similarCountdowns, setSimilarCountdowns] = useState<Map<string, number>>(new Map());
  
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
      difficulty: "Easy"
    },
    {
      id: "q2",
      question: "What is the area of a triangle with base 8 and height 6?",
      options: ["24", "48", "14", "32"],
      correctAnswer: 0,
      explanation: "The area of a triangle is (1/2) × base × height = (1/2) × 8 × 6 = 24.",
      subject: "Geometry",
      category: "Area and Perimeter",
      difficulty: "Easy"
    },
    {
      id: "q3",
      question: "If f(x) = 2x² - 5x + 3, what is f(2)?",
      options: ["1", "3", "5", "7"],
      correctAnswer: 0,
      explanation: "Substitute x = 2: f(2) = 2(2)² - 5(2) + 3 = 2(4) - 10 + 3 = 8 - 10 + 3 = 1.",
      subject: "Algebra",
      category: "Functions",
      difficulty: "Medium"
    }
  ];

  const currentQuestion = mockQuestions[currentQuestionIndex];

  // Timer effect with countdown
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && questionStartTime) {
      interval = setInterval(() => {
        const now = new Date();
        const elapsed = Math.floor((now.getTime() - questionStartTime.getTime()) / 1000);
        setTimeSpent(elapsed);
        
        // Update countdown timer
        const remaining = Math.max(0, SUGGESTED_TIME_PER_QUESTION - elapsed);
        setQuestionCountdown(remaining);

        // Update similar question countdown timers
        setSimilarCountdowns(prev => {
          const updated = new Map(prev);
          similarQuestions.forEach(question => {
            if (updated.has(question.id)) {
              const currentCountdown = updated.get(question.id)!;
              updated.set(question.id, Math.max(0, currentCountdown - 1));
            }
          });
          return updated;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, questionStartTime, SUGGESTED_TIME_PER_QUESTION, similarQuestions]);

  // Start session
  const startSession = () => {
    setSessionStarted(true);
    setIsTimerRunning(true);
    setQuestionStartTime(new Date());
    setQuestionCountdown(SUGGESTED_TIME_PER_QUESTION);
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

  // Quick Start Practice options that change based on selected subject
  const quickStartOptions = {
    algebra: [
      { title: "Linear Equations", description: "Solve basic linear equations", questionCount: 8, difficulty: "Easy" },
      { title: "Polynomial Operations", description: "Add, subtract, and multiply polynomials", questionCount: 10, difficulty: "Medium" },
      { title: "Quadratic Functions", description: "Graph and solve quadratic equations", questionCount: 12, difficulty: "Medium" },
      { title: "Systems of Equations", description: "Solve systems using various methods", questionCount: 10, difficulty: "Hard" }
    ],
    geometry: [
      { title: "Triangle Properties", description: "Angles and side relationships", questionCount: 8, difficulty: "Easy" },
      { title: "Circle Theorems", description: "Arc length, area, and chord properties", questionCount: 10, difficulty: "Medium" },
      { title: "Coordinate Geometry", description: "Distance, midpoint, and slope formulas", questionCount: 12, difficulty: "Medium" },
      { title: "3D Shapes & Volume", description: "Surface area and volume calculations", questionCount: 10, difficulty: "Hard" }
    ],
    "sat-prep": [
      { title: "Heart of Algebra", description: "Linear equations and systems", questionCount: 15, difficulty: "Medium" },
      { title: "Problem Solving", description: "Data analysis and advanced math", questionCount: 18, difficulty: "Medium" },
      { title: "Passport to Advanced Math", description: "Complex equations and functions", questionCount: 16, difficulty: "Hard" },
      { title: "Additional Topics", description: "Geometry, trigonometry, and complex numbers", questionCount: 12, difficulty: "Hard" }
    ]
  };

  // Answer selection
  const selectAnswer = (answerIndex: number) => {
    if (!submittedQuestions.has(currentQuestionIndex)) {
      setSelectedAnswer(answerIndex);
      // Save the answer for this question
      setUserAnswers(prev => new Map(prev.set(currentQuestionIndex, answerIndex)));
    }
  };

  // Submit answer
  const submitAnswer = () => {
    if (selectedAnswer !== null) {
      setShowAnswer(true);
      setSubmittedQuestions(prev => new Set(prev.add(currentQuestionIndex)));
      
      // Add AI feedback to chat
      const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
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
      const nextIndex = currentQuestionIndex + 1;
      
      // Clear similar questions unless moving to the question that generated them
      if (similarQuestionsSource !== nextIndex) {
        setSimilarQuestions([]);
        setShowSimilarQuestion(false);
        setSimilarAnswers(new Map());
        setSimilarSubmitted(new Set());
        setSimilarCountdowns(new Map());
        setSimilarQuestionsSource(null);
      }
      
      setCurrentQuestionIndex(nextIndex);
      
      // Load saved answer for next question
      const savedAnswer = userAnswers.get(nextIndex);
      setSelectedAnswer(savedAnswer ?? null);
      
      // Check if question was already submitted
      const wasSubmitted = submittedQuestions.has(nextIndex);
      setShowAnswer(wasSubmitted);
      
      if (!wasSubmitted) {
        setQuestionStartTime(new Date());
        setIsTimerRunning(true);
        setQuestionCountdown(SUGGESTED_TIME_PER_QUESTION);
      }
    }
  };

  // Previous question
  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      const prevIndex = currentQuestionIndex - 1;
      
      // Clear similar questions unless moving to the question that generated them
      if (similarQuestionsSource !== prevIndex) {
        setSimilarQuestions([]);
        setShowSimilarQuestion(false);
        setSimilarAnswers(new Map());
        setSimilarSubmitted(new Set());
        setSimilarCountdowns(new Map());
        setSimilarQuestionsSource(null);
      }
      
      setCurrentQuestionIndex(prevIndex);
      
      // Load saved answer for previous question
      const savedAnswer = userAnswers.get(prevIndex);
      setSelectedAnswer(savedAnswer ?? null);
      
      // Check if question was already submitted
      const wasSubmitted = submittedQuestions.has(prevIndex);
      setShowAnswer(wasSubmitted);
      
      if (!wasSubmitted) {
        setQuestionStartTime(new Date());
        setIsTimerRunning(true);
        setQuestionCountdown(SUGGESTED_TIME_PER_QUESTION);
      }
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

  const generateSimilarQuestion = (questionNumber: number): Question => {
    const currentQ = currentQuestion;
    
    if (currentQ.category === "Linear Equations") {
      const equations = [
        {
          question: "Solve for x: 2x + 5 = 11",
          options: ["x = 2", "x = 3", "x = 4", "x = 6"],
          correctAnswer: 1,
          explanation: "To solve 2x + 5 = 11, first subtract 5 from both sides: 2x = 6, then divide by 2: x = 3."
        },
        {
          question: "Solve for y: 4y - 3 = 13",
          options: ["y = 3", "y = 4", "y = 5", "y = 6"],
          correctAnswer: 1,
          explanation: "To solve 4y - 3 = 13, first add 3 to both sides: 4y = 16, then divide by 4: y = 4."
        },
        {
          question: "Solve for z: 5z + 2 = 17",
          options: ["z = 2", "z = 3", "z = 4", "z = 5"],
          correctAnswer: 1,
          explanation: "To solve 5z + 2 = 17, first subtract 2 from both sides: 5z = 15, then divide by 5: z = 3."
        },
        {
          question: "Solve for a: 3a - 7 = 14",
          options: ["a = 6", "a = 7", "a = 8", "a = 9"],
          correctAnswer: 1,
          explanation: "To solve 3a - 7 = 14, first add 7 to both sides: 3a = 21, then divide by 3: a = 7."
        },
        {
          question: "Solve for x: 6x + 1 = 25",
          options: ["x = 3", "x = 4", "x = 5", "x = 6"],
          correctAnswer: 1,
          explanation: "To solve 6x + 1 = 25, first subtract 1 from both sides: 6x = 24, then divide by 6: x = 4."
        }
      ];
      const selectedEquation = equations[questionNumber % equations.length];
      return {
        id: `similar_example_${questionNumber}`,
        ...selectedEquation,
        subject: currentQ.subject,
        category: currentQ.category,
        difficulty: currentQ.difficulty
      };
    } else if (currentQ.category === "Quadratic Equations") {
      const equations = [
        {
          question: "Solve: x² - 5x + 6 = 0",
          options: ["x = 1, 6", "x = 2, 3", "x = -2, -3", "x = 3, 4"],
          correctAnswer: 1,
          explanation: "Factor the quadratic: (x - 2)(x - 3) = 0. So x = 2 or x = 3."
        },
        {
          question: "Solve: x² - 7x + 12 = 0",
          options: ["x = 2, 6", "x = 3, 4", "x = 1, 12", "x = 2, 5"],
          correctAnswer: 1,
          explanation: "Factor the quadratic: (x - 3)(x - 4) = 0. So x = 3 or x = 4."
        },
        {
          question: "Solve: x² + 5x + 6 = 0",
          options: ["x = -2, -3", "x = 2, 3", "x = -1, -6", "x = 1, 6"],
          correctAnswer: 0,
          explanation: "Factor the quadratic: (x + 2)(x + 3) = 0. So x = -2 or x = -3."
        }
      ];
      const selectedEquation = equations[questionNumber % equations.length];
      return {
        id: `similar_example_${questionNumber}`,
        ...selectedEquation,
        subject: currentQ.subject,
        category: currentQ.category,
        difficulty: currentQ.difficulty
      };
    } else {
      // Default similar examples
      const equations = [
        {
          question: "Find the value of y when 3y - 4 = 8",
          options: ["y = 2", "y = 3", "y = 4", "y = 5"],
          correctAnswer: 2,
          explanation: "To solve 3y - 4 = 8, first add 4 to both sides: 3y = 12, then divide by 3: y = 4."
        },
        {
          question: "Solve for w: 2w + 6 = 16",
          options: ["w = 4", "w = 5", "w = 6", "w = 7"],
          correctAnswer: 1,
          explanation: "To solve 2w + 6 = 16, first subtract 6 from both sides: 2w = 10, then divide by 2: w = 5."
        },
        {
          question: "Find x when 4x - 1 = 15",
          options: ["x = 3", "x = 4", "x = 5", "x = 6"],
          correctAnswer: 1,
          explanation: "To solve 4x - 1 = 15, first add 1 to both sides: 4x = 16, then divide by 4: x = 4."
        }
      ];
      const selectedEquation = equations[questionNumber % equations.length];
      return {
        id: `similar_example_${questionNumber}`,
        ...selectedEquation,
        subject: currentQ.subject,
        category: currentQ.category,
        difficulty: currentQ.difficulty
      };
    }
  };

  const showSimilarExample = () => {
    const newQuestion = generateSimilarQuestion(similarQuestions.length);
    setSimilarQuestions(prev => [...prev, newQuestion]);
    setShowSimilarQuestion(true);
    setSimilarQuestionsSource(currentQuestionIndex); // Track which question generated similar questions
    // Initialize countdown timer for new similar question
    setSimilarCountdowns(prev => new Map(prev.set(newQuestion.id, SUGGESTED_TIME_PER_QUESTION)));
  };

  const addAnotherExample = () => {
    const newQuestion = generateSimilarQuestion(similarQuestions.length);
    setSimilarQuestions(prev => [...prev, newQuestion]);
    // Initialize countdown timer for new similar question
    setSimilarCountdowns(prev => new Map(prev.set(newQuestion.id, SUGGESTED_TIME_PER_QUESTION)));
  };

  const selectSimilarAnswer = (questionId: string, answerIndex: number) => {
    if (!similarSubmitted.has(questionId)) {
      setSimilarAnswers(prev => new Map(prev.set(questionId, answerIndex)));
    }
  };

  const submitSimilarAnswer = (questionId: string) => {
    if (similarAnswers.has(questionId)) {
      setSimilarSubmitted(prev => new Set(prev.add(questionId)));
    }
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
    if (chatbotSize === 'minimized') {
      return 'w-12 h-12 fixed bottom-4 right-4 z-50';
    } else {
      return 'w-[25.5rem] h-[calc(100vh-16rem)] fixed top-44 right-4 z-40';
    }
  };

  // Get main content class based on chatbot size
  const getMainContentClass = () => {
    if (chatbotSize === 'minimized') {
      return 'w-full';
    } else {
      return 'w-full pr-[26rem]'; // Add right padding for fixed chatbot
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
                  {/* Comprehensive Practice Option */}
                  <div className="p-4 border border-edu-blue/40 bg-edu-light-blue rounded-lg">
                    <div className="mb-3">
                      <h3 className="font-semibold text-edu-gray-800 mb-1">Comprehensive Practice</h3>
                      <p className="text-sm text-edu-gray-600">Based on all your past material and progress</p>
                    </div>
                    <Button onClick={generateFullTest} className="w-full bg-edu-blue hover:bg-blue-700">
                      <Zap className="w-4 h-4 mr-2" />
                      Generate Full Practice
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
                              value={
                                selectedDifficulties.length === 0 ? "" :
                                selectedDifficulties.includes("easy") && selectedDifficulties.includes("medium") && selectedDifficulties.includes("hard") ? "mixed" :
                                selectedDifficulties.length === 1 ? selectedDifficulties[0] :
                                "multiple"
                              }
                              onValueChange={() => {}}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select Difficulty">
                                  {selectedDifficulties.length === 0 ? "Select Difficulty" :
                                  selectedDifficulties.includes("easy") && selectedDifficulties.includes("medium") && selectedDifficulties.includes("hard") ? "Mixed Levels" :
                                  selectedDifficulties.length === 1 ? difficulties.find(d => d.id === selectedDifficulties[0])?.name :
                                  `${selectedDifficulties.length} selected`}
                                </SelectValue>
                              </SelectTrigger>
                              <SelectContent>
                                {difficulties.map((difficulty) => (
                                  <div key={difficulty.id} className="flex items-center space-x-2 px-2 py-1.5 hover:bg-gray-50">
                                    <Checkbox 
                                      id={`difficulty-${difficulty.id}`}
                                      checked={
                                        difficulty.id === "mixed" 
                                          ? selectedDifficulties.includes("easy") && selectedDifficulties.includes("medium") && selectedDifficulties.includes("hard")
                                          : selectedDifficulties.includes(difficulty.id)
                                      }
                                      onCheckedChange={(e) => {
                                        e?.preventDefault?.();
                                        if (difficulty.id === "mixed") {
                                          // Toggle all difficulties when "Mixed Levels" is clicked
                                          const allIndividual = ["easy", "medium", "hard"];
                                          const hasAll = allIndividual.every(d => selectedDifficulties.includes(d));
                                          if (hasAll) {
                                            setSelectedDifficulties([]);
                                          } else {
                                            setSelectedDifficulties(allIndividual);
                                          }
                                        } else {
                                          // Toggle individual difficulty
                                          setSelectedDifficulties(prev => 
                                            prev.includes(difficulty.id)
                                              ? prev.filter(d => d !== difficulty.id)
                                              : [...prev.filter(d => d !== "mixed"), difficulty.id]
                                          );
                                        }
                                      }}
                                      data-testid={`checkbox-difficulty-${difficulty.id}`}
                                    />
                                    <label 
                                      htmlFor={`difficulty-${difficulty.id}`}
                                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer flex-1"
                                      onClick={(e) => {
                                        e.preventDefault();
                                        if (difficulty.id === "mixed") {
                                          const allIndividual = ["easy", "medium", "hard"];
                                          const hasAll = allIndividual.every(d => selectedDifficulties.includes(d));
                                          if (hasAll) {
                                            setSelectedDifficulties([]);
                                          } else {
                                            setSelectedDifficulties(allIndividual);
                                          }
                                        } else {
                                          setSelectedDifficulties(prev => 
                                            prev.includes(difficulty.id)
                                              ? prev.filter(d => d !== difficulty.id)
                                              : [...prev.filter(d => d !== "mixed"), difficulty.id]
                                          );
                                        }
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
                            <label className="text-sm font-medium text-edu-gray-600 mb-2 block">Questions</label>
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

                        <Button onClick={generateCustomPractice} className="w-full bg-edu-green hover:bg-green-700">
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
                    {quickStartOptions[selectedSubject as keyof typeof quickStartOptions]?.map((option, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-edu-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                        <div>
                          <h3 className="font-semibold text-edu-gray-800 mb-1">{option.title}</h3>
                          <p className="text-sm text-edu-gray-600 mb-2">{option.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-edu-gray-600">
                            <span>{option.questionCount} questions</span>
                            <Badge variant="secondary">{option.difficulty}</Badge>
                          </div>
                        </div>
                        <Button onClick={startSession} variant="outline">
                          Start
                        </Button>
                      </div>
                    ))}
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
                    <div className="text-center p-3 bg-edu-blue-light rounded-lg">
                      <div className="text-2xl font-bold text-edu-blue mb-1">87%</div>
                      <div className="text-sm text-edu-gray-600">Overall Accuracy</div>
                    </div>
                    <div className="text-center p-3 bg-edu-green-light rounded-lg">
                      <div className="text-2xl font-bold text-edu-green mb-1">142</div>
                      <div className="text-sm text-edu-gray-600">Questions Completed</div>
                    </div>
                    <div className="text-center p-3 bg-edu-purple-light rounded-lg">
                      <div className="text-2xl font-bold text-edu-purple mb-1">12</div>
                      <div className="text-sm text-edu-gray-600">Topics Mastered</div>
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

        <div className="relative">
          {/* Main Question Area */}
          <div className={`${getMainContentClass()} transition-all duration-300`}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Badge className={
                      currentQuestion.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                      currentQuestion.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }>
                      {currentQuestion.difficulty}
                    </Badge>
                    <Badge variant="outline">{currentQuestion.subject}</Badge>
                    <Badge variant="outline">{currentQuestion.category}</Badge>
                    <div className={`flex items-center text-xs px-2 py-1 rounded-full border ${
                      questionCountdown <= 30 
                        ? 'bg-red-50 border-red-200 text-red-700' 
                        : questionCountdown <= 60
                          ? 'bg-yellow-50 border-yellow-200 text-yellow-700'
                          : 'bg-blue-50 border-blue-200 text-blue-700'
                    }`}>
                      <Clock className="w-3 h-3 mr-1" />
                      Suggested: {Math.floor(questionCountdown / 60)}:{(questionCountdown % 60).toString().padStart(2, '0')}
                    </div>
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
                        <BookmarkCheck className="w-4 h-4 mr-2" /> : 
                        <Bookmark className="w-4 h-4 mr-2" />
                      }
                      Save
                    </Button>
                    
                    {/* Report Question Button */}
                    <Dialog open={reportDialogOpen} onOpenChange={setReportDialogOpen}>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <Flag className="w-4 h-4 mr-2" />
                          Report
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
                        disabled={submittedQuestions.has(currentQuestionIndex)}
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
                  <div className="flex items-center justify-between space-x-3">
                    <Button variant="outline" onClick={askForHint} className="flex-1">
                      <Lightbulb className="w-4 h-4 mr-2" />
                      Ask for Hint
                    </Button>
                    <Button variant="outline" onClick={explainQuestion} className="flex-1">
                      <HelpCircle className="w-4 h-4 mr-2" />
                      Explain Question
                    </Button>
                    <Button variant="outline" onClick={showSimilarExample} className="flex-1">
                      <BookOpenCheck className="w-4 h-4 mr-2" />
                      Similar Example
                    </Button>
                    {!submittedQuestions.has(currentQuestionIndex) && (
                      <Button
                        onClick={submitAnswer}
                        disabled={selectedAnswer === null}
                        className="bg-blue-600 hover:bg-blue-700 flex-1"
                        data-testid="button-submit-answer"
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

                  {/* Similar Question Examples */}
                  {showSimilarQuestion && similarQuestions.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <BookOpenCheck className="w-5 h-5 text-blue-600" />
                          <span className="font-semibold text-blue-800">Similar Examples ({similarQuestions.length})</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setShowSimilarQuestion(false);
                              setSimilarQuestions([]);
                            }}
                            className="text-blue-600 hover:text-blue-800"
                            data-testid="button-close-examples"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      
                      {similarQuestions.map((similarQuestion, qIndex) => (
                        <Card key={similarQuestion.id}>
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className="text-sm font-medium text-gray-600">Question {currentQuestionIndex + 1}.{qIndex + 1}</div>
                                <Badge variant="outline" className="text-xs">
                                  {similarQuestion.difficulty}
                                </Badge>
                                <Badge variant="outline" className="text-xs">{similarQuestion.subject}</Badge>
                                <div className={`flex items-center text-xs px-2 py-1 rounded-full border ${
                                  (similarCountdowns.get(similarQuestion.id) || 0) <= 30 
                                    ? 'bg-red-50 border-red-200 text-red-700' 
                                    : (similarCountdowns.get(similarQuestion.id) || 0) <= 60
                                      ? 'bg-yellow-50 border-yellow-200 text-yellow-700'
                                      : 'bg-blue-50 border-blue-200 text-blue-700'
                                }`}>
                                  <Clock className="w-3 h-3 mr-1" />
                                  {Math.floor((similarCountdowns.get(similarQuestion.id) || 0) / 60)}:{((similarCountdowns.get(similarQuestion.id) || 0) % 60).toString().padStart(2, '0')}
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => {
                                    // Add to bookmarks
                                    setBookmarkedQuestions(prev => new Set(prev.add(similarQuestion.id)));
                                  }}
                                  className={bookmarkedQuestions.has(similarQuestion.id) ? 'text-yellow-600' : 'text-gray-600'}
                                  data-testid={`button-save-similar-${qIndex}`}
                                >
                                  {bookmarkedQuestions.has(similarQuestion.id) ? (
                                    <>
                                      <BookmarkCheck className="w-4 h-4 mr-2" />
                                      Saved
                                    </>
                                  ) : (
                                    <>
                                      <Bookmark className="w-4 h-4 mr-2" />
                                      Save
                                    </>
                                  )}
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => {
                                    toast({
                                      title: "Question Reported",
                                      description: "Thank you for your feedback. We'll review this question.",
                                    });
                                  }}
                                  className="text-gray-600 hover:text-gray-800"
                                  data-testid={`button-report-example-${qIndex}`}
                                >
                                  <Flag className="w-4 h-4 mr-2" />
                                  Report
                                </Button>
                              </div>
                            </div>
                          </CardHeader>
                          
                          <CardContent>
                            <div className="space-y-6">
                              {/* Question */}
                              <div>
                                <h3 className="text-xl font-semibold mb-4">{similarQuestion.question}</h3>
                              </div>
                              
                              {/* Answer Options */}
                              <div className="space-y-2">
                                {similarQuestion.options.map((option, index) => {
                                  const selectedAnswer = similarAnswers.get(similarQuestion.id);
                                  const isSubmitted = similarSubmitted.has(similarQuestion.id);
                                  return (
                                    <button
                                      key={index}
                                      onClick={() => selectSimilarAnswer(similarQuestion.id, index)}
                                      disabled={isSubmitted}
                                      className={`w-full p-3 text-left rounded-lg border-2 transition-all ${
                                        selectedAnswer === index
                                          ? isSubmitted
                                            ? index === similarQuestion.correctAnswer
                                              ? 'border-green-500 bg-green-50'
                                              : 'border-red-500 bg-red-50'
                                            : 'border-blue-500 bg-blue-50'
                                          : 'border-gray-300 hover:border-gray-400'
                                      } ${
                                        isSubmitted && index === similarQuestion.correctAnswer
                                          ? 'border-green-500 bg-green-50'
                                          : ''
                                      }`}
                                    >
                                      <div className="flex items-center space-x-3">
                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-medium ${
                                          selectedAnswer === index
                                            ? isSubmitted
                                              ? index === similarQuestion.correctAnswer
                                                ? 'border-green-500 bg-green-500 text-white'
                                                : 'border-red-500 bg-red-500 text-white'
                                              : 'border-blue-500 bg-blue-500 text-white'
                                            : 'border-gray-400'
                                        } ${
                                          isSubmitted && index === similarQuestion.correctAnswer
                                            ? 'border-green-500 bg-green-500 text-white'
                                            : ''
                                        }`}>
                                          {String.fromCharCode(65 + index)}
                                        </div>
                                        <span className={isSubmitted && index === similarQuestion.correctAnswer ? 'font-medium' : ''}>
                                          {option}
                                        </span>
                                        {isSubmitted && index === similarQuestion.correctAnswer && (
                                          <CheckCircle className="w-4 h-4 text-green-600 ml-auto" />
                                        )}
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                              
                              {/* Action Buttons */}
                              <div className="flex items-center justify-between space-x-3">
                                <Button 
                                  variant="outline" 
                                  onClick={() => {
                                    const hintMessage: ChatMessage = {
                                      id: Date.now().toString(),
                                      type: 'ai',
                                      content: `Hint for Example ${qIndex + 1}: Look at the structure of the equation. What operation will help you isolate the variable?`,
                                      timestamp: new Date()
                                    };
                                    setChatMessages(prev => [...prev, hintMessage]);
                                  }}
                                  className="flex-1"
                                  data-testid={`button-hint-similar-${qIndex}`}
                                >
                                  <Lightbulb className="w-4 h-4 mr-2" />
                                  Ask for Hint
                                </Button>
                                <Button 
                                  variant="outline" 
                                  onClick={() => {
                                    const explanationMessage: ChatMessage = {
                                      id: Date.now().toString(),
                                      type: 'ai',
                                      content: `This Example ${qIndex + 1} is a ${similarQuestion.difficulty} level ${similarQuestion.category} question. Focus on applying the same solving techniques as the main question.`,
                                      timestamp: new Date()
                                    };
                                    setChatMessages(prev => [...prev, explanationMessage]);
                                  }}
                                  className="flex-1"
                                  data-testid={`button-explain-similar-${qIndex}`}
                                >
                                  <HelpCircle className="w-4 h-4 mr-2" />
                                  Explain Question
                                </Button>
                                <Button 
                                  variant="outline" 
                                  onClick={addAnotherExample}
                                  className="flex-1"
                                  data-testid={`button-similar-similar-${qIndex}`}
                                >
                                  <BookOpenCheck className="w-4 h-4 mr-2" />
                                  Similar Example
                                </Button>
                                {!similarSubmitted.has(similarQuestion.id) && (
                                  <Button
                                    onClick={() => submitSimilarAnswer(similarQuestion.id)}
                                    disabled={!similarAnswers.has(similarQuestion.id)}
                                    className="bg-blue-600 hover:bg-blue-700 flex-1"
                                    data-testid={`button-submit-similar-${qIndex}`}
                                  >
                                    Submit Answer
                                  </Button>
                                )}
                              </div>
                              
                              {/* Solution Explanation - only show after submission */}
                              {similarSubmitted.has(similarQuestion.id) && (
                                <div className={`p-3 rounded-lg border ${
                                  similarAnswers.get(similarQuestion.id) === similarQuestion.correctAnswer
                                    ? 'bg-green-50 border-green-200'
                                    : 'bg-red-50 border-red-200'
                                }`}>
                                  <div className="flex items-center mb-2">
                                    <span className="font-semibold">
                                      {similarAnswers.get(similarQuestion.id) === similarQuestion.correctAnswer ? '✅ Correct!' : '❌ Incorrect'}
                                    </span>
                                  </div>
                                  <p className="text-gray-700">{similarQuestion.explanation}</p>
                                </div>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}

                  {/* Navigation */}
                  <div className="flex justify-between">
                    <Button
                      variant="outline"
                      onClick={previousQuestion}
                      disabled={currentQuestionIndex === 0}
                      data-testid="button-previous-question"
                    >
                      <ChevronLeft className="w-4 h-4 mr-2" />
                      Back
                    </Button>
                    <Button
                      onClick={nextQuestion}
                      disabled={currentQuestionIndex === mockQuestions.length - 1}
                      data-testid="button-next-question"
                    >
                      Next
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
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
              // Normal chatbot
              <Card className="w-full h-full flex flex-col">
                <CardHeader className="pb-2 pt-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center">
                      <MessageCircle className="w-5 h-5 mr-2" />
                      AI Tutor
                    </CardTitle>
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
      

    </div>
  );
}