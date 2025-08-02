import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation";
import CourseCard from "@/components/course-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Filter } from "lucide-react";
import type { Subject, CourseWithSubject } from "@shared/schema";

export default function Courses() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(location.split('?')[1]);
  const initialSubject = searchParams.get('subject') || '';
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState(initialSubject);

  const { data: subjects } = useQuery<Subject[]>({
    queryKey: ["/api/subjects"],
  });

  const { data: courses, isLoading } = useQuery<CourseWithSubject[]>({
    queryKey: ["/api/courses", { subject: selectedSubject, search: searchQuery }],
    queryFn: ({ queryKey }) => {
      const [, params] = queryKey;
      const { subject, search } = params as { subject: string; search: string };
      const url = new URL("/api/courses", window.location.origin);
      if (subject) url.searchParams.set("subject", subject);
      if (search) url.searchParams.set("search", search);
      return fetch(url.toString()).then(res => res.json());
    },
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search is handled by the query key change
  };

  const clearFilters = () => {
    setSelectedSubject("");
    setSearchQuery("");
  };

  const activeFiltersCount = (selectedSubject ? 1 : 0) + (searchQuery ? 1 : 0);

  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-edu-gray-800 mb-4">All Courses</h1>
          <p className="text-xl text-edu-gray-600">Discover our comprehensive course catalog</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <form onSubmit={handleSearch} className="relative max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-edu-gray-600" />
            <Input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </form>

          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-sm font-medium text-edu-gray-600">Filter by subject:</span>
            <Button
              variant={selectedSubject === "" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedSubject("")}
              className={selectedSubject === "" ? "bg-edu-blue hover:bg-blue-700" : ""}
            >
              All Subjects
            </Button>
            {subjects?.map((subject) => (
              <Button
                key={subject.id}
                variant={selectedSubject === subject.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedSubject(subject.id)}
                className={selectedSubject === subject.id ? "bg-edu-blue hover:bg-blue-700" : ""}
              >
                {subject.name}
              </Button>
            ))}
            {activeFiltersCount > 0 && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear Filters ({activeFiltersCount})
              </Button>
            )}
          </div>
        </div>

        {/* Course Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl border border-edu-gray-100 p-6 animate-pulse">
                <div className="w-full h-48 bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : courses && courses.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-edu-gray-800 mb-2">No courses found</h3>
            <p className="text-edu-gray-600 mb-4">
              Try adjusting your search or filter criteria
            </p>
            <Button onClick={clearFilters} variant="outline">
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
