import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  BookOpen,
  Play,
  Clock,
  Users,
  Star,
  Search,
  Calculator,
  Triangle,
  Square,
  Circle,
  TrendingUp,
  Award,
  CheckCircle2,
  Target
} from "lucide-react";
import type { CourseWithSubject } from "@shared/schema";

export default function Lectures() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("algebra");

  const { data: courses, isLoading } = useQuery<CourseWithSubject[]>({
    queryKey: ["/api/courses"],
  });

  const filteredCourses = courses?.filter(course => 
    course.subject.id === selectedSubject &&
    (course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
     course.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const algebraTopics = [
    {
      id: "linear-equations",
      title: "Linear Equations",
      description: "Solve and graph linear equations in one and two variables",
      lessons: 8,
      duration: "4 hours",
      difficulty: "Beginner",
      icon: TrendingUp,
      color: "bg-blue-100 text-blue-600",
      topics: ["Basic Linear Equations", "Graphing Lines", "Slope-Intercept Form", "Systems of Equations"],
      completed: 6,
      rating: 4.8
    },
    {
      id: "quadratic-equations",
      title: "Quadratic Equations",
      description: "Master quadratic equations, factoring, and the quadratic formula",
      lessons: 12,
      duration: "6 hours",
      difficulty: "Intermediate",
      icon: Calculator,
      color: "bg-green-100 text-green-600",
      topics: ["Factoring", "Quadratic Formula", "Completing the Square", "Graphing Parabolas"],
      completed: 3,
      rating: 4.9
    },
    {
      id: "polynomials",
      title: "Polynomials",
      description: "Operations with polynomials, synthetic division, and polynomial functions",
      lessons: 10,
      duration: "5 hours",
      difficulty: "Intermediate",
      icon: BookOpen,
      color: "bg-purple-100 text-purple-600",
      topics: ["Polynomial Operations", "Long Division", "Factor Theorem", "Remainder Theorem"],
      completed: 0,
      rating: 4.7
    },
    {
      id: "rational-expressions",
      title: "Rational Expressions",
      description: "Simplifying, multiplying, and dividing rational expressions",
      lessons: 9,
      duration: "4.5 hours",
      difficulty: "Advanced",
      icon: Calculator,
      color: "bg-orange-100 text-orange-600",
      topics: ["Simplifying Rationals", "Operations", "Complex Fractions", "Rational Equations"],
      completed: 0,
      rating: 4.6
    }
  ];

  const geometryTopics = [
    {
      id: "basic-shapes",
      title: "Basic Shapes & Properties",
      description: "Understand fundamental geometric shapes and their properties",
      lessons: 6,
      duration: "3 hours",
      difficulty: "Beginner",
      icon: Square,
      color: "bg-blue-100 text-blue-600",
      topics: ["Points, Lines, Planes", "Angles", "Polygons", "Properties of Shapes"],
      completed: 4,
      rating: 4.7
    },
    {
      id: "triangles",
      title: "Triangles",
      description: "Triangle properties, congruence, similarity, and trigonometry basics",
      lessons: 14,
      duration: "7 hours",
      difficulty: "Intermediate",
      icon: Triangle,
      color: "bg-green-100 text-green-600",
      topics: ["Triangle Types", "Congruence", "Similarity", "Pythagorean Theorem"],
      completed: 8,
      rating: 4.9
    },
    {
      id: "circles",
      title: "Circles",
      description: "Circle properties, circumference, area, and arc measurements",
      lessons: 10,
      duration: "5 hours",
      difficulty: "Intermediate",
      icon: Circle,
      color: "bg-purple-100 text-purple-600",
      topics: ["Circle Basics", "Circumference & Area", "Arcs & Sectors", "Circle Theorems"],
      completed: 2,
      rating: 4.8
    },
    {
      id: "area-perimeter",
      title: "Area & Perimeter",
      description: "Calculate area and perimeter for various geometric shapes",
      lessons: 8,
      duration: "4 hours",
      difficulty: "Beginner",
      icon: Square,
      color: "bg-orange-100 text-orange-600",
      topics: ["Rectangle & Square", "Triangle Area", "Circle Area", "Composite Shapes"],
      completed: 5,
      rating: 4.6
    }
  ];

  const satTopics = [
    {
      id: "heart-of-algebra",
      title: "Heart of Algebra",
      description: "Linear equations, systems of equations, and inequalities",
      lessons: 12,
      duration: "6 hours",
      difficulty: "Intermediate",
      icon: Calculator,
      color: "bg-purple-100 text-purple-600",
      topics: ["Linear Equations", "Systems of Equations", "Linear Inequalities", "Functions"],
      completed: 3,
      rating: 4.8
    },
    {
      id: "problem-solving",
      title: "Problem Solving & Data Analysis",
      description: "Ratios, percentages, proportional relationships, and data interpretation",
      lessons: 14,
      duration: "7 hours",
      difficulty: "Intermediate",
      icon: TrendingUp,
      color: "bg-blue-100 text-blue-600",
      topics: ["Ratios & Proportions", "Percentages", "Data Analysis", "Statistics"],
      completed: 2,
      rating: 4.7
    },
    {
      id: "passport-advanced",
      title: "Passport to Advanced Math",
      description: "Complex equations, polynomials, and advanced algebraic concepts",
      lessons: 16,
      duration: "8 hours",
      difficulty: "Advanced",
      icon: Award,
      color: "bg-orange-100 text-orange-600",
      topics: ["Quadratics", "Exponentials", "Rational Functions", "Complex Numbers"],
      completed: 1,
      rating: 4.9
    },
    {
      id: "additional-topics",
      title: "Additional Topics in Math",
      description: "Geometry, trigonometry, and complex numbers",
      lessons: 10,
      duration: "5 hours",
      difficulty: "Advanced",
      icon: Target,
      color: "bg-green-100 text-green-600",
      topics: ["Coordinate Geometry", "Trigonometry", "Complex Numbers", "Volume & Area"],
      completed: 0,
      rating: 4.6
    }
  ];

  const currentTopics = selectedSubject === "algebra" ? algebraTopics : 
                       selectedSubject === "geometry" ? geometryTopics : satTopics;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-edu-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-64 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-edu-gray-800 mb-4">Lectures</h1>
          <p className="text-xl text-edu-gray-600">Comprehensive courses in Algebra, Geometry, and SAT Prep</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-edu-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 max-w-md"
            />
          </div>
        </div>

        {/* Subject Tabs */}
        <Tabs value={selectedSubject} onValueChange={setSelectedSubject} className="mb-8">
          <TabsList className="grid w-full max-w-lg mx-auto grid-cols-3">
            <TabsTrigger value="algebra" className="flex items-center space-x-2">
              <Calculator className="w-4 h-4" />
              <span>Algebra</span>
            </TabsTrigger>
            <TabsTrigger value="geometry" className="flex items-center space-x-2">
              <Triangle className="w-4 h-4" />
              <span>Geometry</span>
            </TabsTrigger>
            <TabsTrigger value="sat" className="flex items-center space-x-2">
              <Target className="w-4 h-4" />
              <span>SAT Prep</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value={selectedSubject} className="mt-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentTopics.map((topic) => {
                const IconComponent = topic.icon;
                const progressPercentage = Math.round((topic.completed / topic.lessons) * 100);
                
                return (
                  <Card key={topic.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <div className={`w-12 h-12 ${topic.color} rounded-lg flex items-center justify-center`}>
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="text-sm font-medium">{topic.rating}</span>
                        </div>
                      </div>
                      <CardTitle className="text-lg">{topic.title}</CardTitle>
                      <p className="text-sm text-edu-gray-600">{topic.description}</p>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="space-y-4">
                        {/* Course Info */}
                        <div className="flex items-center justify-between text-sm text-edu-gray-600">
                          <div className="flex items-center space-x-1">
                            <BookOpen className="w-4 h-4" />
                            <span>{topic.lessons} lessons</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{topic.duration}</span>
                          </div>
                        </div>

                        {/* Difficulty Badge */}
                        <div className="flex items-center justify-between">
                          <Badge 
                            variant={topic.difficulty === "Beginner" ? "secondary" : 
                                   topic.difficulty === "Intermediate" ? "default" : "destructive"}
                          >
                            {topic.difficulty}
                          </Badge>
                          <div className="text-sm text-edu-gray-600">
                            {topic.completed}/{topic.lessons} completed
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-edu-gray-600">Progress</span>
                            <span className="font-medium">{progressPercentage}%</span>
                          </div>
                          <div className="w-full bg-edu-gray-200 rounded-full h-2">
                            <div 
                              className="bg-edu-blue h-2 rounded-full transition-all"
                              style={{ width: `${progressPercentage}%` }}
                            />
                          </div>
                        </div>

                        {/* Topics Preview */}
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-edu-gray-800">Topics Covered:</h4>
                          <div className="space-y-1">
                            {topic.topics.slice(0, 3).map((topicName, index) => (
                              <div key={index} className="flex items-center space-x-2 text-sm text-edu-gray-600">
                                <CheckCircle2 className={`w-3 h-3 ${index < topic.completed/2 ? 'text-edu-green' : 'text-edu-gray-300'}`} />
                                <span>{topicName}</span>
                              </div>
                            ))}
                            {topic.topics.length > 3 && (
                              <div className="text-xs text-edu-gray-500">
                                +{topic.topics.length - 3} more topics
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Action Button */}
                        <Link to={`/course-detail/${topic.id}`}>
                          <Button className="w-full bg-edu-blue hover:bg-blue-700">
                            {topic.completed > 0 ? (
                              <>
                                <Play className="w-4 h-4 mr-2" />
                                Continue Learning
                              </>
                            ) : (
                              <>
                                <BookOpen className="w-4 h-4 mr-2" />
                                Start Course
                              </>
                            )}
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>

        {/* Stats Section */}
        <div className="mt-12 grid md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-edu-blue mb-2">24</div>
              <div className="text-sm text-edu-gray-600">Total Courses</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-edu-green mb-2">156</div>
              <div className="text-sm text-edu-gray-600">Total Lessons</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-purple-600 mb-2">78h</div>
              <div className="text-sm text-edu-gray-600">Total Duration</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-orange-600 mb-2">4.8</div>
              <div className="text-sm text-edu-gray-600">Average Rating</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}