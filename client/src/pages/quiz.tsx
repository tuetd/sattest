import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { apiRequest } from "@/lib/queryClient";
import { toast } from "@/hooks/use-toast";
import { 
  Clock, 
  Lightbulb, 
  CheckCircle, 
  XCircle,
  Award,
  RefreshCw
} from "lucide-react";
import type { Quiz, LessonWithProgress } from "@shared/schema";

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface QuizResult {
  score: number;
  results: {
    questionId: string;
    correct: boolean;
    correctAnswer: number;
    explanation: string;
  }[];
  passed: boolean;
}

export default function QuizPage() {
  const { id: lessonId } = useParams();
  const [, setLocation] = useLocation();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [quizResults, setQuizResults] = useState<QuizResult | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(300); // 5 minutes

  const { data: lesson } = useQuery<LessonWithProgress>({
    queryKey: ["/api/lessons", lessonId],
  });

  const { data: quiz, isLoading } = useQuery<Quiz>({
    queryKey: ["/api/lessons", lessonId, "quiz"],
    enabled: !!lessonId,
  });

  const submitQuizMutation = useMutation({
    mutationFn: (answers: number[]) => 
      apiRequest("POST", `/api/quizzes/${lessonId}/submit`, { answers }),
    onSuccess: (data) => {
      setQuizResults(data as QuizResult);
      setShowResults(true);
      if ((data as QuizResult).passed) {
        toast({
          title: "Quiz Passed!",
          description: `Great job! You scored ${(data as QuizResult).score}%`,
        });
      } else {
        toast({
          title: "Quiz Failed",
          description: `You scored ${(data as QuizResult).score}%. Try again to improve!`,
          variant: "destructive",
        });
      }
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit quiz. Please try again.",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-edu-gray-50">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-64 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="min-h-screen bg-edu-gray-50">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-edu-gray-800 mb-4">Quiz not found</h1>
            <p className="text-edu-gray-600 mb-4">This lesson doesn't have a quiz available.</p>
            <Button onClick={() => setLocation(`/lessons/${lessonId}`)}>
              Back to Lesson
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const questions = quiz.questions as QuizQuestion[];
  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...answers];
    newAnswers[currentQuestion] = selectedAnswer;
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(newAnswers[currentQuestion + 1] ?? null);
    } else {
      // Submit quiz
      submitQuizMutation.mutate(newAnswers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answers[currentQuestion - 1] ?? null);
    }
  };

  const handleRetake = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setShowResults(false);
    setQuizResults(null);
    setTimeRemaining(300);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (showResults && quizResults) {
    return (
      <div className="min-h-screen bg-edu-gray-50">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                {quizResults.passed ? (
                  <div className="w-16 h-16 bg-edu-success rounded-full flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                ) : (
                  <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
                    <XCircle className="w-8 h-8 text-white" />
                  </div>
                )}
              </div>
              <CardTitle className="text-2xl">
                {quizResults.passed ? "Quiz Passed!" : "Quiz Failed"}
              </CardTitle>
              <p className="text-lg text-edu-gray-600">
                Your Score: <span className="font-bold text-edu-blue">{quizResults.score}%</span>
              </p>
              {quizResults.passed ? (
                <Badge className="bg-edu-success">Passing Grade: 70%+</Badge>
              ) : (
                <Badge variant="destructive">Minimum Required: 70%</Badge>
              )}
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Review Your Answers</h3>
                {questions.map((question, index) => {
                  const result = quizResults.results[index];
                  const userAnswer = answers[index];
                  
                  return (
                    <div key={question.id} className="border border-edu-gray-100 rounded-lg p-4">
                      <div className="flex items-start space-x-3 mb-3">
                        {result.correct ? (
                          <CheckCircle className="w-5 h-5 text-edu-success mt-1" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500 mt-1" />
                        )}
                        <div className="flex-1">
                          <p className="font-medium text-edu-gray-800 mb-2">
                            {index + 1}. {question.question}
                          </p>
                          <div className="space-y-1 text-sm">
                            <p>
                              <span className="font-medium">Your answer:</span>{" "}
                              <span className={result.correct ? "text-edu-success" : "text-red-500"}>
                                {question.options[userAnswer]}
                              </span>
                            </p>
                            {!result.correct && (
                              <p>
                                <span className="font-medium">Correct answer:</span>{" "}
                                <span className="text-edu-success">
                                  {question.options[result.correctAnswer]}
                                </span>
                              </p>
                            )}
                            <p className="text-edu-gray-600">{result.explanation}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-center space-x-4">
                {!quizResults.passed && (
                  <Button onClick={handleRetake} className="bg-edu-blue hover:bg-blue-700">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Retake Quiz
                  </Button>
                )}
                <Button 
                  variant="outline" 
                  onClick={() => setLocation(`/lessons/${lessonId}`)}
                >
                  Back to Lesson
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-edu-gray-600">
                  Question {currentQuestion + 1} of {questions.length}
                </span>
                <Progress value={progress} className="w-32" />
              </div>
              <div className="flex items-center space-x-2 text-edu-gray-600">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">{formatTime(timeRemaining)}</span>
              </div>
            </div>
            <CardTitle className="text-xl">{quiz.title}</CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-edu-gray-800 mb-4">
                {currentQ.question}
              </h2>
              
              <div className="space-y-3">
                {currentQ.options.map((option, index) => (
                  <label
                    key={index}
                    className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedAnswer === index
                        ? 'border-edu-blue bg-edu-light-blue'
                        : 'border-edu-gray-100 hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="quiz-answer"
                      value={index}
                      checked={selectedAnswer === index}
                      onChange={() => handleAnswerSelect(index)}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 border-2 rounded-full mr-3 flex items-center justify-center ${
                      selectedAnswer === index ? 'border-edu-blue' : 'border-gray-300'
                    }`}>
                      {selectedAnswer === index && (
                        <div className="w-2 h-2 bg-edu-blue rounded-full" />
                      )}
                    </div>
                    <span className="text-edu-gray-800">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <Button variant="ghost">
                <Lightbulb className="w-4 h-4 mr-2" />
                Hint
              </Button>
              
              <div className="space-x-3">
                <Button 
                  variant="outline" 
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                >
                  Previous
                </Button>
                <Button 
                  onClick={handleNext}
                  disabled={selectedAnswer === null || submitQuizMutation.isPending}
                  className="bg-edu-blue hover:bg-blue-700"
                >
                  {submitQuizMutation.isPending 
                    ? "Submitting..." 
                    : currentQuestion === questions.length - 1 
                    ? "Submit Quiz" 
                    : "Next Question"
                  }
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
