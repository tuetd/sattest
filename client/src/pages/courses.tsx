import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  BookOpen, 
  CheckCircle,
  Play,
  Lock,
  Filter,
  Trophy
} from "lucide-react";
import { Link } from "wouter";
import Footer from "@/components/footer";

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
  }
];

export default function Lectures() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(location.split('?')[1] || '');
  const subjectParam = searchParams.get('subject');
  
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
    if (lecture.completed) return { text: "Completed", color: "text-green-600 font-bold text-lg" };
    if (lecture.progress > 0) return { text: "In Progress", color: "text-blue-600 font-bold text-lg" };
    return { text: "Not Started", color: "text-gray-500 font-bold text-lg" };
  };

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-edu-gray-800 mb-4">Lectures</h1>
          <p className="text-xl text-edu-gray-600">Explore our comprehensive lecture library</p>
        </div>

        <div className="space-y-6">
            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Filter className="w-5 h-5" />
                  <span>Filters</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Search</label>
                    <Input
                      placeholder="Search lectures..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="h-9"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Subject</label>
                    <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                      <SelectTrigger className="h-9">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Subjects</SelectItem>
                        {subjects.map(subject => (
                          <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Unit</label>
                    <Select value={selectedUnit} onValueChange={setSelectedUnit}>
                      <SelectTrigger className="h-9">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Units</SelectItem>
                        {units.map(unit => (
                          <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Category</label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="h-9">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {categories.map(category => (
                          <SelectItem key={category} value={category}>{category}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Difficulty</label>
                    <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                      <SelectTrigger className="h-9">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Difficulties</SelectItem>
                        {difficulties.map(difficulty => (
                          <SelectItem key={difficulty} value={difficulty}>{difficulty}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Status</label>
                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                      <SelectTrigger className="h-9">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        {statuses.map(status => (
                          <SelectItem key={status} value={status}>{status}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Lecture Groups */}
            <div className="space-y-8">
              {Object.entries(groupedLectures).map(([unit, lectures]) => (
                <div key={unit}>
                  <h2 className="text-2xl font-bold text-edu-gray-800 mb-4 flex items-center">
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
                        <Card key={lecture.id} className={`transition-colors hover:bg-gray-50 flex flex-col h-full ${lecture.locked ? 'bg-gray-50 border-gray-300 opacity-75' : ''}`}>
                          <CardHeader className="flex-shrink-0">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <CardTitle className={`text-lg mb-2 ${lecture.locked ? 'text-gray-500' : 'text-edu-gray-800'}`}>{lecture.title}</CardTitle>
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
                                <Lock className="w-6 h-6 text-gray-500" />
                              )}
                            </div>
                          </CardHeader>
                          
                          <CardContent className="flex-1 flex flex-col">
                            <p className={`mb-4 flex-grow ${lecture.locked ? 'text-gray-400' : 'text-edu-gray-600'}`}>{lecture.description}</p>
                            
                            <div className="space-y-2 mt-auto">
                              {/* Progress */}
                              <div className="flex items-center justify-between text-sm mb-2">
                                <span className={status.color}>{status.text}</span>
                                <span className="text-edu-gray-500">{lecture.progress}%</span>
                              </div>
                              <Progress value={lecture.progress} className="h-2 [&>div]:bg-blue-600 mb-12" />
                              
                              {/* Action Button */}
                              <Link href={`/lessons/${lecture.id}`}>
                                <Button 
                                  className="w-full mt-5" 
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
                                      Restart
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
                  <h3 className="text-lg font-semibold text-edu-gray-800 mb-2">No lectures found</h3>
                  <p className="text-edu-gray-600">Try adjusting your filters or search terms</p>
                </CardContent>
              </Card>
                         )}
         </div>
      </div>
      
      <Footer />
    </div>
  );
}
