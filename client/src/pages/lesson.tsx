import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams, useLocation, Link } from "wouter";
import Navigation from "@/components/navigation";
import ProgressBar from "@/components/progress-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import { toast } from "@/hooks/use-toast";
import { 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle, 
  Play,
  Bookmark,
  Share,
  Clock,
  Lock
} from "lucide-react";
import type { LessonWithProgress, CourseWithSubject } from "@shared/schema";

export default function Lesson() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const [isCompleted, setIsCompleted] = useState(false);

  const { data: lesson, isLoading: lessonLoading } = useQuery<LessonWithProgress>({
    queryKey: ["/api/lessons", id],
  });

  const { data: course } = useQuery<CourseWithSubject>({
    queryKey: ["/api/courses", lesson?.courseId],
    enabled: !!lesson?.courseId,
  });

  const { data: lessons } = useQuery<LessonWithProgress[]>({
    queryKey: ["/api/courses", lesson?.courseId, "lessons"],
    enabled: !!lesson?.courseId,
  });

  const markCompleteMutation = useMutation({
    mutationFn: () => apiRequest("POST", `/api/lessons/${id}/complete`, {}),
    onSuccess: () => {
      setIsCompleted(true);
      toast({
        title: "Lesson Completed!",
        description: "Great job! You've completed this lesson.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/lessons", id] });
      queryClient.invalidateQueries({ queryKey: ["/api/courses", lesson?.courseId, "lessons"] });
      queryClient.invalidateQueries({ queryKey: ["/api/courses", lesson?.courseId] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to mark lesson as complete. Please try again.",
        variant: "destructive",
      });
    },
  });

  if (lessonLoading) {
    return (
      <div className="min-h-screen bg-edu-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3 mb-8"></div>
            <div className="aspect-video bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen bg-edu-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-edu-gray-800 mb-4">Lesson not found</h1>
            <Link to="/courses">
              <Button>Browse Courses</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentIndex = lessons?.findIndex(l => l.id === lesson.id) ?? -1;
  const previousLesson = currentIndex > 0 ? lessons?.[currentIndex - 1] : null;
  const nextLesson = currentIndex >= 0 && currentIndex < (lessons?.length ?? 0) - 1 ? lessons?.[currentIndex + 1] : null;
  const completedLessons = lessons?.filter(l => l.completed).length || 0;
  const totalLessons = lessons?.length || 0;
  const courseProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  const isLessonCompleted = lesson.completed || isCompleted;

  const handleMarkComplete = () => {
    markCompleteMutation.mutate();
  };

  const handleNext = () => {
    if (nextLesson) {
      setLocation(`/lessons/${nextLesson.id}`);
    }
  };

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:flex lg:space-x-8">
          {/* Main Content */}
          <div className="lg:w-2/3 space-y-6">
            {/* Lesson Header */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-edu-gray-800 mb-2">{lesson.title}</h1>
                  <p className="text-edu-gray-600">
                    {course?.title} • Lesson {currentIndex + 1} of {totalLessons}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <Bookmark className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Share className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <ProgressBar progress={courseProgress} className="mb-4" />
              <p className="text-sm text-edu-gray-600">
                {completedLessons} of {totalLessons} lessons completed
              </p>
            </div>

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

            {/* Lesson Content */}
            {lesson.content && (
              <Card>
                <CardHeader>
                  <CardTitle>Lesson Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-edu-gray-600">{lesson.content}</p>
                </CardContent>
              </Card>
            )}

            {/* Navigation */}
            <div className="flex justify-between items-center">
              {previousLesson ? (
                <Link to={`/lessons/${previousLesson.id}`}>
                  <Button variant="outline">
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                </Link>
              ) : (
                <Button variant="outline" disabled>
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
              )}

              <div className="flex space-x-2">
                {!isLessonCompleted && (
                  <Button 
                    onClick={handleMarkComplete}
                    disabled={markCompleteMutation.isPending}
                    className="bg-edu-blue hover:bg-blue-700"
                  >
                    {markCompleteMutation.isPending ? "Marking..." : "Mark Complete"}
                  </Button>
                )}
                
                <Link to={`/lessons/${lesson.id}/quiz`}>
                  <Button variant="outline">
                    Take Quiz
                  </Button>
                </Link>

                {nextLesson ? (
                  <Button 
                    onClick={handleNext}
                    className="bg-edu-green hover:bg-green-700"
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button 
                    onClick={() => setLocation(`/courses/${lesson.courseId}`)}
                    className="bg-edu-green hover:bg-green-700"
                  >
                    Course Complete
                    <CheckCircle className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3 mt-8 lg:mt-0">
            <Card>
              <CardHeader>
                <CardTitle>Course Content</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {lessons?.map((l, index) => (
                    <div
                      key={l.id}
                      className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                        l.id === lesson.id
                          ? 'bg-edu-light-blue border-2 border-edu-blue'
                          : l.completed 
                          ? 'bg-edu-light-green hover:bg-green-100 cursor-pointer' 
                          : index === 0 || lessons[index - 1]?.completed
                          ? 'bg-white hover:bg-gray-50 cursor-pointer' 
                          : 'bg-gray-50 opacity-60'
                      }`}
                    >
                      <div className="w-6 h-6 flex items-center justify-center">
                        {l.completed || (l.id === lesson.id && isLessonCompleted) ? (
                          <CheckCircle className="w-5 h-5 text-edu-success" />
                        ) : l.id === lesson.id ? (
                          <Play className="w-4 h-4 text-edu-blue" />
                        ) : index === 0 || lessons[index - 1]?.completed ? (
                          <div className="w-3 h-3 bg-edu-blue rounded-full" />
                        ) : (
                          <Lock className="w-4 h-4 text-edu-gray-600" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium truncate ${
                          l.id === lesson.id ? 'text-edu-blue' : 
                          l.completed ? 'text-edu-success' : 'text-edu-gray-800'
                        }`}>
                          {l.title}
                        </p>
                        <div className="flex items-center space-x-2 text-xs text-edu-gray-600">
                          <Clock className="w-3 h-3" />
                          <span>{l.duration}</span>
                        </div>
                      </div>
                      {l.id !== lesson.id && (index === 0 || lessons[index - 1]?.completed) && (
                        <Link to={`/lessons/${l.id}`}>
                          <Button size="sm" variant="ghost">
                            <Play className="w-3 h-3" />
                          </Button>
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
