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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  Plus,
  Settings,
  Mail,
  Link as LinkIcon,
  Upload,
  UserPlus,
  GraduationCap,
  Target,
  Calendar,
  BarChart3,
  ClipboardList,
  Edit,
  Trash2,
  Copy,
  CheckCircle,
  Clock,
  TrendingUp
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface ClassData {
  id: string;
  name: string;
  subject: string;
  grade: string;
  description: string;
  studentCount: number;
  inviteCode: string;
  createdAt: string;
  averageScore: number;
  completionRate: number;
  activeAssignments: number;
}

interface Student {
  id: string;
  name: string;
  email: string;
  joinedDate: string;
  lastActive: string;
  averageScore: number;
  assignmentsCompleted: number;
  totalAssignments: number;
  status: 'active' | 'inactive' | 'pending';
}

interface Assignment {
  id: string;
  title: string;
  type: 'practice' | 'quiz' | 'test';
  dueDate: string;
  completedBy: number;
  totalStudents: number;
  averageScore: number;
  status: 'active' | 'completed' | 'overdue';
}

export default function TeacherClasses() {
  const [selectedClass, setSelectedClass] = useState<string>('');
  const [showCreateClass, setShowCreateClass] = useState(false);
  const [showAddStudents, setShowAddStudents] = useState(false);
  const [newClass, setNewClass] = useState({
    name: '',
    subject: '',
    grade: '',
    description: ''
  });

  // Mock data for classes
  const classes: ClassData[] = [
    {
      id: 'class-1',
      name: 'Algebra 1 - Period 3',
      subject: 'algebra',
      grade: '9th',
      description: 'Introduction to algebraic concepts and linear equations',
      studentCount: 28,
      inviteCode: 'ALG1P3X7',
      createdAt: '2024-08-15',
      averageScore: 84,
      completionRate: 87,
      activeAssignments: 3
    },
    {
      id: 'class-2',
      name: 'SAT Prep - Morning',
      subject: 'sat-prep',
      grade: '11th-12th',
      description: 'Comprehensive SAT preparation focusing on math sections',
      studentCount: 22,
      inviteCode: 'SATMRN42',
      createdAt: '2024-08-20',
      averageScore: 79,
      completionRate: 91,
      activeAssignments: 2
    },
    {
      id: 'class-3',
      name: 'Geometry - Period 5',
      subject: 'geometry',
      grade: '10th',
      description: 'Geometric shapes, proofs, and spatial reasoning',
      studentCount: 31,
      inviteCode: 'GEOP5M9K',
      createdAt: '2024-08-18',
      averageScore: 77,
      completionRate: 73,
      activeAssignments: 4
    }
  ];

  // Mock students data for selected class
  const students: Student[] = [
    {
      id: 'student-1',
      name: 'Alex Rodriguez',
      email: 'alex.r@school.edu',
      joinedDate: '2024-08-25',
      lastActive: '2 hours ago',
      averageScore: 92,
      assignmentsCompleted: 12,
      totalAssignments: 14,
      status: 'active'
    },
    {
      id: 'student-2',
      name: 'Emma Martinez',
      email: 'emma.m@school.edu',
      joinedDate: '2024-08-23',
      lastActive: '1 day ago',
      averageScore: 78,
      assignmentsCompleted: 10,
      totalAssignments: 14,
      status: 'active'
    },
    {
      id: 'student-3',
      name: 'James Wilson',
      email: 'james.w@school.edu',
      joinedDate: '2024-08-26',
      lastActive: '5 days ago',
      averageScore: 65,
      assignmentsCompleted: 8,
      totalAssignments: 14,
      status: 'inactive'
    }
  ];

  // Mock assignments data
  const assignments: Assignment[] = [
    {
      id: 'assign-1',
      title: 'Linear Equations Practice',
      type: 'practice',
      dueDate: '2025-02-05',
      completedBy: 24,
      totalStudents: 28,
      averageScore: 87,
      status: 'active'
    },
    {
      id: 'assign-2',
      title: 'Quadratic Functions Quiz',
      type: 'quiz',
      dueDate: '2025-02-03',
      completedBy: 28,
      totalStudents: 28,
      averageScore: 82,
      status: 'completed'
    },
    {
      id: 'assign-3',
      title: 'Unit 2 Test',
      type: 'test',
      dueDate: '2025-01-30',
      completedBy: 26,
      totalStudents: 28,
      averageScore: 84,
      status: 'overdue'
    }
  ];

  const handleCreateClass = () => {
    if (!newClass.name || !newClass.subject || !newClass.grade) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Mock class creation
    toast({
      title: "Class Created",
      description: `${newClass.name} has been created successfully.`
    });
    
    setShowCreateClass(false);
    setNewClass({ name: '', subject: '', grade: '', description: '' });
  };

  const copyInviteCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({
      title: "Copied",
      description: "Invite code copied to clipboard!"
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAssignmentIcon = (type: string) => {
    switch (type) {
      case 'practice': return <ClipboardList className="w-4 h-4" />;
      case 'quiz': return <Target className="w-4 h-4" />;
      case 'test': return <GraduationCap className="w-4 h-4" />;
      default: return <ClipboardList className="w-4 h-4" />;
    }
  };

  const currentClass = classes.find(c => c.id === selectedClass) || classes[0];

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-edu-gray-800 mb-2">Classroom Management</h1>
              <p className="text-xl text-edu-gray-600">Manage your classes and students</p>
            </div>
            <Dialog open={showCreateClass} onOpenChange={setShowCreateClass}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Class
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Class</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="className">Class Name *</Label>
                    <Input 
                      id="className"
                      placeholder="e.g. Algebra 1 - Period 3"
                      value={newClass.name}
                      onChange={(e) => setNewClass(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="subject">Subject *</Label>
                    <Select value={newClass.subject} onValueChange={(value) => setNewClass(prev => ({ ...prev, subject: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="algebra">Algebra</SelectItem>
                        <SelectItem value="geometry">Geometry</SelectItem>
                        <SelectItem value="sat-prep">SAT Prep</SelectItem>
                        <SelectItem value="pre-calculus">Pre-Calculus</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="grade">Grade Level *</Label>
                    <Select value={newClass.grade} onValueChange={(value) => setNewClass(prev => ({ ...prev, grade: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select grade" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="9th">9th Grade</SelectItem>
                        <SelectItem value="10th">10th Grade</SelectItem>
                        <SelectItem value="11th">11th Grade</SelectItem>
                        <SelectItem value="12th">12th Grade</SelectItem>
                        <SelectItem value="mixed">Mixed Grades</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea 
                      id="description"
                      placeholder="Brief description of the class"
                      value={newClass.description}
                      onChange={(e) => setNewClass(prev => ({ ...prev, description: e.target.value }))}
                    />
                  </div>
                  <div className="flex space-x-2 pt-4">
                    <Button onClick={handleCreateClass} className="flex-1">Create Class</Button>
                    <Button variant="outline" onClick={() => setShowCreateClass(false)}>Cancel</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Class Sidebar */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Your Classes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {classes.map((classItem) => (
                  <div
                    key={classItem.id}
                    onClick={() => setSelectedClass(classItem.id)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedClass === classItem.id || (!selectedClass && classItem.id === classes[0].id)
                        ? 'bg-edu-blue text-white' 
                        : 'hover:bg-edu-gray-50'
                    }`}
                  >
                    <div className="font-semibold text-sm">{classItem.name}</div>
                    <div className={`text-xs ${
                      selectedClass === classItem.id || (!selectedClass && classItem.id === classes[0].id)
                        ? 'text-white/80' 
                        : 'text-edu-gray-600'
                    }`}>
                      {classItem.studentCount} students
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">{currentClass.name}</CardTitle>
                    <p className="text-edu-gray-600 mt-1">{currentClass.description}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge>{currentClass.subject}</Badge>
                    <Badge variant="outline">{currentClass.grade}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="overview" className="space-y-6">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="students">Students</TabsTrigger>
                    <TabsTrigger value="assignments">Assignments</TabsTrigger>
                    <TabsTrigger value="settings">Settings</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-6">
                    {/* Class Stats */}
                    <div className="grid grid-cols-4 gap-4">
                      <Card>
                        <CardContent className="p-4 text-center">
                          <div className="text-2xl font-bold text-edu-blue">{currentClass.studentCount}</div>
                          <div className="text-sm text-edu-gray-600">Students</div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <div className="text-2xl font-bold text-edu-green">{currentClass.averageScore}%</div>
                          <div className="text-sm text-edu-gray-600">Avg Score</div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <div className="text-2xl font-bold text-edu-purple">{currentClass.completionRate}%</div>
                          <div className="text-sm text-edu-gray-600">Completion</div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <div className="text-2xl font-bold text-edu-warning">{currentClass.activeAssignments}</div>
                          <div className="text-sm text-edu-gray-600">Active</div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Invite Students */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Invite Students</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center space-x-4 p-4 bg-edu-light-blue rounded-lg">
                            <LinkIcon className="w-6 h-6 text-edu-blue" />
                            <div className="flex-1">
                              <h4 className="font-semibold">Class Invite Code</h4>
                              <p className="text-sm text-edu-gray-600">Students can join using this code</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <code className="bg-white px-3 py-2 rounded font-mono">{currentClass.inviteCode}</code>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => copyInviteCode(currentClass.inviteCode)}
                              >
                                <Copy className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                          
                          <div className="grid md:grid-cols-2 gap-4">
                            <Button variant="outline" className="justify-start">
                              <Mail className="w-4 h-4 mr-2" />
                              Email Invitations
                            </Button>
                            <Button variant="outline" className="justify-start">
                              <Upload className="w-4 h-4 mr-2" />
                              Upload Student List
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="students" className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">Class Roster</h3>
                      <Button>
                        <UserPlus className="w-4 h-4 mr-2" />
                        Add Students
                      </Button>
                    </div>
                    
                    <div className="space-y-4">
                      {students.map((student) => (
                        <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-edu-blue rounded-full flex items-center justify-center">
                              <span className="text-white font-semibold">
                                {student.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div>
                              <h4 className="font-semibold">{student.name}</h4>
                              <p className="text-sm text-edu-gray-600">{student.email}</p>
                              <p className="text-xs text-edu-gray-500">
                                Joined {student.joinedDate} • Last active {student.lastActive}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-4">
                            <div className="text-right">
                              <div className="font-semibold">{student.averageScore}%</div>
                              <div className="text-sm text-edu-gray-600">
                                {student.assignmentsCompleted}/{student.totalAssignments} completed
                              </div>
                            </div>
                            <Badge className={getStatusColor(student.status)}>
                              {student.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="assignments" className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">Assignments</h3>
                      <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        Create Assignment
                      </Button>
                    </div>
                    
                    <div className="space-y-4">
                      {assignments.map((assignment) => (
                        <div key={assignment.id} className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              {getAssignmentIcon(assignment.type)}
                              <div>
                                <h4 className="font-semibold">{assignment.title}</h4>
                                <p className="text-sm text-edu-gray-600">Due {assignment.dueDate}</p>
                              </div>
                            </div>
                            <Badge className={getStatusColor(assignment.status)}>
                              {assignment.status}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="text-edu-gray-600">Completion:</span>
                              <div className="font-semibold">{assignment.completedBy}/{assignment.totalStudents}</div>
                            </div>
                            <div>
                              <span className="text-edu-gray-600">Average Score:</span>
                              <div className="font-semibold">{assignment.averageScore}%</div>
                            </div>
                            <div>
                              <span className="text-edu-gray-600">Type:</span>
                              <div className="font-semibold capitalize">{assignment.type}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="settings" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Class Settings</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label>Class Name</Label>
                          <Input value={currentClass.name} />
                        </div>
                        <div>
                          <Label>Description</Label>
                          <Textarea value={currentClass.description} />
                        </div>
                        <div className="flex space-x-2">
                          <Button>Save Changes</Button>
                          <Button variant="outline">Generate New Invite Code</Button>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card className="border-red-200">
                      <CardHeader>
                        <CardTitle className="text-red-600">Danger Zone</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold">Delete Class</h4>
                            <p className="text-sm text-edu-gray-600">This action cannot be undone</p>
                          </div>
                          <Button variant="destructive">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Class
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}