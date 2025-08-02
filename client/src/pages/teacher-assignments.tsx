import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
// import { Calendar } from "@/components/ui/calendar";
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { 
  Plus,
  Calendar as CalendarIcon,
  Clock,
  Target,
  Settings,
  Users,
  ClipboardList,
  GraduationCap,
  Calculator,
  Timer,
  Lock,
  BookOpen,
  BarChart3,
  Edit,
  Trash2,
  Copy,
  Send,
  CheckCircle
} from "lucide-react";
// import { format } from "date-fns";
import { toast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface AssignmentTemplate {
  id: string;
  title: string;
  subject: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questionCount: number;
  estimatedTime: number;
  description: string;
}

interface AssignmentSettings {
  title: string;
  description: string;
  subject: string;
  category: string;
  difficulty: string;
  questionCount: number;
  dueDate: Date | undefined;
  timeLimit: number;
  allowCalculator: boolean;
  shuffleQuestions: boolean;
  showResults: boolean;
  allowRetries: boolean;
  selectedClasses: string[];
}

export default function TeacherAssignments() {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [assignmentType, setAssignmentType] = useState<'practice' | 'quiz' | 'test'>('practice');
  const [settings, setSettings] = useState<AssignmentSettings>({
    title: '',
    description: '',
    subject: 'algebra',
    category: 'all',
    difficulty: 'medium',
    questionCount: 10,
    dueDate: undefined,
    timeLimit: 60,
    allowCalculator: true,
    shuffleQuestions: true,
    showResults: true,
    allowRetries: false,
    selectedClasses: []
  });

  // Mock data for assignment templates
  const templates: AssignmentTemplate[] = [
    {
      id: 'template-1',
      title: 'Linear Equations Fundamentals',
      subject: 'algebra',
      category: 'linear_equations',
      difficulty: 'easy',
      questionCount: 15,
      estimatedTime: 25,
      description: 'Basic linear equation solving and graphing'
    },
    {
      id: 'template-2',
      title: 'Quadratic Functions Quiz',
      subject: 'algebra',
      category: 'quadratics',
      difficulty: 'medium',
      questionCount: 12,
      estimatedTime: 30,
      description: 'Solving quadratic equations and graphing parabolas'
    },
    {
      id: 'template-3',
      title: 'Geometry Basics Assessment',
      subject: 'geometry',
      category: 'area_perimeter',
      difficulty: 'easy',
      questionCount: 20,
      estimatedTime: 35,
      description: 'Area, perimeter, and basic geometric shapes'
    },
    {
      id: 'template-4',
      title: 'SAT Math Practice Test',
      subject: 'sat-prep',
      category: 'all',
      difficulty: 'hard',
      questionCount: 40,
      estimatedTime: 60,
      description: 'Full-length SAT math section practice'
    }
  ];

  // Mock classes data
  const classes = [
    { id: 'class-1', name: 'Algebra 1 - Period 3', studentCount: 28 },
    { id: 'class-2', name: 'SAT Prep - Morning', studentCount: 22 },
    { id: 'class-3', name: 'Geometry - Period 5', studentCount: 31 },
    { id: 'class-4', name: 'Advanced Algebra', studentCount: 19 }
  ];

  const subjects = [
    { id: 'algebra', name: 'Algebra' },
    { id: 'geometry', name: 'Geometry' },
    { id: 'sat-prep', name: 'SAT Prep' }
  ];

  const categories = {
    algebra: [
      { id: 'all', name: 'All Topics' },
      { id: 'linear_equations', name: 'Linear Equations' },
      { id: 'quadratics', name: 'Quadratic Functions' },
      { id: 'polynomials', name: 'Polynomials' },
      { id: 'systems', name: 'Systems of Equations' }
    ],
    geometry: [
      { id: 'all', name: 'All Topics' },
      { id: 'area_perimeter', name: 'Area & Perimeter' },
      { id: 'angles', name: 'Angles' },
      { id: 'triangles', name: 'Triangles' },
      { id: 'circles', name: 'Circles' }
    ],
    'sat-prep': [
      { id: 'all', name: 'All Topics' },
      { id: 'algebra', name: 'Algebra' },
      { id: 'geometry', name: 'Geometry' },
      { id: 'data_analysis', name: 'Data Analysis' }
    ]
  };

  const handleCreateAssignment = () => {
    if (!settings.title || !settings.dueDate || settings.selectedClasses.length === 0) {
      toast({
        title: "Missing Information",
        description: "Please fill in title, due date, and select at least one class.",
        variant: "destructive"
      });
      return;
    }

    // Mock assignment creation
    toast({
      title: "Assignment Created",
      description: `${settings.title} has been assigned to ${settings.selectedClasses.length} class(es).`
    });
    
    setShowCreateDialog(false);
    // Reset form
    setSettings({
      title: '',
      description: '',
      subject: 'algebra',
      category: 'all',
      difficulty: 'medium',
      questionCount: 10,
      dueDate: undefined,
      timeLimit: 60,
      allowCalculator: true,
      shuffleQuestions: true,
      showResults: true,
      allowRetries: false,
      selectedClasses: []
    });
  };

  const useTemplate = (template: AssignmentTemplate) => {
    setSettings(prev => ({
      ...prev,
      title: template.title,
      description: template.description,
      subject: template.subject,
      category: template.category,
      difficulty: template.difficulty,
      questionCount: template.questionCount,
      timeLimit: template.estimatedTime
    }));
    
    toast({
      title: "Template Applied",
      description: `Settings updated with "${template.title}" template.`
    });
  };

  const toggleClass = (classId: string) => {
    setSettings(prev => ({
      ...prev,
      selectedClasses: prev.selectedClasses.includes(classId)
        ? prev.selectedClasses.filter(id => id !== classId)
        : [...prev.selectedClasses, classId]
    }));
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'practice': return <ClipboardList className="w-4 h-4" />;
      case 'quiz': return <Target className="w-4 h-4" />;
      case 'test': return <GraduationCap className="w-4 h-4" />;
      default: return <ClipboardList className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-edu-gray-800 mb-2">Create Assignment</h1>
              <p className="text-xl text-edu-gray-600">Design and assign practice sets, quizzes, and tests</p>
            </div>
            <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Assignment
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create New Assignment</DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                  {/* Assignment Type Selection */}
                  <div>
                    <Label>Assignment Type</Label>
                    <div className="grid grid-cols-3 gap-3 mt-2">
                      {(['practice', 'quiz', 'test'] as const).map((type) => (
                        <div
                          key={type}
                          onClick={() => setAssignmentType(type)}
                          className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                            assignmentType === type ? 'border-edu-blue bg-edu-light-blue' : 'border-gray-200'
                          }`}
                        >
                          <div className="flex items-center space-x-2">
                            {getTypeIcon(type)}
                            <span className="font-semibold capitalize">{type}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Basic Information */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="title">Title *</Label>
                      <Input 
                        id="title"
                        placeholder="e.g. Linear Equations Quiz"
                        value={settings.title}
                        onChange={(e) => setSettings(prev => ({ ...prev, title: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="dueDate">Due Date *</Label>
                      <Input 
                        type="date"
                        value={settings.dueDate ? settings.dueDate.toISOString().split('T')[0] : ''}
                        onChange={(e) => setSettings(prev => ({ ...prev, dueDate: e.target.value ? new Date(e.target.value) : undefined }))}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea 
                      id="description"
                      placeholder="Brief description of the assignment"
                      value={settings.description}
                      onChange={(e) => setSettings(prev => ({ ...prev, description: e.target.value }))}
                    />
                  </div>

                  {/* Content Settings */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Subject</Label>
                      <Select 
                        value={settings.subject} 
                        onValueChange={(value) => setSettings(prev => ({ ...prev, subject: value, category: 'all' }))}
                      >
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
                      <Label>Category</Label>
                      <Select 
                        value={settings.category} 
                        onValueChange={(value) => setSettings(prev => ({ ...prev, category: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {categories[settings.subject as keyof typeof categories]?.map((category) => (
                            <SelectItem key={category.id} value={category.id}>
                              {category.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>Difficulty</Label>
                      <Select 
                        value={settings.difficulty} 
                        onValueChange={(value) => setSettings(prev => ({ ...prev, difficulty: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="easy">Easy</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="hard">Hard</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Questions</Label>
                      <Input 
                        type="number"
                        min="1"
                        max="50"
                        value={settings.questionCount}
                        onChange={(e) => setSettings(prev => ({ ...prev, questionCount: parseInt(e.target.value) || 10 }))}
                      />
                    </div>
                    <div>
                      <Label>Time Limit (minutes)</Label>
                      <Input 
                        type="number"
                        min="5"
                        max="180"
                        value={settings.timeLimit}
                        onChange={(e) => setSettings(prev => ({ ...prev, timeLimit: parseInt(e.target.value) || 60 }))}
                      />
                    </div>
                  </div>

                  {/* Advanced Settings */}
                  <div className="space-y-4">
                    <h4 className="font-semibold">Assignment Settings</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label>Allow Calculator</Label>
                          <p className="text-sm text-edu-gray-600">Students can use calculator</p>
                        </div>
                        <Switch 
                          checked={settings.allowCalculator}
                          onCheckedChange={(checked) => setSettings(prev => ({ ...prev, allowCalculator: checked }))}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label>Shuffle Questions</Label>
                          <p className="text-sm text-edu-gray-600">Randomize question order</p>
                        </div>
                        <Switch 
                          checked={settings.shuffleQuestions}
                          onCheckedChange={(checked) => setSettings(prev => ({ ...prev, shuffleQuestions: checked }))}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label>Show Results</Label>
                          <p className="text-sm text-edu-gray-600">Students see scores immediately</p>
                        </div>
                        <Switch 
                          checked={settings.showResults}
                          onCheckedChange={(checked) => setSettings(prev => ({ ...prev, showResults: checked }))}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label>Allow Retries</Label>
                          <p className="text-sm text-edu-gray-600">Students can retake assignment</p>
                        </div>
                        <Switch 
                          checked={settings.allowRetries}
                          onCheckedChange={(checked) => setSettings(prev => ({ ...prev, allowRetries: checked }))}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Class Selection */}
                  <div>
                    <Label>Assign to Classes *</Label>
                    <div className="grid grid-cols-2 gap-3 mt-2">
                      {classes.map((classItem) => (
                        <div
                          key={classItem.id}
                          onClick={() => toggleClass(classItem.id)}
                          className={`p-3 border-2 rounded-lg cursor-pointer transition-all ${
                            settings.selectedClasses.includes(classItem.id) 
                              ? 'border-edu-blue bg-edu-light-blue' 
                              : 'border-gray-200'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-semibold text-sm">{classItem.name}</h4>
                              <p className="text-xs text-edu-gray-600">{classItem.studentCount} students</p>
                            </div>
                            {settings.selectedClasses.includes(classItem.id) && (
                              <CheckCircle className="w-5 h-5 text-edu-blue" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-2 pt-4">
                    <Button onClick={handleCreateAssignment} className="flex-1">
                      <Send className="w-4 h-4 mr-2" />
                      Create & Assign
                    </Button>
                    <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Assignment Templates */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Assignment Templates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {templates.map((template) => (
                    <div key={template.id} className="p-4 border rounded-lg hover:bg-edu-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-edu-gray-800">{template.title}</h3>
                          <p className="text-sm text-edu-gray-600">{template.description}</p>
                        </div>
                        <Button 
                          size="sm"
                          onClick={() => useTemplate(template)}
                        >
                          Use Template
                        </Button>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm">
                        <Badge variant="outline">{template.subject}</Badge>
                        <Badge className={getDifficultyColor(template.difficulty)}>
                          {template.difficulty}
                        </Badge>
                        <div className="flex items-center space-x-1">
                          <ClipboardList className="w-4 h-4" />
                          <span>{template.questionCount} questions</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{template.estimatedTime} min</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <Target className="w-4 h-4 mr-2" />
                  Quick Quiz (10 questions)
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <ClipboardList className="w-4 h-4 mr-2" />
                  Practice Set (15 questions)
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <GraduationCap className="w-4 h-4 mr-2" />
                  Full Test (40 questions)
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Copy className="w-4 h-4 mr-2" />
                  Duplicate Last Assignment
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Assignment Tips</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-start space-x-2">
                  <Calculator className="w-4 h-4 mt-0.5 text-edu-blue" />
                  <div>
                    <p className="font-semibold">Calculator Settings</p>
                    <p className="text-edu-gray-600">Disable for mental math practice</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <Timer className="w-4 h-4 mt-0.5 text-edu-green" />
                  <div>
                    <p className="font-semibold">Time Limits</p>
                    <p className="text-edu-gray-600">Use 1-2 minutes per question</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <Lock className="w-4 h-4 mt-0.5 text-edu-warning" />
                  <div>
                    <p className="font-semibold">Security</p>
                    <p className="text-edu-gray-600">Shuffle questions to prevent cheating</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}