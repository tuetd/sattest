import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ProgressBar from "./progress-bar";
import { Clock, Users, Award, Play, Target } from "lucide-react";
import type { CourseWithSubject } from "@shared/schema";

interface CourseCardProps {
  course: CourseWithSubject;
}

export default function CourseCard({ course }: CourseCardProps) {
  const isCompleted = course.progress === 100;
  const hasProgress = course.progress && course.progress > 0;

  return (
    <Card className="bg-white border border-edu-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
      {course.imageUrl && (
        <img 
          src={course.imageUrl} 
          alt={course.title}
          className="w-full h-48 object-cover"
        />
      )}
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-3">
          <Badge 
            variant="secondary" 
            className={`text-xs font-semibold px-3 py-1 ${
              course.subject.color === 'purple' ? 'bg-purple-100 text-purple-800' :
              course.subject.color === 'blue' ? 'bg-edu-light-blue text-edu-blue' :
              course.subject.color === 'green' ? 'bg-edu-light-green text-edu-green' :
              'bg-gray-100 text-gray-800'
            }`}
          >
            {course.subject.name}
          </Badge>
          <div className="flex items-center text-edu-gray-600">
            <Clock className="w-3 h-3 mr-1" />
            <span className="text-sm">{course.duration}</span>
          </div>
        </div>

        <h3 className="text-xl font-semibold text-edu-gray-800 mb-2 line-clamp-2">
          {course.title}
        </h3>
        <p className="text-edu-gray-600 text-sm mb-4 line-clamp-2">
          {course.description}
        </p>

        {hasProgress && (
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-edu-gray-600">Progress</span>
              <span className="text-sm text-edu-blue font-semibold">{course.progress}%</span>
            </div>
            <ProgressBar progress={course.progress} />
            <Button 
              variant="outline" 
              size="sm" 
              className="mt-3 text-xs w-full bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700"
              onClick={() => window.location.href = `/mock-tests?course=${course.subject.id}`}
            >
              <Target className="w-3 h-3 mr-1" />
              Retest My Level
            </Button>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 bg-edu-blue rounded-full border-2 border-white"></div>
              <div className="w-6 h-6 bg-edu-green rounded-full border-2 border-white"></div>
              <div className="w-6 h-6 bg-edu-warning rounded-full border-2 border-white"></div>
            </div>
            <span className="text-sm text-edu-gray-600">2.3k students</span>
          </div>
          
          <Link to={`/lectures?course=${course.id}&hideNavLectures=true`}>
            {isCompleted ? (
              <Button className="bg-edu-green hover:bg-green-700">
                <Award className="w-4 h-4 mr-2" />
                Certificate
              </Button>
            ) : hasProgress ? (
              <Button className="bg-edu-blue hover:bg-blue-700">
                <Play className="w-4 h-4 mr-2" />
                Continue
              </Button>
            ) : (
              <Button className="bg-edu-blue hover:bg-blue-700">
                Start Course
              </Button>
            )}
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
