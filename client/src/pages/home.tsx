import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import CourseCard from "@/components/course-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  GraduationCap, 
  Calculator, 
  FlaskConical, 
  Code, 
  Languages, 
  TrendingUp, 
  Palette,
  Search,
  Play,
  Users,
  Award,
  BookOpen,
  Clock
} from "lucide-react";
import { Link } from "wouter";
import type { Subject, CourseWithSubject } from "@shared/schema";

const iconMap = {
  calculator: Calculator,
  flask: FlaskConical,
  code: Code,
  language: Languages,
  "chart-line": TrendingUp,
  "paint-brush": Palette,
};

const colorMap = {
  blue: "bg-edu-light-blue text-edu-blue",
  green: "bg-edu-light-green text-edu-green",
  purple: "bg-purple-100 text-purple-500",
  orange: "bg-orange-100 text-orange-500",
  red: "bg-red-100 text-red-500",
  indigo: "bg-indigo-100 text-indigo-500",
};

export default function Home() {
  const { data: subjects } = useQuery<Subject[]>({
    queryKey: ["/api/subjects"],
  });

  const { data: featuredCourses } = useQuery<CourseWithSubject[]>({
    queryKey: ["/api/courses"],
  });

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-edu-blue to-edu-green text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Learn Anything,<br />Anytime
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Master new skills with our comprehensive courses. Track your progress, earn achievements, and unlock your potential.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/courses">
                <Button size="lg" className="bg-white text-edu-blue hover:bg-gray-50">
                  Start Learning Today
                </Button>
              </Link>
              <Link to="/courses">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-edu-blue">
                  Browse Courses
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-edu-blue">150+</div>
              <div className="text-edu-gray-600">Courses Available</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-edu-green">50K+</div>
              <div className="text-edu-gray-600">Active Learners</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-edu-blue">95%</div>
              <div className="text-edu-gray-600">Completion Rate</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-edu-green">25K+</div>
              <div className="text-edu-gray-600">Certificates Earned</div>
            </div>
          </div>
        </div>
      </section>

      {/* Subject Categories */}
      <section className="py-16 bg-edu-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-edu-gray-800 mb-4">Explore Subjects</h2>
            <p className="text-xl text-edu-gray-600">Choose from our comprehensive range of subjects</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {subjects?.map((subject) => {
              const IconComponent = iconMap[subject.icon as keyof typeof iconMap] || BookOpen;
              const colorClass = colorMap[subject.color as keyof typeof colorMap] || "bg-gray-100 text-gray-500";
              
              return (
                <Link key={subject.id} to={`/courses?subject=${subject.id}`}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                    <CardContent className="p-6 text-center">
                      <div className={`w-16 h-16 ${colorClass} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                        <IconComponent className="w-8 h-8" />
                      </div>
                      <h3 className="font-semibold text-edu-gray-800 mb-2">{subject.name}</h3>
                      <p className="text-sm text-edu-gray-600">Available courses</p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-edu-gray-800 mb-4">Featured Courses</h2>
              <p className="text-xl text-edu-gray-600">Popular courses to accelerate your learning</p>
            </div>
            <Link to="/courses">
              <Button variant="ghost" className="text-edu-blue hover:text-edu-green">
                View All Courses →
              </Button>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses?.slice(0, 3).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-edu-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of learners who are already advancing their careers with EduTracker.
          </p>
          <Link to="/courses">
            <Button size="lg" className="bg-edu-blue hover:bg-blue-700">
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-edu-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-edu-blue rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">EduTracker</span>
              </div>
              <p className="text-gray-300 text-sm">
                Empowering learners worldwide with quality education and personalized learning experiences.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Courses</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><Link to="/courses?subject=math" className="hover:text-white transition-colors">Mathematics</Link></li>
                <li><Link to="/courses?subject=science" className="hover:text-white transition-colors">Science</Link></li>
                <li><Link to="/courses?subject=programming" className="hover:text-white transition-colors">Programming</Link></li>
                <li><Link to="/courses?subject=languages" className="hover:text-white transition-colors">Languages</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <span className="sr-only">Twitter</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-300 text-sm">&copy; 2024 EduTracker. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
