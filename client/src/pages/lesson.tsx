import { useState, useEffect } from "react";
import { useParams, Link } from "wouter";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { AlertTriangle, CheckCircle, X } from "lucide-react";
import { 
  ChevronLeft, 
  ChevronRight,
  Play,
  BookOpen,
  Target,
  FileText,
  Calculator,
  Clock,
  Lightbulb,
  HelpCircle,
  BookOpenCheck,
  MessageCircle,
  Send,
  Bookmark,
  BookmarkCheck,
  BarChart3,
  Flag,
  Plus
} from "lucide-react";

// Mock lesson data since the API lesson doesn't exist
const mockLessons = {
  "1": {
    id: "1",
    title: "Introduction to Linear Functions",
    description: "Learn the basics of linear functions and their graphs",
    subject: "Algebra",
    duration: "15 min",
    content: `# Introduction to Linear Functions

## What is a Linear Function?

A linear function is a function whose graph is a straight line. Linear functions have the form:

**f(x) = mx + b**

Where:
- **m** is the slope of the line
- **b** is the y-intercept (where the line crosses the y-axis)
- **x** is the input variable
- **f(x)** is the output value

## Key Properties

### 1. Constant Rate of Change
Linear functions have a constant rate of change, meaning the slope is the same between any two points on the line.

### 2. Domain and Range
- **Domain**: All real numbers (unless specified otherwise)
- **Range**: All real numbers (for non-horizontal lines)

### 3. Graphical Representation
The graph of a linear function is always a straight line.

## Examples

### Example 1: f(x) = 2x + 3
- Slope (m) = 2
- Y-intercept (b) = 3
- For every 1 unit increase in x, y increases by 2 units

### Example 2: f(x) = -0.5x + 1
- Slope (m) = -0.5
- Y-intercept (b) = 1
- For every 1 unit increase in x, y decreases by 0.5 units

## Practice Problems

Try these problems to test your understanding:

1. What is the slope of f(x) = 3x - 7?
2. What is the y-intercept of f(x) = -2x + 5?
3. Write the equation of a line with slope 4 and y-intercept -2.`,
    courseId: "algebra-basics",
    completed: false
  },
  "2": {
    id: "2",
    title: "Solving Linear Equations",
    description: "Master techniques for solving one-variable linear equations",
    subject: "Algebra", 
    duration: "20 min",
    content: `# Solving Linear Equations

## What is a Linear Equation?

A linear equation is an equation where the highest power of the variable is 1. Examples:
- 2x + 5 = 13
- 3x - 7 = 2x + 4
- (x + 3)/2 = 7

## Steps to Solve Linear Equations

### 1. Simplify Both Sides
- Combine like terms
- Remove parentheses using distribution

### 2. Get Variables on One Side
- Add or subtract terms to move variables to one side

### 3. Get Constants on the Other Side
- Add or subtract constants to isolate the variable term

### 4. Solve for the Variable
- Divide or multiply to get the variable by itself

## Example Solutions

### Example 1: 2x + 5 = 13
1. Subtract 5 from both sides: 2x = 8
2. Divide by 2: x = 4

### Example 2: 3(x - 2) = 15
1. Distribute: 3x - 6 = 15
2. Add 6 to both sides: 3x = 21
3. Divide by 3: x = 7

### Example 3: 2x + 3 = x - 5
1. Subtract x from both sides: x + 3 = -5
2. Subtract 3 from both sides: x = -8

## Check Your Answer
Always substitute your answer back into the original equation to verify!`,
    courseId: "algebra-basics", 
    completed: false
  }
};

