import { useState } from "react";
import { useParams, Link } from "wouter";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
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
  Flag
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
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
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
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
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

export default function Lesson() {
  const { id } = useParams();
  
  // Practice session state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<Set<string>>(new Set());
  const [practiceStarted, setPracticeStarted] = useState(false);
  
  // AI Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  
  // Use mock data since API lessons don't exist
  const lesson = mockLessons[id as keyof typeof mockLessons] || mockLessons["1"];
  
  const currentQuestion = mockPracticeQuestions[currentQuestionIndex];
  const totalQuestions = mockPracticeQuestions.length;
  const progress = ((currentQuestionIndex + (showAnswer ? 1 : 0)) / totalQuestions) * 100;
  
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
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowAnswer(false);
    }
  };
  
  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedAnswer(null);
      setShowAnswer(false);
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
    const exampleMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'ai',
      content: `Here's a similar example:\n\nIf we have 3x + 5 = 14, we would:\n1. Subtract 5 from both sides: 3x = 9\n2. Divide by 3: x = 3\n\nTry applying this same pattern to the current question!`,
      timestamp: new Date()
    };
    setChatMessages([...chatMessages, exampleMessage]);
  };
  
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
              {/* Video Player */}
              <Card>
                <CardContent className="p-0">
                  <div className="aspect-video bg-black relative rounded-lg overflow-hidden">
                    {lesson.videoUrl ? (
                      <iframe 
                        src={lesson.videoUrl}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-white">
                        <div className="text-center">
                          <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                          <p className="text-lg">Video: {lesson.title}</p>
                          <p className="text-sm opacity-75">Duration: {lesson.duration}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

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
                      onClick={() => setPracticeStarted(true)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-3"
                    >
                      <Play className="w-5 h-5 mr-2" />
                      Start Practice Session ({totalQuestions} questions)
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                /* Practice Session Screen - Matching Practice Page Layout */
                <div className="grid lg:grid-cols-4 gap-6">
                  {/* Main Question Area */}
                  <div className="lg:col-span-3 space-y-6">
                    {/* Progress Tracker */}
                    <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
                      <CardContent className="py-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="text-2xl font-bold">
                              {currentQuestionIndex + 1}/{totalQuestions}
                            </div>
                            <div>
                              <div className="text-sm opacity-90">Questions Completed</div>
                              <div className="text-xs opacity-75">
                                {totalQuestions - currentQuestionIndex - 1 > 0 
                                  ? `${totalQuestions - currentQuestionIndex - 1} more to complete`
                                  : 'Practice session complete! 🎉'
                                }
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-semibold">Practice Mode</div>
                            <div className="text-xs opacity-75">{lesson.subject}</div>
                          </div>
                        </div>
                        <Progress 
                          value={progress} 
                          className="mt-3 bg-white/20 [&>div]:bg-white"
                        />
                      </CardContent>
                    </Card>

                    {/* Question Card */}
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <Badge variant="outline" className="capitalize">
                              {currentQuestion.subject}
                            </Badge>
                            <Badge variant="secondary" className="capitalize">
                              {currentQuestion.difficulty}
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={toggleBookmark}
                              className={bookmarkedQuestions.has(currentQuestion.id) ? 'text-yellow-600' : ''}
                            >
                              {bookmarkedQuestions.has(currentQuestion.id) ? (
                                <BookmarkCheck className="w-4 h-4" />
                              ) : (
                                <Bookmark className="w-4 h-4" />
                              )}
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Flag className="w-4 h-4" />
                            </Button>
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
                  </div>

                  {/* AI Chatbot */}
                  <div className="lg:col-span-1">
                    <Card className="h-full flex flex-col" style={{ minHeight: '600px' }}>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg flex items-center">
                          <MessageCircle className="w-5 h-5 mr-2" />
                          AI Tutor
                        </CardTitle>
                      </CardHeader>
                      
                      <CardContent className="flex-1 flex flex-col min-h-0">
                        {/* Chat Messages */}
                        <ScrollArea className="flex-1 pr-4">
                          <div className="space-y-4">
                            {chatMessages.length === 0 ? (
                              <div className="text-center text-gray-500 py-8">
                                <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                <p className="text-sm">Ask me anything about this question!</p>
                              </div>
                            ) : (
                              chatMessages.map((message) => (
                                <div
                                  key={message.id}
                                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                  <div className={`max-w-[80%] p-3 rounded-lg ${
                                    message.type === 'user'
                                      ? 'bg-blue-600 text-white'
                                      : 'bg-gray-100 text-gray-800'
                                  }`}>
                                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </ScrollArea>

                        {/* Chat Input */}
                        <div className="mt-4 pt-4 border-t">
                          <div className="flex space-x-2">
                            <Input
                              value={chatInput}
                              onChange={(e) => setChatInput(e.target.value)}
                              placeholder="Ask a question..."
                              onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                              className="flex-1"
                            />
                            <Button
                              onClick={sendChatMessage}
                              disabled={!chatInput.trim()}
                              size="sm"
                              className="bg-blue-600 hover:bg-blue-700"
                            >
                              <Send className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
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