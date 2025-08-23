import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  BookOpen, 
  Clock, 
  CheckCircle,
  Play,
  Lock,
  Filter,
  Star,
  BarChart3,
  Search,
  SortAsc,
  Calendar,
  Trophy
} from "lucide-react";
import { Link } from "wouter";

interface Lecture {
  id: string;
  title: string;
  description: string;
  duration: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  subject: string;
  unit: string;
  category: string;
  completed: boolean;
  locked: boolean;
  progress: number;
}

const mockLectures: Lecture[] = [
  // Unit 1: Algebra Fundamentals
  {
    id: "1",
    title: "Introduction to Linear Functions",
    description: "Learn the basics of linear functions and their graphs",
    duration: 15,
    difficulty: "Easy",
    subject: "Algebra",
    unit: "Unit 1: Algebra Fundamentals",
    category: "Linear Functions",
    completed: true,
    locked: false,
    progress: 100
  },
  {
    id: "2", 
    title: "Solving Linear Equations",
    description: "Master techniques for solving one-variable linear equations",
    duration: 20,
    difficulty: "Easy",
    subject: "Algebra",
    unit: "Unit 1: Algebra Fundamentals",
    category: "Linear Functions",
    completed: true,
    locked: false,
    progress: 100
  },
  {
    id: "3",
    title: "Graphing Linear Functions",
    description: "Understand how to graph linear functions and interpret slopes",
    duration: 25,
    difficulty: "Medium",
    subject: "Algebra",
    unit: "Unit 1: Algebra Fundamentals",
    category: "Linear Functions",
    completed: false,
    locked: false,
    progress: 65
  },
  {
    id: "4",
    title: "Systems of Linear Equations",
    description: "Learn to solve systems using substitution and elimination",
    duration: 30,
    difficulty: "Medium",
    subject: "Algebra",
    unit: "Unit 1: Algebra Fundamentals",
    category: "Linear Functions",
    completed: false,
    locked: false,
    progress: 0
  },
  
  // Unit 2: Advanced Algebra
  {
    id: "5",
    title: "Quadratic Functions Introduction",
    description: "Introduction to quadratic functions and their properties",
    duration: 22,
    difficulty: "Medium",
    subject: "Algebra",
    unit: "Unit 2: Advanced Algebra",
    category: "Quadratic Functions",
    completed: false,
    locked: false,
    progress: 0
  },
  {
    id: "6",
    title: "Solving Quadratic Equations",
    description: "Master factoring, completing the square, and quadratic formula",
    duration: 35,
    difficulty: "Hard",
    subject: "Algebra",
    unit: "Unit 2: Advanced Algebra",
    category: "Quadratic Functions",
    completed: false,
    locked: true,
    progress: 0
  },
  {
    id: "7",
    title: "Polynomial Operations",
    description: "Learn addition, subtraction, multiplication of polynomials",
    duration: 28,
    difficulty: "Hard",
    subject: "Algebra",
    unit: "Unit 2: Advanced Algebra",
    category: "Polynomials",
    completed: false,
    locked: true,
    progress: 0
  },

  // Unit 3: Geometry Basics
  {
    id: "8",
    title: "Points, Lines, and Planes",
    description: "Fundamental geometric concepts and definitions",
    duration: 18,
    difficulty: "Easy",
    subject: "Geometry",
    unit: "Unit 3: Geometry Basics",
    category: "Basic Concepts",
    completed: false,
    locked: false,
    progress: 0
  },
  {
    id: "9",
    title: "Angles and Angle Relationships",
    description: "Study different types of angles and their relationships",
    duration: 20,
    difficulty: "Easy",
    subject: "Geometry",
    unit: "Unit 3: Geometry Basics",
    category: "Basic Concepts",
    completed: false,
    locked: false,
    progress: 0
  },

  // Unit 4: Triangle Geometry
  {
    id: "10",
    title: "Triangle Classification",
    description: "Learn to classify triangles by sides and angles",
    duration: 16,
    difficulty: "Easy",
    subject: "Geometry",
    unit: "Unit 4: Triangle Geometry",
    category: "Triangle Properties",
    completed: false,
    locked: false,
    progress: 0
  },
  {
    id: "11",
    title: "Triangle Congruence Theorems",
    description: "Explore SSS, SAS, ASA, and AAS congruence theorems",
    duration: 30,
    difficulty: "Medium",
    subject: "Geometry",
    unit: "Unit 4: Triangle Geometry",
    category: "Triangle Properties",
    completed: false,
    locked: false,
    progress: 0
  },
  {
    id: "12",
    title: "Triangle Similarity",
    description: "Understanding similar triangles and proportional relationships",
    duration: 32,
    difficulty: "Hard",
    subject: "Geometry",
    unit: "Unit 4: Triangle Geometry",
    category: "Triangle Properties",
    completed: false,
    locked: true,
    progress: 0
  },

  // Unit 5: SAT Prep
  {
    id: "13",
    title: "SAT Math Strategy Overview",
    description: "Essential strategies for tackling SAT math questions",
    duration: 25,
    difficulty: "Easy",
    subject: "SAT Prep",
    unit: "Unit 5: SAT Math Preparation",
    category: "Test Strategy",
    completed: false,
    locked: false,
    progress: 0
  },
  {
    id: "14",
    title: "Heart of Algebra Review",
    description: "Review linear equations and systems for SAT",
    duration: 40,
    difficulty: "Medium",
    subject: "SAT Prep",
    unit: "Unit 5: SAT Math Preparation",
    category: "Content Review",
    completed: false,
    locked: false,
    progress: 0
  },
  {
    id: "15",
    title: "Problem Solving and Data Analysis",
    description: "Master ratios, percentages, and data interpretation",
    duration: 45,
    difficulty: "Hard",
    subject: "SAT Prep",
    unit: "Unit 5: SAT Math Preparation",
    category: "Content Review",
    completed: false,
    locked: true,
    progress: 0
  }
];