// Mock practice questions for the lesson
const mockPracticeQuestions = [
  {
    id: "q1",
    question: "Solve for x: 2x + 7 = 15",
    options: ["x = 4", "x = 3", "x = 5", "x = 8"],
    correctAnswer: 0,
    explanation: "Subtract 7 from both sides: 2x = 8, then divide by 2: x = 4",
    subject: "Algebra",
    difficulty: "Easy"
  },
  {
    id: "q2", 
    question: "What is the slope of the line y = 3x - 2?",
    options: ["3", "-2", "1", "5"],
    correctAnswer: 0,
    explanation: "In the form y = mx + b, the coefficient of x (m) is the slope, which is 3",
    subject: "Algebra",
    difficulty: "Easy"
  },
  {
    id: "q3",
    question: "Solve: 3(x + 2) = 21",
    options: ["x = 5", "x = 6", "x = 7", "x = 3"],
    correctAnswer: 0,
    explanation: "Distribute: 3x + 6 = 21, subtract 6: 3x = 15, divide by 3: x = 5",
    subject: "Algebra", 
    difficulty: "Medium"
  }
];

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
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export default function Lesson() {
  const { id } = useParams();
  const { toast } = useToast();
  
  // Practice session state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<Set<string>>(new Set());
  const [practiceStarted, setPracticeStarted] = useState(false);
  
  // AI Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  
  // Enhanced practice features - matching practice-enhanced page
  const [showSimilarQuestion, setShowSimilarQuestion] = useState(false);
  const [similarQuestions, setSimilarQuestions] = useState<Question[]>([]);
  const [similarAnswers, setSimilarAnswers] = useState<Map<string, number>>(new Map());
  const [similarSubmitted, setSimilarSubmitted] = useState<Set<string>>(new Set());
  const [similarQuestionsSource, setSimilarQuestionsSource] = useState<number | null>(null);
  
  // Timer state - countdown timer for suggested time per question (2 minutes = 120 seconds)
  const SUGGESTED_TIME_PER_QUESTION = 120;
  const [timeSpent, setTimeSpent] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState<Date | null>(null);
  const [questionCountdown, setQuestionCountdown] = useState<number>(SUGGESTED_TIME_PER_QUESTION);
  const [similarCountdowns, setSimilarCountdowns] = useState<Map<string, number>>(new Map());
  
  // Chatbot layout state
  const [chatbotSize, setChatbotSize] = useState<'normal' | 'minimized' | 'maximized'>('normal');
  const [showChatbot, setShowChatbot] = useState(true);
  
  // Report question state
  const [reportDialogOpen, setReportDialogOpen] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const [reportDescription, setReportDescription] = useState("");
  
  // Use mock data since API lessons don't exist
  const lesson = mockLessons[id as keyof typeof mockLessons] || mockLessons["1"];
  
  const currentQuestion = mockPracticeQuestions[currentQuestionIndex];
  const totalQuestions = mockPracticeQuestions.length;
  const progress = ((currentQuestionIndex + (showAnswer ? 1 : 0)) / totalQuestions) * 100;

  // Utility functions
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
      return 'w-96 h-[calc(100vh-8rem)] fixed top-20 right-4 z-40';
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
  
  // Timer effect with countdown
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && questionStartTime && practiceStarted) {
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
  }, [isTimerRunning, questionStartTime, practiceStarted, SUGGESTED_TIME_PER_QUESTION, similarQuestions]);

  // Similar question generation
  const generateSimilarQuestion = (questionNumber: number): Question => {
    const currentQ = currentQuestion;
    if (currentQ.subject === "Algebra") {
      const equations = [
        {
          question: "Solve for x: 4x + 3 = 19",
          options: ["x = 4", "x = 5", "x = 6", "x = 7"],
          correctAnswer: 0,
          explanation: "To solve 4x + 3 = 19, subtract 3 from both sides: 4x = 16, then divide by 4: x = 4."
        },
        {
          question: "Solve for y: 2y - 5 = 11",
          options: ["y = 6", "y = 7", "y = 8", "y = 9"],
          correctAnswer: 2,
          explanation: "To solve 2y - 5 = 11, add 5 to both sides: 2y = 16, then divide by 2: y = 8."
        }
      ];
      const selectedEquation = equations[questionNumber % equations.length];
      return {
        id: `similar_lesson_${questionNumber}`,
        ...selectedEquation,
        subject: currentQ.subject,
        difficulty: currentQ.difficulty as 'Easy' | 'Medium' | 'Hard'
      };
    }
    // Default fallback
    return {
      id: `similar_lesson_${questionNumber}`,
      question: "Practice similar problem",
      options: ["Option A", "Option B", "Option C", "Option D"],
      correctAnswer: 0,
      explanation: "This is a similar example.",
      subject: currentQ.subject,
      difficulty: currentQ.difficulty as 'Easy' | 'Medium' | 'Hard'
    };
  };

  const selectAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };
  
  const submitAnswer = () => {
    if (selectedAnswer !== null) {
      setShowAnswer(true);
    }
  };
  
  const nextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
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
      setSelectedAnswer(null);
      setShowAnswer(false);
      setQuestionStartTime(new Date());
      setQuestionCountdown(SUGGESTED_TIME_PER_QUESTION);
    }
  };
  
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
      setSelectedAnswer(null);
      setShowAnswer(false);
      setQuestionStartTime(new Date());
      setQuestionCountdown(SUGGESTED_TIME_PER_QUESTION);
    }
  };
  
  const toggleBookmark = () => {
    const newBookmarked = new Set(bookmarkedQuestions);
    if (newBookmarked.has(currentQuestion.id)) {
      newBookmarked.delete(currentQuestion.id);
    } else {
      newBookmarked.add(currentQuestion.id);
    }
    setBookmarkedQuestions(newBookmarked);
  };
  
  const askForHint = () => {
    const hintMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'ai',
      content: `Here's a hint for this question: Focus on the key mathematical operation needed. For "${currentQuestion.question}", think about the step-by-step process to isolate the variable.`,
      timestamp: new Date()
    };
    setChatMessages([...chatMessages, hintMessage]);
  };
  
  const explainQuestion = () => {
    const explanationMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'ai',
      content: `Let me explain this question: "${currentQuestion.question}"\n\nThis question tests your understanding of ${currentQuestion.subject} concepts. The key is to identify what mathematical operation or principle applies here.`,
      timestamp: new Date()
    };
    setChatMessages([...chatMessages, explanationMessage]);
  };
  
  const showSimilarExample = () => {
    const newQuestion = generateSimilarQuestion(similarQuestions.length);
    setSimilarQuestions(prev => [...prev, newQuestion]);
    setShowSimilarQuestion(true);
    setSimilarQuestionsSource(currentQuestionIndex);
    setSimilarCountdowns(prev => new Map(prev.set(newQuestion.id, SUGGESTED_TIME_PER_QUESTION)));
  };

  const addAnotherExample = () => {
    const newQuestion = generateSimilarQuestion(similarQuestions.length);
    setSimilarQuestions(prev => [...prev, newQuestion]);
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

  // Report question functionality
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
  };;
  
  const sendChatMessage = () => {
    if (chatInput.trim()) {
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'user',
        content: chatInput,
        timestamp: new Date()
      };
      
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: `I understand you're asking about "${chatInput}". Let me help you with that concept. This relates to the fundamental principles we're working with in this lesson.`,
        timestamp: new Date()
      };
      
      setChatMessages([...chatMessages, userMessage, aiResponse]);
      setChatInput("");
    }
  };

  if (!lesson) {
    return (
      <div className="min-h-screen bg-edu-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-edu-gray-800 mb-4">Lesson not found</h1>
            <Link to="/lectures">
              <Button>Back to Lectures</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Lesson Header */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-edu-gray-800 mb-2">{lesson.title}</h1>
                <p className="text-edu-gray-600">{lesson.subject} • {lesson.duration}</p>
              </div>
              <Link to="/lectures">
                <Button variant="outline">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Back to Lectures
                </Button>
              </Link>
            </div>
          </div>

          {/* Tabs for Lecture Notes and Practice */}
          <Tabs defaultValue="lecture" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="lecture" className="flex items-center space-x-2">
                <FileText className="w-4 h-4" />
                <span>Lecture Notes</span>
              </TabsTrigger>
              <TabsTrigger value="practice" className="flex items-center space-x-2">
                <Calculator className="w-4 h-4" />
                <span>Practice Questions</span>
              </TabsTrigger>
            </TabsList>
            
            {/* Lecture Notes Tab */}
            <TabsContent value="lecture" className="space-y-6">
              {/* Lesson Notes */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BookOpen className="w-5 h-5" />
                    <span>Lesson Notes</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none">
                  <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                    {lesson.content}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Practice Questions Tab */}
            <TabsContent value="practice" className="space-y-6">
              {!practiceStarted ? (
                /* Practice Setup Screen */
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Target className="w-5 h-5" />
                      <span>Practice Questions</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">Ready to practice? You'll work through {totalQuestions} questions one at a time with AI assistance.</p>
                    <Button 
                      onClick={() => {
                        setPracticeStarted(true);
                        setIsTimerRunning(true);
                        setQuestionStartTime(new Date());
                        setQuestionCountdown(SUGGESTED_TIME_PER_QUESTION);
                      }}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-3"
                    >
                      <Play className="w-5 h-5 mr-2" />
                      Start Practice Session ({totalQuestions} questions)
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                /* Practice Session Screen - Matching Practice Page Layout */
                <div>
                  {/* Header - Matching Practice Page */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between">
                      <h1 className="text-3xl font-bold text-gray-900">Practice Questions</h1>
                      <div className="flex items-center space-x-4">
                        <Badge variant="outline">
                          Question {currentQuestionIndex + 1} of {totalQuestions}
                        </Badge>
                        <Badge variant="outline">
                          <Clock className="w-4 h-4 mr-1" />
                          {formatTime(timeSpent)}
                        </Badge>
                      </div>
                    </div>
                    <Progress value={((currentQuestionIndex + 1) / totalQuestions) * 100} className="mt-4 [&>div]:bg-blue-600" />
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
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={toggleBookmark}
                                className={bookmarkedQuestions.has(currentQuestion.id) ? 'text-yellow-600' : ''}
                                data-testid="button-save-question"
                              >
                                {bookmarkedQuestions.has(currentQuestion.id) ? (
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
                          <div className="flex items-center justify-between space-x-3">
                            <Button variant="outline" onClick={askForHint} disabled={showAnswer} className="flex-1">
                              <Lightbulb className="w-4 h-4 mr-2" />
                              Ask for Hint
                            </Button>
                            <Button variant="outline" onClick={explainQuestion} disabled={showAnswer} className="flex-1">
                              <HelpCircle className="w-4 h-4 mr-2" />
                              Explain Question
                            </Button>
                            <Button variant="outline" onClick={showSimilarExample} disabled={showAnswer} className="flex-1">
                              <BookOpenCheck className="w-4 h-4 mr-2" />
                              Similar Example
                            </Button>
                            {!showAnswer && (
                              <Button
                                onClick={submitAnswer}
                                disabled={selectedAnswer === null}
                                className="bg-blue-600 hover:bg-blue-700 flex-1"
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
                                disabled={currentQuestionIndex === totalQuestions - 1}
                              >
                                Next
                                <ChevronRight className="w-4 h-4 ml-2" />
                              </Button>
                            </div>
                          )}
                        </div>
                        </CardContent>
                      </Card>

                      {/* Similar Questions Section */}
                      {showSimilarQuestion && similarQuestions.length > 0 && (
                        <div className="mt-6 space-y-4">
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-gray-900">Similar Practice Questions</h3>
                            <Button onClick={addAnotherExample} variant="outline" size="sm">
                              <Plus className="w-4 h-4 mr-2" />
                              Add Another Example
                            </Button>
                          </div>
                          
                          {similarQuestions.map((question, index) => (
                            <Card key={question.id} className="border-blue-200">
                              <CardHeader className="pb-3">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <Badge variant="outline" className="text-blue-600 border-blue-300">
                                      Similar Question {index + 1}
                                    </Badge>
                                    <div className={`flex items-center text-xs px-2 py-1 rounded-full border ${
                                      (similarCountdowns.get(question.id) || 0) <= 30 
                                        ? 'bg-red-50 border-red-200 text-red-700' 
                                        : (similarCountdowns.get(question.id) || 0) <= 60
                                          ? 'bg-yellow-50 border-yellow-200 text-yellow-700'
                                          : 'bg-blue-50 border-blue-200 text-blue-700'
                                    }`}>
                                      <Clock className="w-3 h-3 mr-1" />
                                      {Math.floor((similarCountdowns.get(question.id) || 0) / 60)}:{((similarCountdowns.get(question.id) || 0) % 60).toString().padStart(2, '0')}
                                    </div>
                                  </div>
                                  <Button variant="ghost" size="sm" onClick={() => {
                                    setSimilarQuestions(prev => prev.filter(q => q.id !== question.id));
                                    setSimilarCountdowns(prev => {
                                      const newMap = new Map(prev);
                                      newMap.delete(question.id);
                                      return newMap;
                                    });
                                  }}>
                                    <Flag className="w-4 h-4 mr-2" />
                                    Report
                                  </Button>
                                </div>
                              </CardHeader>
                              <CardContent className="space-y-4">
                                <div className="font-medium text-gray-900">{question.question}</div>
                                
                                <div className="space-y-2">
                                  {question.options.map((option, optionIndex) => (
                                    <button
                                      key={optionIndex}
                                      onClick={() => selectSimilarAnswer(question.id, optionIndex)}
                                      disabled={similarSubmitted.has(question.id)}
                                      className={`w-full p-3 text-left border-2 rounded-lg transition-all ${
                                        similarAnswers.get(question.id) === optionIndex
                                          ? similarSubmitted.has(question.id)
                                            ? optionIndex === question.correctAnswer
                                              ? 'border-green-500 bg-green-50'
                                              : 'border-red-500 bg-red-50'
                                            : 'border-blue-500 bg-blue-50'
                                          : 'border-gray-300 hover:border-gray-400'
                                      } ${
                                        similarSubmitted.has(question.id) && optionIndex === question.correctAnswer
                                          ? 'border-green-500 bg-green-50'
                                          : ''
                                      }`}
                                    >
                                      <div className="flex items-center space-x-3">
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs font-medium ${
                                          similarAnswers.get(question.id) === optionIndex
                                            ? similarSubmitted.has(question.id)
                                              ? optionIndex === question.correctAnswer
                                                ? 'border-green-500 bg-green-500 text-white'
                                                : 'border-red-500 bg-red-500 text-white'
                                              : 'border-blue-500 bg-blue-500 text-white'
                                            : 'border-gray-400'
                                        } ${
                                          similarSubmitted.has(question.id) && optionIndex === question.correctAnswer
                                            ? 'border-green-500 bg-green-500 text-white'
                                            : ''
                                        }`}>
                                          {String.fromCharCode(65 + optionIndex)}
                                        </div>
                                        <span className="text-sm">{option}</span>
                                      </div>
                                    </button>
                                  ))}
                                </div>

                                {!similarSubmitted.has(question.id) && (
                                  <Button
                                    onClick={() => submitSimilarAnswer(question.id)}
                                    disabled={!similarAnswers.has(question.id)}
                                    className="w-full bg-blue-600 hover:bg-blue-700"
                                    size="sm"
                                  >
                                    Submit Answer
                                  </Button>
                                )}

                                {similarSubmitted.has(question.id) && (
                                  <div className={`p-3 rounded-lg border text-sm ${
                                    similarAnswers.get(question.id) === question.correctAnswer
                                      ? 'bg-green-50 border-green-200'
                                      : 'bg-red-50 border-red-200'
                                  }`}>
                                    <div className="flex items-center mb-1">
                                      <span className="font-medium">
                                        {similarAnswers.get(question.id) === question.correctAnswer ? '✅ Correct!' : '❌ Incorrect'}
                                      </span>
                                    </div>
                                    <p className="text-gray-700">{question.explanation}</p>
                                  </div>
                                )}
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Floating AI Chatbot */}
                    <div className="fixed right-4 top-1/2 transform -translate-y-1/2 w-80 z-50">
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
                            onClick={() => setShowChatbot(!showChatbot)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            {showChatbot ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                          </Button>
                        </div>
                      </CardHeader>
                      
                      {showChatbot && (
                        <CardContent className="flex flex-col" style={{ height: '400px' }}>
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
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}