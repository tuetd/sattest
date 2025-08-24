import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import Login from "@/pages/login";
import Signup from "@/pages/signup";
import Courses from "@/pages/courses";
import CourseDetail from "@/pages/course-detail";
import Lesson from "@/pages/lesson";
import Quiz from "@/pages/quiz";
import Dashboard from "@/pages/dashboard";
import MockTests from "@/pages/mock-tests";
import Practice from "@/pages/practice-enhanced";
import Lectures from "@/pages/lectures-enhanced";
import Profile from "@/pages/profile";
import Milestones from "@/pages/milestones";
import TeacherDashboard from "@/pages/teacher-dashboard";
import TeacherClasses from "@/pages/teacher-classes";
import TeacherAssignments from "@/pages/teacher-assignments";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/home" component={Home} />
      <Route path="/landing" component={Landing} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/courses" component={Courses} />
      <Route path="/courses/:id" component={CourseDetail} />
      <Route path="/lessons/:id" component={Lesson} />
      <Route path="/lessons/:id/quiz" component={Quiz} />
      <Route path="/mock-tests" component={MockTests} />
      <Route path="/practice" component={Practice} />
      <Route path="/lectures" component={Lectures} />
      <Route path="/profile" component={Profile} />
      <Route path="/milestones" component={Milestones} />
      <Route path="/teacher" component={TeacherDashboard} />
      <Route path="/teacher/classes" component={TeacherClasses} />
      <Route path="/teacher/assignments" component={TeacherAssignments} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen flex flex-col">
          <Toaster />
          <Router />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
