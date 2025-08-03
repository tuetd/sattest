import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { 
  GraduationCap, 
  Search, 
  Menu, 
  BookOpen, 
  BarChart3, 
  Target,
  Zap,
  User
} from "lucide-react";

export default function Navigation() {
  const [location, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/courses?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: BarChart3 },
    { path: "/courses", label: "Courses", icon: BookOpen },
    { path: "/lectures", label: "Lectures", icon: BookOpen },
    { path: "/mock-tests", label: "Mock Tests", icon: Target },
    { path: "/practice", label: "Practice", icon: Zap },
    { path: "/profile", label: "Profile", icon: User },
    { path: "/teacher", label: "Teacher Portal", icon: GraduationCap },
  ];

  return (
    <header className="bg-white dark:bg-card shadow-sm border-b border-edu-gray-100 dark:border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            {/* Logo */}
            <Link to="/">
              <div className="flex items-center space-x-2 cursor-pointer">
                <div className="w-8 h-8 bg-edu-blue rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-edu-gray-800 dark:text-foreground">EduTracker</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => {
                const isActive = location.startsWith(item.path);
                return (
                  <Link key={item.path} to={item.path}>
                    <Button
                      variant="ghost"
                      className={`font-medium transition-colors ${
                        isActive 
                          ? 'text-edu-blue bg-edu-light-blue dark:bg-edu-light-blue dark:text-edu-blue' 
                          : 'text-edu-gray-600 dark:text-muted-foreground hover:text-edu-blue dark:hover:text-edu-blue'
                      }`}
                    >
                      <item.icon className="w-4 h-4 mr-2" />
                      {item.label}
                    </Button>
                  </Link>
                );
              })}
              
              {/* Theme Toggle in Navigation */}
              <div className="ml-4 pl-4 border-l border-edu-gray-100 dark:border-border">
                <ThemeToggle />
              </div>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            {/* Search */}
            <form onSubmit={handleSearch} className="relative hidden sm:block">
              <Search className="absolute left-3 top-3 h-4 w-4 text-edu-gray-600" />
              <Input
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10 focus:ring-2 focus:ring-edu-blue focus:border-transparent dark:bg-input dark:border-border"
              />
            </form>

            {/* User Avatar */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-edu-green rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            </div>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {/* Mobile Search */}
                  <form onSubmit={handleSearch} className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-edu-gray-600 dark:text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search courses..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </form>

                  {/* Mobile Navigation */}
                  {navItems.map((item) => {
                    const isActive = location.startsWith(item.path);
                    return (
                      <Link key={item.path} to={item.path}>
                        <Button
                          variant="ghost"
                          className={`w-full justify-start font-medium transition-colors ${
                            isActive 
                              ? 'text-edu-blue bg-edu-light-blue' 
                              : 'text-edu-gray-600 hover:text-edu-blue'
                          }`}
                        >
                          <item.icon className="w-4 h-4 mr-2" />
                          {item.label}
                        </Button>
                      </Link>
                    );
                  })}
                  
                  {/* Mobile Theme Toggle */}
                  <div className="pt-4 border-t border-edu-gray-100 dark:border-border">
                    <div className="w-full">
                      <ThemeToggle />
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
