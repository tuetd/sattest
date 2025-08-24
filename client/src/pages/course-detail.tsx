import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import Navigation from "@/components/navigation";
import ProgressBar from "@/components/progress-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  BookOpen, 
  Users, 
  Star, 
  Play, 
  CheckCircle, 
  Lock,
  Award,
  Target
} from "lucide-react";
import type { CourseWithSubject, LessonWithProgress } from "@shared/schema";

export default function CourseDetail() {
  const { id } = useParams();

  const { data: course, isLoading: courseLoading } = useQuery<CourseWithSubject>({
    queryKey: ["/api/courses", id],
  });

  const { data: lessons, isLoading: lessonsLoading } = useQuery<LessonWithProgress[]>({
    queryKey: ["/api/courses", id, "lessons"],
    enabled: !!id,
  });

  if (courseLoading || lessonsLoading) {
    return (
      <div className="min-h-screen bg-edu-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3 mb-8"></div>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="w-full h-64 bg-gray-200 rounded-lg"></div>
              </div>
              <div className="space-y-4">
                <div className="h-32 bg-gray-200 rounded-lg"></div>
                <div className="h-48 bg-gray-200 rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-edu-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-edu-gray-800 mb-4">Course not found</h1>
            <Link to="/courses">
              <Button>Browse Courses</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const completedLessons = lessons?.filter(lesson => lesson.completed).length || 0;
  const totalLessons = lessons?.length || 0;
  const progress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  const nextLesson = lessons?.find(lesson => !lesson.completed);

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Course Header */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Badge variant="secondary">{course.subject.name}</Badge>
                <Badge variant="outline">{course.level}</Badge>
              </div>
              <h1 className="text-3xl font-bold text-edu-gray-800 mb-4">{course.title}</h1>
              <p className="text-lg text-edu-gray-600 mb-6">{course.description}</p>
              <div className="flex items-center space-x-6 text-sm text-edu-gray-600">
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <BookOpen className="w-4 h-4" />
                  <span>{totalLessons} lessons</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span>2.3k students</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 fill-current text-yellow-400" />
                  <span>4.8 (324 reviews)</span>
                </div>
              </div>
            </div>

            {/* Course Image */}
            {course.imageUrl && (
              <div className="rounded-xl overflow-hidden">
                <img 
                  src={course.imageUrl} 
                  alt={course.title}
                  className="w-full h-64 object-cover"
                />
              </div>
            )}

            {/* What You'll Learn */}
            <Card>
              <CardHeader>
                <CardTitle>What You'll Learn</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-edu-green mt-0.5" />
                    <span>Fundamental concepts and best practices</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-edu-green mt-0.5" />
                    <span>Hands-on projects and real-world examples</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-edu-green mt-0.5" />
                    <span>Industry-standard tools and techniques</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-edu-green mt-0.5" />
                    <span>Problem-solving and critical thinking skills</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Practice Questions Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="w-5 h-5 text-edu-blue" />
                  <span>Practice Questions</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-edu-gray-600 text-sm">
                    Test your understanding with interactive practice questions designed for this course.
                  </p>
                  
                  {/* Sample Question Preview */}
                  <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                    <div className="flex items-center space-x-2 mb-3">
                      <Badge className="bg-green-100 text-green-800">Easy</Badge>
                      <Badge variant="outline">{course.subject.name}</Badge>
                      <Badge variant="outline">Fundamentals</Badge>
                    </div>
                    <h4 className="font-medium text-edu-gray-800 mb-3">
                      Sample Question: What is the result of 2x + 3 when x = 5?
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 border border-gray-300 rounded-full"></div>
                        <span className="text-sm">A) 10</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 border border-gray-300 rounded-full"></div>
                        <span className="text-sm">B) 13</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 border border-gray-300 rounded-full"></div>
                        <span className="text-sm">C) 15</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 border border-gray-300 rounded-full"></div>
                        <span className="text-sm">D) 8</span>
                      </div>
                    </div>
                  </div>

                  {/* Practice Stats Preview */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-3 bg-edu-blue-light rounded-lg">
                      <div className="text-lg font-bold text-edu-blue mb-1">25+</div>
                      <div className="text-xs text-edu-gray-600">Questions</div>
                    </div>
                    <div className="text-center p-3 bg-edu-green-light rounded-lg">
                      <div className="text-lg font-bold text-edu-green mb-1">3</div>
                      <div className="text-xs text-edu-gray-600">Difficulty Levels</div>
                    </div>
                    <div className="text-center p-3 bg-edu-purple-light rounded-lg">
                      <div className="text-lg font-bold text-edu-purple mb-1">AI</div>
                      <div className="text-xs text-edu-gray-600">Tutor Help</div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <Link to={`/practice?subject=${course.subject.id}`} className="flex-1">
                      <Button className="w-full bg-edu-blue hover:bg-blue-700">
                        <Play className="w-4 h-4 mr-2" />
                        Start Practice
                      </Button>
                    </Link>
                    <Link to={`/practice-enhanced?subject=${course.subject.id}`} className="flex-1">
                      <Button variant="outline" className="w-full border-edu-blue text-edu-blue hover:bg-edu-blue hover:text-white">
                        <Target className="w-4 h-4 mr-2" />
                        Enhanced Mode
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Course Progress
                  <span className="text-sm font-normal text-edu-blue">{progress}%</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <ProgressBar progress={progress} />
                  <p className="text-sm text-edu-gray-600">
                    {completedLessons} of {totalLessons} lessons completed
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full text-xs bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700"
                    onClick={() => window.location.href = `/mock-tests?course=${course.subject.id}`}
                  >
                    <Target className="w-3 h-3 mr-1" />
                    Retest My Level
                  </Button>
                </div>
                <div className="mt-3 space-y-2">
                  {nextLesson ? (
                    <>
                      <Link to={`/lectures?subject=${course.subject.id}`}>
                        <Button className="w-full bg-edu-blue hover:bg-blue-700">
                          <BookOpen className="w-4 h-4 mr-2" />
                          Continue Lecture
                        </Button>
                      </Link>
                      <Link to={`/practice?subject=${course.subject.id}`}>
                        <Button variant="outline" className="w-full border-edu-blue text-edu-blue hover:bg-edu-blue hover:text-white">
                          <Play className="w-4 h-4 mr-2" />
                          Practice Questions
                        </Button>
                      </Link>
                    </>
                  ) : progress === 100 ? (
                    <div className="text-center space-y-2">
                      <div className="text-edu-success font-semibold">Course Completed!</div>
                      <Button className="w-full bg-edu-green hover:bg-green-700">
                        <Award className="w-4 h-4 mr-2" />
                        Get Certificate
                      </Button>
                    </div>
                  ) : (
                    <>
                      <Link to={`/lectures?subject=${course.subject.id}`}>
                        <Button className="w-full bg-edu-blue hover:bg-blue-700">
                          <BookOpen className="w-4 h-4 mr-2" />
                          Start Lectures
                        </Button>
                      </Link>
                      <Link to={`/practice?subject=${course.subject.id}`}>
                        <Button variant="outline" className="w-full border-edu-blue text-edu-blue hover:bg-edu-blue hover:text-white">
                          <Play className="w-4 h-4 mr-2" />
                          Practice Questions
                        </Button>
                      </Link>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Course Content */}
            <Card>
              <CardHeader>
                <CardTitle>Course Content</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {lessons?.map((lesson, index) => (
                    <div
                      key={lesson.id}
                      className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                        lesson.completed 
                          ? 'bg-edu-green-light' 
                          : index === 0 || lessons[index - 1]?.completed
                          ? 'bg-white hover:bg-gray-50 cursor-pointer' 
                          : 'bg-gray-50 opacity-60'
                      }`}
                    >
                      <div className="w-6 h-6 flex items-center justify-center">
                        {lesson.completed ? (
                          <CheckCircle className="w-5 h-5 text-edu-success" />
                        ) : index === 0 || lessons[index - 1]?.completed ? (
                          <div className="w-3 h-3 bg-edu-blue rounded-full" />
                        ) : (
                          <Lock className="w-4 h-4 text-edu-gray-600" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium truncate ${
                          lesson.completed ? 'text-edu-success' : 'text-edu-gray-800'
                        }`}>
                          {lesson.title}
                        </p>
                        <p className="text-xs text-edu-gray-600">{lesson.duration}</p>
                      </div>
                      {(index === 0 || lessons[index - 1]?.completed) && !lesson.completed && (
                        <Link to={`/lessons/${lesson.id}`}>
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
