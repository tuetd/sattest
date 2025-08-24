import { useState } from "react";
import { useParams, Link } from "wouter";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ChevronLeft, 
  Play,
  BookOpen,
  Target,
  FileText,
  Calculator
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

export default function Lesson() {
  const { id } = useParams();
  const [selectedAnswers, setSelectedAnswers] = useState<{[key: string]: number}>({});
  const [showAnswers, setShowAnswers] = useState<{[key: string]: boolean}>({});
  
  // Use mock data since API lessons don't exist
  const lesson = mockLessons[id as keyof typeof mockLessons] || mockLessons["1"];
  
  const selectAnswer = (questionId: string, answerIndex: number) => {
    setSelectedAnswers({ ...selectedAnswers, [questionId]: answerIndex });
  };
  
  const submitAnswer = (questionId: string) => {
    setShowAnswers({ ...showAnswers, [questionId]: true });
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
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Target className="w-5 h-5" />
                    <span>Practice Questions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {mockPracticeQuestions.map((question, index) => (
                    <Card key={question.id} className="border-l-4 border-l-blue-600">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">Question {index + 1}</CardTitle>
                          <Badge className="bg-green-100 text-green-800">{question.difficulty}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-gray-800 font-medium">{question.question}</p>
                        
                        {/* Answer Options - Matching Practice Page Style */}
                        <div className="space-y-3">
                          {question.options.map((option, optionIndex) => (
                            <button
                              key={optionIndex}
                              onClick={() => selectAnswer(question.id, optionIndex)}
                              disabled={showAnswers[question.id]}
                              className={`w-full p-4 text-left border-2 rounded-lg transition-all ${
                                selectedAnswers[question.id] === optionIndex
                                  ? showAnswers[question.id]
                                    ? optionIndex === question.correctAnswer
                                      ? 'border-green-500 bg-green-50'
                                      : 'border-red-500 bg-red-50'
                                    : 'border-blue-500 bg-blue-50'
                                  : 'border-gray-300 hover:border-gray-400'
                              } ${
                                showAnswers[question.id] && optionIndex === question.correctAnswer
                                  ? 'border-green-500 bg-green-50'
                                  : ''
                              }`}
                            >
                              <div className="flex items-center space-x-3">
                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-medium ${
                                  selectedAnswers[question.id] === optionIndex
                                    ? showAnswers[question.id]
                                      ? optionIndex === question.correctAnswer
                                        ? 'border-green-500 bg-green-500 text-white'
                                        : 'border-red-500 bg-red-500 text-white'
                                      : 'border-blue-500 bg-blue-500 text-white'
                                    : 'border-gray-400'
                                } ${
                                  showAnswers[question.id] && optionIndex === question.correctAnswer
                                    ? 'border-green-500 bg-green-500 text-white'
                                    : ''
                                }`}>
                                  {String.fromCharCode(65 + optionIndex)}
                                </div>
                                <span>{option}</span>
                              </div>
                            </button>
                          ))}
                        </div>

                        {/* Submit Button - Matching Practice Page Style */}
                        {!showAnswers[question.id] && selectedAnswers[question.id] !== undefined && (
                          <Button
                            onClick={() => submitAnswer(question.id)}
                            disabled={selectedAnswers[question.id] === null}
                            className="bg-blue-600 hover:bg-blue-700"
                          >
                            Submit Answer
                          </Button>
                        )}

                        {/* Answer Explanation - Matching Practice Page Style */}
                        {showAnswers[question.id] && (
                          <div className={`p-4 rounded-lg border ${
                            selectedAnswers[question.id] === question.correctAnswer
                              ? 'bg-green-50 border-green-200'
                              : 'bg-red-50 border-red-200'
                          }`}>
                            <div className="flex items-center mb-2">
                              <span className="font-semibold">
                                {selectedAnswers[question.id] === question.correctAnswer ? '✅ Correct!' : '❌ Incorrect'}
                              </span>
                            </div>
                            <p className="text-gray-700">{question.explanation}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}