export default function Lectures() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [selectedUnit, setSelectedUnit] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [sortBy, setSortBy] = useState("unit");

  // Get unique values for filters
  const subjects = Array.from(new Set(mockLectures.map(l => l.subject)));
  const units = Array.from(new Set(mockLectures.map(l => l.unit)));
  const categories = Array.from(new Set(mockLectures.map(l => l.category)));
  const difficulties = ["Easy", "Medium", "Hard"];
  const statuses = ["Not Started", "In Progress", "Completed"];

  // Filter lectures
  const filteredLectures = mockLectures.filter(lecture => {
    const matchesSearch = lecture.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lecture.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === "all" || lecture.subject === selectedSubject;
    const matchesUnit = selectedUnit === "all" || lecture.unit === selectedUnit;
    const matchesCategory = selectedCategory === "all" || lecture.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "all" || lecture.difficulty === selectedDifficulty;
    
    let matchesStatus = true;
    if (selectedStatus === "Completed") matchesStatus = lecture.completed;
    else if (selectedStatus === "In Progress") matchesStatus = !lecture.completed && lecture.progress > 0;
    else if (selectedStatus === "Not Started") matchesStatus = !lecture.completed && lecture.progress === 0;

    return matchesSearch && matchesSubject && matchesUnit && matchesCategory && matchesDifficulty && matchesStatus;
  });

  // Sort lectures
  const sortedLectures = [...filteredLectures].sort((a, b) => {
    switch (sortBy) {
      case "unit":
        return a.unit.localeCompare(b.unit);
      case "category":
        return a.category.localeCompare(b.category);
      case "difficulty":
        const difficultyOrder = { "Easy": 1, "Medium": 2, "Hard": 3 };
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
      case "duration":
        return a.duration - b.duration;
      case "progress":
        return b.progress - a.progress;
      default:
        return a.unit.localeCompare(b.unit);
    }
  });

  // Group by unit for organized display
  const groupedLectures = sortedLectures.reduce((groups, lecture) => {
    const key = lecture.unit;
    if (!groups[key]) groups[key] = [];
    groups[key].push(lecture);
    return groups;
  }, {} as Record<string, Lecture[]>);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressStatus = (lecture: Lecture) => {
    if (lecture.completed) return { text: "Completed", color: "text-green-600" };
    if (lecture.progress > 0) return { text: "In Progress", color: "text-blue-600" };
    return { text: "Not Started", color: "text-gray-500" };
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Lectures</h1>
          <p className="text-lg text-gray-600">Comprehensive video lessons organized by units and categories</p>
        </div>

        {/* Smart Filters */}
        <div className="space-y-6 mb-8">
          {/* Quick Actions Bar */}
          <Card>
            <CardContent className="py-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-700">Quick Filters:</span>
                </div>
                <Button
                  variant={selectedStatus === "Not Started" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedStatus(selectedStatus === "Not Started" ? "all" : "Not Started")}
                  className="h-8"
                >
                  📚 Not Started ({mockLectures.filter(l => !l.completed && l.progress === 0).length})
                </Button>
                <Button
                  variant={selectedStatus === "In Progress" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedStatus(selectedStatus === "In Progress" ? "all" : "In Progress")}
                  className="h-8"
                >
                  ⏳ In Progress ({mockLectures.filter(l => !l.completed && l.progress > 0).length})
                </Button>
                <Button
                  variant={selectedStatus === "Completed" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedStatus(selectedStatus === "Completed" ? "all" : "Completed")}
                  className="h-8"
                >
                  ✅ Completed ({mockLectures.filter(l => l.completed).length})
                </Button>
                <Button
                  variant={selectedDifficulty === "Easy" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDifficulty(selectedDifficulty === "Easy" ? "all" : "Easy")}
                  className="h-8"
                >
                  🟢 Easy
                </Button>
                <Button
                  variant={selectedDifficulty === "Medium" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDifficulty(selectedDifficulty === "Medium" ? "all" : "Medium")}
                  className="h-8"
                >
                  🟡 Medium
                </Button>
                <Button
                  variant={selectedDifficulty === "Hard" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDifficulty(selectedDifficulty === "Hard" ? "all" : "Hard")}
                  className="h-8"
                >
                  🔴 Hard
                </Button>
                {(selectedStatus !== "all" || selectedDifficulty !== "all") && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedStatus("all");
                      setSelectedDifficulty("all");
                      setSelectedSubject("all");
                      setSelectedUnit("all");
                      setSelectedCategory("all");
                    }}
                    className="h-8 text-gray-500"
                  >
                    ✕ Clear All
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Advanced Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <Filter className="w-5 h-5 mr-2" />
                Advanced Filters & Search
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Search Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                    <Input
                      placeholder="Search by title, description, or keywords..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <SortAsc className="w-4 h-4 text-gray-500" />
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sort By" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="unit">📚 By Unit Order</SelectItem>
                        <SelectItem value="category">🏷️ By Category</SelectItem>
                        <SelectItem value="difficulty">⚡ By Difficulty</SelectItem>
                        <SelectItem value="duration">⏱️ By Duration (Short to Long)</SelectItem>
                        <SelectItem value="progress">📊 By Progress (High to Low)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Subject and Learning Path */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subject Area</label>
                    <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Subjects" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">🎯 All Subjects</SelectItem>
                        <SelectItem value="Algebra">🔢 Algebra ({mockLectures.filter(l => l.subject === "Algebra").length} lectures)</SelectItem>
                        <SelectItem value="Geometry">📐 Geometry ({mockLectures.filter(l => l.subject === "Geometry").length} lectures)</SelectItem>
                        <SelectItem value="SAT Prep">🎓 SAT Prep ({mockLectures.filter(l => l.subject === "SAT Prep").length} lectures)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Learning Unit</label>
                    <Select value={selectedUnit} onValueChange={setSelectedUnit}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Units" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">📖 All Units</SelectItem>
                        {units.map(unit => {
                          const unitCount = mockLectures.filter(l => l.unit === unit).length;
                          const unitIcon = unit.includes("Fundamentals") ? "🏗️" : 
                                          unit.includes("Advanced") ? "🚀" : 
                                          unit.includes("Basics") ? "📐" : 
                                          unit.includes("Triangle") ? "📐" : "🎯";
                          return (
                            <SelectItem key={unit} value={unit}>
                              {unitIcon} {unit} ({unitCount} lectures)
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Topic Category</label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">🏷️ All Categories</SelectItem>
                        {categories.map(category => {
                          const categoryCount = mockLectures.filter(l => l.category === category).length;
                          const categoryIcon = category.includes("Linear") ? "📈" : 
                                              category.includes("Quadratic") ? "⭕" : 
                                              category.includes("Basic") ? "🔤" : 
                                              category.includes("Triangle") ? "📐" : 
                                              category.includes("Strategy") ? "🎯" : "📚";
                          return (
                            <SelectItem key={category} value={category}>
                              {categoryIcon} {category} ({categoryCount} lectures)
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Duration and Progress Filters */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration Range</label>
                    <Select value={`${Math.min(...mockLectures.map(l => l.duration))}-${Math.max(...mockLectures.map(l => l.duration))}`} onValueChange={() => {}}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Durations" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">⏱️ All Durations</SelectItem>
                        <SelectItem value="short">⚡ Quick (15-20 min) ({mockLectures.filter(l => l.duration <= 20).length} lectures)</SelectItem>
                        <SelectItem value="medium">⏳ Medium (21-30 min) ({mockLectures.filter(l => l.duration > 20 && l.duration <= 30).length} lectures)</SelectItem>
                        <SelectItem value="long">🕐 Long (31+ min) ({mockLectures.filter(l => l.duration > 30).length} lectures)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Progress Status</label>
                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">📊 All Progress Levels</SelectItem>
                        <SelectItem value="Not Started">📚 Not Started ({mockLectures.filter(l => !l.completed && l.progress === 0).length} lectures)</SelectItem>
                        <SelectItem value="In Progress">⏳ In Progress ({mockLectures.filter(l => !l.completed && l.progress > 0).length} lectures)</SelectItem>
                        <SelectItem value="Completed">✅ Completed ({mockLectures.filter(l => l.completed).length} lectures)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Smart Results Summary */}
        <div className="mb-6">
          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {sortedLectures.length === 0 ? 'No lectures found' : 
                     sortedLectures.length === 1 ? '1 lecture found' : 
                     `${sortedLectures.length} lectures found`}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {selectedSubject !== "all" || selectedDifficulty !== "all" || selectedStatus !== "all" || searchTerm ? (
                      <span>
                        Filtered by: {[
                          selectedSubject !== "all" && `${selectedSubject}`,
                          selectedDifficulty !== "all" && `${selectedDifficulty} difficulty`,
                          selectedStatus !== "all" && selectedStatus,
                          searchTerm && `"${searchTerm}"`
                        ].filter(Boolean).join(", ")}
                      </span>
                    ) : (
                      `Total: ${mockLectures.length} lectures across ${units.length} units`
                    )}
                  </p>
                </div>
                {sortedLectures.length > 0 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-500">
                      Total duration: {Math.round(sortedLectures.reduce((sum, l) => sum + l.duration, 0) / 60 * 10) / 10} hours
                    </div>
                    <div className="text-sm text-gray-500">
                      Progress: {Math.round(sortedLectures.reduce((sum, l) => sum + l.progress, 0) / sortedLectures.length)}% average
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Lecture Groups */}
        <div className="space-y-8">
          {Object.entries(groupedLectures).map(([unit, lectures]) => (
            <div key={unit}>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                <BookOpen className="w-6 h-6 mr-2" />
                {unit}
                <Badge variant="outline" className="ml-3">
                  {lectures.length} lectures
                </Badge>
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {lectures.map((lecture) => {
                  const status = getProgressStatus(lecture);
                  
                  return (
                    <Card key={lecture.id} className={`hover:shadow-lg transition-shadow ${lecture.locked ? 'opacity-60' : ''}`}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-lg mb-2">{lecture.title}</CardTitle>
                            <Badge className={getDifficultyColor(lecture.difficulty)} variant="secondary">
                              {lecture.difficulty}
                            </Badge>
                            <Badge variant="outline" className="ml-2">
                              {lecture.category}
                            </Badge>
                          </div>
                          {lecture.completed && (
                            <CheckCircle className="w-6 h-6 text-green-500" />
                          )}
                          {lecture.locked && (
                            <Lock className="w-6 h-6 text-gray-400" />
                          )}
                        </div>
                      </CardHeader>
                      
                      <CardContent>
                        <p className="text-gray-600 mb-4">{lecture.description}</p>
                        
                        <div className="space-y-3">
                          {/* Duration */}
                          <div className="flex items-center text-sm text-gray-500">
                            <Clock className="w-4 h-4 mr-2" />
                            {lecture.duration} minutes
                          </div>
                          
                          {/* Progress */}
                          <div>
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span className={status.color}>{status.text}</span>
                              <span className="text-gray-500">{lecture.progress}%</span>
                            </div>
                            <Progress value={lecture.progress} className="h-2" />
                          </div>
                          
                          {/* Action Button */}
                          <Link href={`/lessons/${lecture.id}`}>
                            <Button 
                              className="w-full" 
                              disabled={lecture.locked}
                              variant={lecture.completed ? "outline" : "default"}
                            >
                              {lecture.locked ? (
                                <>
                                  <Lock className="w-4 h-4 mr-2" />
                                  Locked
                                </>
                              ) : lecture.completed ? (
                                <>
                                  <Trophy className="w-4 h-4 mr-2" />
                                  Review
                                </>
                              ) : lecture.progress > 0 ? (
                                <>
                                  <Play className="w-4 h-4 mr-2" />
                                  Continue
                                </>
                              ) : (
                                <>
                                  <Play className="w-4 h-4 mr-2" />
                                  Start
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
            </div>
          ))}
        </div>

        {/* No Results */}
        {sortedLectures.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No lectures found</h3>
              <p className="text-gray-600">Try adjusting your filters or search terms</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}