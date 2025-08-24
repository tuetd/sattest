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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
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
  MessageCircle,
  Send,
  Bookmark,
  BookmarkCheck,
  BarChart3,
  Pause,
  RotateCcw
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Quiz, PracticeResult } from "@shared/schema";
import Footer from "@/components/footer";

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

// Component for generated similar questions
interface GeneratedQuestionCardProps {
  question: Question;
  questionNumber: number;
  onGenerateMore: () => void;
  exampleGenerationsUsed: number;
  freeLimit: number;
  isLatest: boolean;
  onSelectAnswer: (questionId: string, answerIndex: number) => void;
  onSubmitAnswer: (questionId: string) => void;
  answerState: { selectedAnswer: number | null; isSubmitted: boolean };
}

function GeneratedQuestionCard({ 
  question, 
  questionNumber, 
  onGenerateMore, 
  exampleGenerationsUsed, 
  freeLimit, 
  isLatest,
  onSelectAnswer,
  onSubmitAnswer,
  answerState
}: GeneratedQuestionCardProps) {
  const { selectedAnswer, isSubmitted } = answerState;

  const selectAnswer = (answerIndex: number) => {
    onSelectAnswer(question.id, answerIndex);
  };

  const submitAnswer = () => {
    if (selectedAnswer === null) return;
    onSubmitAnswer(question.id);
    
    const isCorrect = selectedAnswer === question.correctAnswer;
    toast({ 
      title: isCorrect ? "Correct!" : "Incorrect", 
      description: isCorrect ? "Well done!" : "Check the explanation below" 
    });
  };

  return (
    <Card className="border-l-4 border-l-edu-blue">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="capitalize">
              {question.subject}
            </Badge>
            <Badge variant="secondary" className="capitalize">
              {question.category?.replace('_', ' ')}
            </Badge>
            <Badge className={`capitalize ${
              question.difficulty === 'easy' ? 'bg-green-500' :
              question.difficulty === 'medium' ? 'bg-yellow-500' : 'bg-red-500'
            }`}>
              {question.difficulty}
            </Badge>
          </div>
          <Badge variant="outline">Similar Question {questionNumber}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="text-lg font-medium text-edu-gray-800">
            {question.question}
          </div>
          
          {/* Answer Options */}
          <div className="space-y-2">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => selectAnswer(index)}
                disabled={isSubmitted}
                className={`w-full p-3 text-left border-2 rounded-lg transition-all text-sm ${
                  selectedAnswer === index
                    ? isSubmitted
                      ? index === question.correctAnswer
                        ? 'border-green-500 bg-green-50'
                        : 'border-red-500 bg-red-50'
                      : 'border-edu-blue bg-edu-light-blue'
                    : 'border-edu-gray-200 hover:border-edu-gray-300'
                } ${
                  isSubmitted && index === question.correctAnswer
                    ? 'border-green-500 bg-green-50'
                    : ''
                }`}
              >
                <div className="flex items-center space-x-2">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs font-medium ${
                    selectedAnswer === index
                      ? isSubmitted
                        ? index === question.correctAnswer
                          ? 'border-green-500 bg-green-500 text-white'
                          : 'border-red-500 bg-red-500 text-white'
                        : 'border-edu-blue bg-edu-blue text-white'
                      : 'border-edu-gray-300'
                  } ${
                    isSubmitted && index === question.correctAnswer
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

          {/* Answer Explanation */}
          {isSubmitted && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <h4 className="font-medium text-green-800 mb-1 text-sm">✓ Explanation:</h4>
              <p className="text-green-700 text-sm">{question.explanation}</p>
            </div>
          )}

          {/* Action Buttons - Only show for the most recent generated question */}
          {isLatest && (
            <div className="flex justify-end space-x-2">
              <Button 
                variant="outline"
                onClick={onGenerateMore}
                size="sm"
                className={exampleGenerationsUsed >= freeLimit 
                  ? "bg-amber-50 hover:bg-amber-100 border-amber-500 text-amber-700"
                  : "bg-edu-light-blue hover:bg-blue-100 border-edu-blue text-edu-blue"
                }
              >
                <Target className="w-4 h-4 mr-2" />
                {exampleGenerationsUsed >= freeLimit 
                  ? "Upgrade for More" 
                  : `More Examples (${freeLimit - exampleGenerationsUsed} left)`
                }
              </Button>
              {!isSubmitted && (
                <Button
                  onClick={submitAnswer}
                  disabled={selectedAnswer === null}
                  className="bg-edu-blue hover:bg-blue-700"
                  size="sm"
                >
                  Submit Answer
                </Button>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function Practice() {
  const [, setLocation] = useLocation();
  const [selectedSubject, setSelectedSubject] = useState("algebra");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>(["easy", "medium", "hard"]);
  const [customQuestionCount, setCustomQuestionCount] = useState(15);
  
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
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [hintsRevealed, setHintsRevealed] = useState<string[]>([]);
  
  // Additional questions state - organized per original question
  const [generatedQuestions, setGeneratedQuestions] = useState<Question[]>([]);
  const [questionHistory, setQuestionHistory] = useState<Map<string, {
    similarQuestions: Question[];
    selectedAnswers: Map<string, number>;
    submittedAnswers: Set<string>;
    chatMessages: ChatMessage[];
    hintsRevealed: string[];
  }>>(new Map());
  
  // Usage tracking for free tier limits
  const [exampleGenerationsUsed, setExampleGenerationsUsed] = useState(0);
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false);
  const [showMobileChatbot, setShowMobileChatbot] = useState(false);
  const FREE_TIER_LIMIT = 3; // Allow 3 free generations per session
  
  // Performance tracking
  const [sessionStats, setSessionStats] = useState({
    questionsAnswered: 0,
    correctAnswers: 0,
    totalTimeSpent: 0,
    averageTimePerQuestion: 0
  });

  const { data: practiceQuestions, isLoading } = useQuery<Question[]>({
    queryKey: ["/api/practice-questions", selectedSubject, selectedCategory, selectedDifficulties],
    queryFn: async () => {
      const params = new URLSearchParams({
        subject: selectedSubject,
        ...(selectedCategory !== "all" && { category: selectedCategory })
      });
      
      // Mock data for practice questions
      return [
        {
          id: "q1",
          question: "Solve for x: 2x + 5 = 13",
          options: ["x = 3", "x = 4", "x = 5", "x = 6"],
          correctAnswer: 1,
          explanation: "Subtract 5 from both sides: 2x = 8, then divide by 2: x = 4",
          subject: "algebra",
          category: "linear_equations",
          difficulty: "easy" as const
        },
        {
          id: "q2",
          question: "What is the area of a triangle with base 6 and height 8?",
          options: ["24", "28", "48", "14"],
          correctAnswer: 0,
          explanation: "Area = (1/2) × base × height = (1/2) × 6 × 8 = 24",
          subject: "geometry",
          category: "area_perimeter",
          difficulty: "easy" as const
        },
        {
          id: "q3",
          question: "Simplify: (x + 3)(x - 2)",
          options: ["x² + x - 6", "x² - x + 6", "x² + 5x - 6", "x² - 5x + 6"],
          correctAnswer: 0,
          explanation: "Use FOIL: x² - 2x + 3x - 6 = x² + x - 6",
          subject: "algebra",
          category: "polynomials",
          difficulty: "medium" as const
        }
      ].filter(q => 
        (selectedSubject === "all" || q.subject === selectedSubject) &&
        (selectedCategory === "all" || q.category === selectedCategory) &&
        (selectedDifficulties.length === 0 || selectedDifficulties.includes(q.difficulty))
      );
    },
  });

  // Use original questions for navigation (generated questions are displayed separately)
  const allQuestions = practiceQuestions || [];

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimeSpent(time => time + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning]);

  const currentQuestion = allQuestions[currentQuestionIndex];

  // Helper functions for question history management
  const saveCurrentQuestionState = () => {
    if (!currentQuestion) return;
    
    const currentHistory = questionHistory.get(currentQuestion.id) || {
      similarQuestions: [],
      selectedAnswers: new Map(),
      submittedAnswers: new Set(),
      chatMessages: [],
      hintsRevealed: []
    };

    const updatedHistory = {
      similarQuestions: [...generatedQuestions], // Create a copy to avoid reference issues
      selectedAnswers: new Map(currentHistory.selectedAnswers), // Preserve existing answers
      submittedAnswers: new Set(currentHistory.submittedAnswers), // Preserve existing submissions
      chatMessages: [...chatMessages], // Create a copy
      hintsRevealed: [...hintsRevealed] // Create a copy
    };

    // console.log(`Saving state for question ${currentQuestion.id}:`, updatedHistory);

    setQuestionHistory(prev => new Map(prev.set(currentQuestion.id, updatedHistory)));
  };

  const loadQuestionState = (questionId: string) => {
    const history = questionHistory.get(questionId);
    // console.log(`Loading state for question ${questionId}:`, history);
    
    if (history) {
      setGeneratedQuestions([...history.similarQuestions]); // Create a copy
      setChatMessages([...history.chatMessages]); // Create a copy
      setHintsRevealed([...history.hintsRevealed]); // Create a copy
    } else {
      // Reset state for new question
      setGeneratedQuestions([]);
      setChatMessages([]);
      setHintsRevealed([]);
    }
  };

  // Similar question answer management
  const selectSimilarAnswer = (questionId: string, answerIndex: number) => {
    if (!currentQuestion) return;
    
    const currentHistory = questionHistory.get(currentQuestion.id) || {
      similarQuestions: generatedQuestions,
      selectedAnswers: new Map(),
      submittedAnswers: new Set(),
      chatMessages: chatMessages,
      hintsRevealed: hintsRevealed
    };

    currentHistory.selectedAnswers.set(questionId, answerIndex);
    setQuestionHistory(prev => new Map(prev.set(currentQuestion.id, currentHistory)));
  };

  const submitSimilarAnswer = (questionId: string) => {
    if (!currentQuestion) return;
    
    const currentHistory = questionHistory.get(currentQuestion.id) || {
      similarQuestions: generatedQuestions,
      selectedAnswers: new Map(),
      submittedAnswers: new Set(),
      chatMessages: chatMessages,
      hintsRevealed: hintsRevealed
    };

    currentHistory.submittedAnswers.add(questionId);
    setQuestionHistory(prev => new Map(prev.set(currentQuestion.id, currentHistory)));
  };

  const getSimilarAnswerState = (questionId: string) => {
    if (!currentQuestion) return { selectedAnswer: null, isSubmitted: false };
    
    const history = questionHistory.get(currentQuestion.id);
    return {
      selectedAnswer: history?.selectedAnswers.get(questionId) ?? null,
      isSubmitted: history?.submittedAnswers.has(questionId) ?? false
    };
  };

  const subjects = [
    { id: "algebra", name: "Algebra" },
    { id: "geometry", name: "Geometry" },
    { id: "sat", name: "SAT Prep" }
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
    ],
    sat: [
      { id: "all", name: "All Categories" },
      { id: "heart_of_algebra", name: "Heart of Algebra" },
      { id: "problem_solving", name: "Problem Solving & Data Analysis" },
      { id: "passport_to_advanced", name: "Passport to Advanced Math" },
      { id: "additional_topics", name: "Additional Topics in Math" },
      { id: "calculator", name: "Calculator Section" },
      { id: "no_calculator", name: "No Calculator Section" }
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

  const toggleMixedLevels = () => {
    const allDifficulties = ["easy", "medium", "hard"];
    const allSelected = allDifficulties.every(diff => selectedDifficulties.includes(diff));
    
    if (allSelected) {
      setSelectedDifficulties([]);
    } else {
      setSelectedDifficulties(allDifficulties);
    }
  };

  // Helper functions
  const startPracticeSession = () => {
    if (!practiceQuestions || practiceQuestions.length === 0) {
      toast({ title: "No questions available", description: "Please adjust your filters" });
      return;
    }
    setSessionStarted(true);
    setIsTimerRunning(true);
    setQuestionStartTime(new Date());
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowAnswer(false);
    setHintsRevealed([]);
  };

  const selectAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const submitAnswer = () => {
    if (selectedAnswer === null || !currentQuestion) return;
    
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    const questionTime = questionStartTime ? (Date.now() - questionStartTime.getTime()) / 1000 : 0;
    
    setSessionStats(prev => ({
      questionsAnswered: prev.questionsAnswered + 1,
      correctAnswers: prev.correctAnswers + (isCorrect ? 1 : 0),
      totalTimeSpent: prev.totalTimeSpent + questionTime,
      averageTimePerQuestion: (prev.totalTimeSpent + questionTime) / (prev.questionsAnswered + 1)
    }));
    
    setShowAnswer(true);
    setIsTimerRunning(false);
    
    if (isCorrect) {
      toast({ title: "Correct!", description: "Well done!" });
    } else {
      toast({ title: "Incorrect", description: "Check the explanation below" });
    }
  };

  const nextQuestion = () => {
    if (!allQuestions || currentQuestionIndex >= allQuestions.length - 1) return;
    
    // Save current question state before moving
    saveCurrentQuestionState();
    
    const nextIndex = currentQuestionIndex + 1;
    setCurrentQuestionIndex(nextIndex);
    setSelectedAnswer(null);
    setShowAnswer(false);
    setQuestionStartTime(new Date());
    setIsTimerRunning(true);
    
    // Load state for next question
    if (allQuestions[nextIndex]) {
      loadQuestionState(allQuestions[nextIndex].id);
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex <= 0) return;
    
    // Save current question state before moving
    saveCurrentQuestionState();
    
    const prevIndex = currentQuestionIndex - 1;
    setCurrentQuestionIndex(prevIndex);
    setSelectedAnswer(null);
    setShowAnswer(false);
    setQuestionStartTime(new Date());
    setIsTimerRunning(true);
    
    // Load state for previous question
    if (allQuestions[prevIndex]) {
      loadQuestionState(allQuestions[prevIndex].id);
    }
  };

  const toggleTimer = () => {
    setIsTimerRunning(!isTimerRunning);
  };

  const resetTimer = () => {
    setTimeSpent(0);
    setQuestionStartTime(new Date());
    setIsTimerRunning(true);
  };

  const toggleBookmark = () => {
    if (!currentQuestion) return;
    
    const newBookmarks = new Set(bookmarkedQuestions);
    if (newBookmarks.has(currentQuestion.id)) {
      newBookmarks.delete(currentQuestion.id);
      toast({ title: "Bookmark removed" });
    } else {
      newBookmarks.add(currentQuestion.id);
      toast({ title: "Question bookmarked" });
    }
    setBookmarkedQuestions(newBookmarks);
  };

  // AI Chatbot functions
  const addChatMessage = (content: string, type: 'user' | 'ai') => {
    const message: ChatMessage = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date()
    };
    setChatMessages(prev => [...prev, message]);
  };

  const askForHint = () => {
    if (!currentQuestion) return;
    
    const hints = [
      "Start by identifying what the question is asking for.",
      "Look at the given information and think about which formula or method applies.",
      "Break down the problem into smaller steps.",
      "Consider the relationships between the numbers or variables."
    ];
    
    const nextHintIndex = hintsRevealed.length;
    if (nextHintIndex < hints.length) {
      const hint = hints[nextHintIndex];
      setHintsRevealed(prev => [...prev, hint]);
      addChatMessage(hint, 'ai');
    } else {
      addChatMessage("You've revealed all available hints for this question.", 'ai');
    }
  };

  const explainQuestion = () => {
    if (!currentQuestion) return;
    
    const explanation = `This question is about ${currentQuestion.category.replace('_', ' ')} in ${currentQuestion.subject}. ${currentQuestion.explanation}`;
    addChatMessage(explanation, 'ai');
  };

  const showSimilarExample = () => {
    if (!currentQuestion) return;
    
    const examples = {
      linear_equations: "Similar example: Solve 3x - 7 = 14. Add 7 to both sides: 3x = 21, then divide by 3: x = 7",
      area_perimeter: "Similar example: Find the area of a rectangle with length 5 and width 3. Area = length × width = 5 × 3 = 15",
      polynomials: "Similar example: Expand (x + 2)(x - 3) = x² - 3x + 2x - 6 = x² - x - 6"
    };
    
    const example = examples[currentQuestion.category as keyof typeof examples] || "Here's a similar problem structure you can practice with.";
    addChatMessage(example, 'ai');
  };

  const generateMoreExamples = () => {
    if (!currentQuestion) return;
    
    // Check if user has exceeded free tier limit
    if (exampleGenerationsUsed >= FREE_TIER_LIMIT) {
      setShowUpgradePrompt(true);
      toast({ 
        title: "Free Trial Limit Reached", 
        description: "You've used all your free example generations. Upgrade for unlimited access!",
        variant: "destructive"
      });
      addChatMessage("You've reached your free trial limit for generating similar questions. Please upgrade to continue with unlimited examples!", 'ai');
      return;
    }
    
    // Generate 1 similar question based on the current question's category and difficulty
    const newQuestions = generateSimilarQuestions(currentQuestion, 1);
    
    // Update the generated questions state
    setGeneratedQuestions(prev => {
      const updatedQuestions = [...prev, ...newQuestions];
      
      // Immediately save the updated state to question history
      setTimeout(() => {
        const currentHistory = questionHistory.get(currentQuestion.id) || {
          similarQuestions: [],
          selectedAnswers: new Map(),
          submittedAnswers: new Set(),
          chatMessages: chatMessages,
          hintsRevealed: hintsRevealed
        };

        const updatedHistory = {
          ...currentHistory,
          similarQuestions: updatedQuestions
        };

        setQuestionHistory(prev => new Map(prev.set(currentQuestion.id, updatedHistory)));
      }, 0);
      
      return updatedQuestions;
    });
    
    setExampleGenerationsUsed(prev => prev + 1);
    
    const remainingGenerations = FREE_TIER_LIMIT - exampleGenerationsUsed - 1;
    
    toast({ 
      title: "Similar Question Generated", 
      description: remainingGenerations > 0 
        ? `Added below! ${remainingGenerations} more free generations remaining.`
        : "Added below! This was your last free generation."
    });
    
    addChatMessage(
      remainingGenerations > 0 
        ? `I've generated a similar question for you to practice below. You have ${remainingGenerations} more free generations remaining.`
        : "I've generated a similar question for you. This was your last free generation - upgrade for unlimited access!", 
      'ai'
    );
  };

  const generateSimilarQuestions = (baseQuestion: Question, count: number = 1): Question[] => {
    const questionTemplates = {
      linear_equations: [
        {
          question: "Solve for x: 3x + 7 = 19",
          options: ["x = 3", "x = 4", "x = 5", "x = 6"],
          correctAnswer: 1,
          explanation: "Subtract 7 from both sides: 3x = 12, then divide by 3: x = 4"
        },
        {
          question: "Solve for y: 2y - 9 = 15",
          options: ["y = 10", "y = 11", "y = 12", "y = 13"],
          correctAnswer: 2,
          explanation: "Add 9 to both sides: 2y = 24, then divide by 2: y = 12"
        },
        {
          question: "Solve for z: 4z + 3 = 27",
          options: ["z = 5", "z = 6", "z = 7", "z = 8"],
          correctAnswer: 1,
          explanation: "Subtract 3 from both sides: 4z = 24, then divide by 4: z = 6"
        },
        {
          question: "Solve for a: 5a - 8 = 22",
          options: ["a = 5", "a = 6", "a = 7", "a = 8"],
          correctAnswer: 1,
          explanation: "Add 8 to both sides: 5a = 30, then divide by 5: a = 6"
        }
      ],
      area_perimeter: [
        {
          question: "What is the area of a triangle with base 10 and height 6?",
          options: ["25", "30", "35", "40"],
          correctAnswer: 1,
          explanation: "Area = (1/2) × base × height = (1/2) × 10 × 6 = 30"
        },
        {
          question: "Find the area of a rectangle with length 9 and width 4.",
          options: ["32", "34", "36", "38"],
          correctAnswer: 2,
          explanation: "Area = length × width = 9 × 4 = 36"
        },
        {
          question: "What is the area of a triangle with base 12 and height 5?",
          options: ["28", "30", "32", "34"],
          correctAnswer: 1,
          explanation: "Area = (1/2) × base × height = (1/2) × 12 × 5 = 30"
        },
        {
          question: "Find the area of a square with side length 7.",
          options: ["42", "45", "49", "52"],
          correctAnswer: 2,
          explanation: "Area = side × side = 7 × 7 = 49"
        }
      ],
      polynomials: [
        {
          question: "Simplify: (x + 4)(x - 3)",
          options: ["x² + x - 12", "x² - x + 12", "x² + 7x - 12", "x² - 7x + 12"],
          correctAnswer: 0,
          explanation: "Use FOIL: x² - 3x + 4x - 12 = x² + x - 12"
        },
        {
          question: "Expand: (x - 1)(x + 5)",
          options: ["x² + 4x - 5", "x² - 4x + 5", "x² + 6x - 5", "x² - 6x + 5"],
          correctAnswer: 0,
          explanation: "Use FOIL: x² + 5x - x - 5 = x² + 4x - 5"
        },
        {
          question: "Simplify: (x + 2)(x + 1)",
          options: ["x² + 3x + 2", "x² - 3x - 2", "x² + x + 2", "x² - x - 2"],
          correctAnswer: 0,
          explanation: "Use FOIL: x² + x + 2x + 2 = x² + 3x + 2"
        },
        {
          question: "Expand: (x - 4)(x - 2)",
          options: ["x² - 6x + 8", "x² + 6x - 8", "x² - 2x + 8", "x² + 2x - 8"],
          correctAnswer: 0,
          explanation: "Use FOIL: x² - 2x - 4x + 8 = x² - 6x + 8"
        }
      ]
    };

    const templates = questionTemplates[baseQuestion.category as keyof typeof questionTemplates] || [];
    const selectedTemplates = templates.slice(0, Math.min(count, templates.length));
    
    return selectedTemplates.map((template, index) => ({
      id: `similar_${baseQuestion.id}_${Date.now()}_${index}`,
      question: template.question,
      options: template.options,
      correctAnswer: template.correctAnswer,
      explanation: template.explanation,
      subject: baseQuestion.subject,
      category: baseQuestion.category,
      difficulty: baseQuestion.difficulty
    }));
  };

  const sendChatMessage = () => {
    if (!chatInput.trim()) return;
    
    addChatMessage(chatInput, 'user');
    
    // Mock AI response
    setTimeout(() => {
      const responses = [
        "I understand your question. Let me help you think through this step by step.",
        "That's a great question! Have you tried breaking down the problem into smaller parts?",
        "Let me provide some guidance on this topic. What specific part are you struggling with?",
        "Good thinking! Here's another way to approach this problem."
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      addChatMessage(randomResponse, 'ai');
    }, 1000);
    
    setChatInput("");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-edu-cream">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
            <div className="grid lg:grid-cols-4 gap-6">
              <div className="lg:col-span-3 h-96 bg-gray-200 rounded-lg"></div>
              <div className="h-96 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-edu-cream">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-edu-gray-800 mb-2">Practice Questions</h1>
          <p className="text-xl text-edu-gray-600">Interactive practice with AI assistance</p>
        </div>

        {!sessionStarted ? (
          /* Setup Screen */
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Settings className="w-5 h-5" />
                    <span>Customize Your Practice</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-4 gap-4 mb-6">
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
                      <div className="space-y-2">
                        {/* Mixed Levels Option */}
                        <div className="flex items-center space-x-2 pb-1 border-b border-gray-200">
                          <Checkbox 
                            id="difficulty-mixed"
                            checked={selectedDifficulties.length === 3 && selectedDifficulties.includes("easy") && selectedDifficulties.includes("medium") && selectedDifficulties.includes("hard")}
                            onCheckedChange={toggleMixedLevels}
                          />
                          <label 
                            htmlFor="difficulty-mixed"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            Mixed Levels
                          </label>
                        </div>
                        
                        {/* Individual Difficulty Options */}
                        {difficulties.map((difficulty) => (
                          <div key={difficulty.id} className="flex items-center space-x-2">
                            <Checkbox 
                              id={`difficulty-${difficulty.id}`}
                              checked={selectedDifficulties.includes(difficulty.id)}
                              onCheckedChange={() => toggleDifficulty(difficulty.id)}
                              data-testid={`checkbox-difficulty-${difficulty.id}`}
                            />
                            <label 
                              htmlFor={`difficulty-${difficulty.id}`}
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              {difficulty.name}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-edu-gray-600 mb-2 block">Number of Questions</label>
                      <Input
                        type="number"
                        value={customQuestionCount}
                        onChange={(e) => setCustomQuestionCount(Math.max(1, Math.min(50, parseInt(e.target.value) || 1)))}
                        min="1"
                        max="50"
                        placeholder="Enter number"
                        className="text-center"
                      />
                      <p className="text-xs text-edu-gray-500 mt-1">Min: 1, Max: 50</p>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={startPracticeSession}
                    className="w-full bg-edu-green hover:bg-green-700 text-lg py-3"
                    disabled={!practiceQuestions || practiceQuestions.length === 0}
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Start Practice Session ({customQuestionCount} questions)
                  </Button>
                </CardContent>
              </Card>
            </div>
            
            {/* Practice Stats Sidebar */}
            <div className="space-y-6">
              {/* Overall Stats */}
              <Card className="bg-edu-warm-white">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5 text-edu-blue" />
                    <span>Practice Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center p-4 bg-edu-blue-light rounded-lg">
                      <div className="text-2xl font-bold text-edu-blue mb-1">87%</div>
                      <div className="text-sm text-edu-gray-600">Overall Accuracy</div>
                      <div className="text-xs text-edu-gray-500 mt-1">Last 50 questions</div>
                    </div>
                    
                    <div className="text-center p-4 bg-edu-green-light rounded-lg">
                      <div className="text-2xl font-bold text-edu-green mb-1">142</div>
                      <div className="text-sm text-edu-gray-600">Questions Completed</div>
                      <div className="text-xs text-edu-gray-500 mt-1">This week</div>
                    </div>
                    
                    <div className="text-center p-4 bg-edu-purple-light rounded-lg">
                      <div className="text-2xl font-bold text-edu-purple mb-1">8</div>
                      <div className="text-sm text-edu-gray-600">Topics Mastered</div>
                      <div className="text-xs text-edu-gray-500 mt-1">This week</div>
                    </div>
                  </div>
                </CardContent>
              </Card>


            </div>

          </div>
        ) : (
          /* Practice Session Screen */
          <div className="flex flex-col lg:grid lg:grid-cols-4 gap-6">
            {/* Main Question Area */}
            <div className="lg:col-span-3 space-y-6 min-h-0 w-full max-w-full">
              {/* Progress Tracker */}
              <Card className="bg-edu-blue text-white">
                <CardContent className="py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-2xl font-bold">
                        {currentQuestionIndex + 1}/{allQuestions?.length || 0}
                      </div>
                      <div>
                        <div className="text-sm opacity-90">Questions Completed</div>
                        <div className="text-xs opacity-75">
                          {allQuestions && allQuestions.length - sessionStats.questionsAnswered > 0 
                            ? `${allQuestions.length - sessionStats.questionsAnswered} more to complete this level`
                            : 'Level completed! 🎉'
                          }
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold">
                        {sessionStats.questionsAnswered > 0 
                          ? Math.round((sessionStats.correctAnswers / sessionStats.questionsAnswered) * 100)
                          : 0
                        }% Accuracy
                      </div>
                      <div className="text-xs opacity-75">
                        {sessionStats.correctAnswers} correct answers
                      </div>
                    </div>
                  </div>
                  <Progress 
                    value={((sessionStats.questionsAnswered) / (allQuestions?.length || 1)) * 100} 
                    className="mt-3 bg-white/20 [&>div]:bg-edu-card-white"
                  />
                </CardContent>
              </Card>

              {/* Question Header */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge variant="outline" className="capitalize">
                        {currentQuestion?.subject}
                      </Badge>
                      <Badge variant="secondary" className="capitalize">
                        {currentQuestion?.category?.replace('_', ' ')}
                      </Badge>
                      <Badge 
                        className={`capitalize ${
                          currentQuestion?.difficulty === 'easy' ? 'bg-green-500' :
                          currentQuestion?.difficulty === 'medium' ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                      >
                        {currentQuestion?.difficulty}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {/* Timer */}
                      <div className="flex items-center space-x-2 bg-edu-gray-100 px-3 py-1 rounded-lg">
                        <Timer className="w-4 h-4" />
                        <span className="font-mono">{formatTime(timeSpent)}</span>
                        <Button size="sm" variant="ghost" onClick={toggleTimer}>
                          {isTimerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                        </Button>
                        <Button size="sm" variant="ghost" onClick={resetTimer}>
                          <RotateCcw className="w-3 h-3" />
                        </Button>
                      </div>
                      
                      {/* Bookmark */}
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={toggleBookmark}
                        className={bookmarkedQuestions.has(currentQuestion?.id || '') ? 'text-edu-warning' : ''}
                      >
                        {bookmarkedQuestions.has(currentQuestion?.id || '') ? 
                          <BookmarkCheck className="w-4 h-4" /> : 
                          <Bookmark className="w-4 h-4" />
                        }
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Question */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">
                      Question {currentQuestionIndex + 1} of {allQuestions?.length}
                    </CardTitle>
                    <Progress 
                      value={((currentQuestionIndex + 1) / (allQuestions?.length || 1)) * 100} 
                      className="w-32"
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  {currentQuestion && (
                    <div className="space-y-6">
                      <div className="text-xl font-medium text-edu-gray-800">
                        {currentQuestion.question}
                      </div>
                      
                      {/* Answer Options */}
                      <div className="space-y-3">
                        {currentQuestion.options.map((option: string, index: number) => (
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
                                  : 'border-edu-blue bg-edu-light-blue'
                                : 'border-edu-gray-200 hover:border-edu-gray-300'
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
                                    : 'border-edu-blue bg-edu-blue text-white'
                                  : 'border-edu-gray-300'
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

                      {/* Progressive Hints */}
                      {hintsRevealed.length > 0 && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <h4 className="font-medium text-blue-800 mb-2">💡 Hints:</h4>
                          <div className="space-y-2">
                            {hintsRevealed.map((hint, index) => (
                              <div key={index} className="text-blue-700 text-sm">
                                {index + 1}. {hint}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Answer Explanation */}
                      {showAnswer && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                          <h4 className="font-medium text-green-800 mb-2">✓ Explanation:</h4>
                          <p className="text-green-700">{currentQuestion.explanation}</p>
                        </div>
                      )}

                      {/* Submit/Generate Buttons */}
                      <div className="flex justify-end space-x-2">
                        <Button 
                          variant="outline"
                          onClick={generateMoreExamples}
                          disabled={!currentQuestion}
                          className={exampleGenerationsUsed >= FREE_TIER_LIMIT 
                            ? "bg-amber-50 hover:bg-amber-100 border-amber-500 text-amber-700"
                            : "bg-edu-light-blue hover:bg-blue-100 border-edu-blue text-edu-blue"
                          }
                        >
                          <Target className="w-4 h-4 mr-2" />
                          {exampleGenerationsUsed >= FREE_TIER_LIMIT 
                            ? "Upgrade for More" 
                            : `Give Me More Examples (${FREE_TIER_LIMIT - exampleGenerationsUsed} left)`
                          }
                        </Button>
                        {!showAnswer ? (
                          <Button
                            onClick={submitAnswer}
                            disabled={selectedAnswer === null}
                            className="bg-edu-blue hover:bg-blue-700"
                          >
                            Submit Answer
                          </Button>
                        ) : (
                          <Button
                            onClick={nextQuestion}
                            disabled={currentQuestionIndex >= (allQuestions?.length || 0) - 1}
                            className="bg-edu-green hover:bg-green-700"
                          >
                            Next
                            <ChevronRight className="w-4 h-4 ml-2" />
                          </Button>
                        )}
                      </div>

                      {/* Navigation Buttons */}
                      <div className="flex justify-between">
                        <Button
                          variant="outline"
                          onClick={previousQuestion}
                          disabled={currentQuestionIndex === 0}
                        >
                          <ChevronLeft className="w-4 h-4 mr-2" />
                          Previous
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Generated Similar Questions */}
              {generatedQuestions.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-lg font-semibold text-edu-gray-800">Similar Questions for Practice</h3>
                    <Badge variant="secondary">{generatedQuestions.length} generated</Badge>
                  </div>
                  {generatedQuestions.map((question, index) => (
                    <GeneratedQuestionCard 
                      key={question.id} 
                      question={question} 
                      questionNumber={index + 1}
                      onGenerateMore={generateMoreExamples}
                      exampleGenerationsUsed={exampleGenerationsUsed}
                      freeLimit={FREE_TIER_LIMIT}
                      isLatest={index === generatedQuestions.length - 1}
                      onSelectAnswer={selectSimilarAnswer}
                      onSubmitAnswer={submitSimilarAnswer}
                      answerState={getSimilarAnswerState(question.id)}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Chatbot Toggle */}
            <div className="lg:hidden order-first">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm">AI Assistant & Performance</CardTitle>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setShowMobileChatbot(!showMobileChatbot)}
                    >
                      {showMobileChatbot ? 'Hide' : 'Show'}
                    </Button>
                  </div>
                </CardHeader>
                {showMobileChatbot && (
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div>
                        <div className="text-lg font-bold text-edu-blue">
                          {sessionStats.questionsAnswered > 0 
                            ? Math.round((sessionStats.correctAnswers / sessionStats.questionsAnswered) * 100)
                            : 0}%
                        </div>
                        <div className="text-xs text-gray-600">Accuracy</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-edu-green">{sessionStats.questionsAnswered}</div>
                        <div className="text-xs text-gray-600">Answered</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-edu-purple">
                          {sessionStats.questionsAnswered > 0 
                            ? `${Math.round(sessionStats.averageTimePerQuestion)}s`
                            : '0s'}
                        </div>
                        <div className="text-xs text-gray-600">Avg Time</div>
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            </div>

            {/* Floating AI Chatbot - Aligned with Practice Question Box */}
            <div className="fixed right-4 top-32 w-80 z-50">
              <Card className="border-2 border-blue-200">
                <CardHeader className="pb-3 bg-blue-50">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center text-blue-700">
                      <MessageCircle className="w-5 h-5 mr-2" />
                      AI Tutor
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowMobileChatbot(!showMobileChatbot)}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      {showMobileChatbot ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                    </Button>
                  </div>
                </CardHeader>
                
                {showMobileChatbot && (
                  <CardContent className="flex flex-col" style={{ height: '300px' }}>
                    {/* Chat Messages */}
                    <ScrollArea className="flex-1 pr-2 mb-4">
                      <div className="space-y-3">
                        {chatMessages.length === 0 ? (
                          <div className="text-center text-gray-500 py-6">
                            <MessageCircle className="w-6 h-6 mx-auto mb-2 opacity-50" />
                            <p className="text-xs">Ask me anything about this question!</p>
                          </div>
                        ) : (
                          chatMessages.map((message) => (
                            <div
                              key={message.id}
                              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                              <div className={`max-w-[80%] p-2 rounded-lg text-sm ${
                                message.type === 'user'
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-gray-100 text-gray-900'
                              }`}>
                                <p className="whitespace-pre-wrap">{message.content}</p>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </ScrollArea>

                    {/* Quick Action Buttons */}
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <Button variant="outline" size="sm" onClick={askForHint} className="text-xs">
                        💡 Hint
                      </Button>
                      <Button variant="outline" size="sm" onClick={explainQuestion} className="text-xs">
                        📖 Explain
                      </Button>
                    </div>

                    {/* Chat Input */}
                    <div className="flex space-x-2">
                      <Input
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && sendChatMessage()}
                        placeholder="Ask me anything..."
                        className="text-sm"
                      />
                      <Button onClick={sendChatMessage} size="sm" disabled={!chatInput.trim()}>
                        <Send className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                )}
              </Card>
            </div>
          </div>
        )}

        {/* Upgrade Prompt Dialog */}
        <Dialog open={showUpgradePrompt} onOpenChange={setShowUpgradePrompt}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2">
                <Target className="w-5 h-5 text-amber-500" />
                <span>Upgrade for Unlimited Examples</span>
              </DialogTitle>
              <DialogDescription className="space-y-3">
                <p>You've used all {FREE_TIER_LIMIT} free example generations in this session.</p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <h4 className="font-medium text-blue-800 mb-2">Premium Benefits:</h4>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• Unlimited question generation</li>
                    <li>• Advanced AI explanations</li>
                    <li>• Personalized study plans</li>
                    <li>• Progress tracking & analytics</li>
                  </ul>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    className="flex-1 bg-edu-green hover:bg-green-700"
                    onClick={() => {
                      setShowUpgradePrompt(false);
                      // Navigate to billing/upgrade page
                      window.location.href = '/profile?tab=billing';
                    }}
                  >
                    Upgrade Now
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setShowUpgradePrompt(false)}
                    className="flex-1"
                  >
                    Maybe Later
                  </Button>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
      
      <Footer />
    </div>
  );
}