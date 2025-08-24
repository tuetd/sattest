import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import CourseCard from "@/components/course-card";
import type { CourseWithSubject } from "@shared/schema";
import Footer from "@/components/footer";

export default function Courses() {
  const { data: courses, isLoading } = useQuery<CourseWithSubject[]>({
    queryKey: ["/api/courses"],
  });



  return (
    <div className="min-h-screen bg-edu-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-edu-gray-800 mb-4">All Courses</h1>
          <p className="text-xl text-edu-gray-600">Discover our comprehensive course catalog</p>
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
            <h3 className="text-xl font-semibold text-edu-gray-800 mb-2">No courses available</h3>
            <p className="text-edu-gray-600">
              Check back later for new courses
            </p>
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
}
