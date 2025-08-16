import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";
import { 
  GraduationCap, 
  Eye, 
  EyeOff, 
  Mail, 
  Lock,
  User,
  MapPin,
  School,
  IdCard,
  CheckCircle
} from "lucide-react";

const signupSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  middleInitial: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  gradeLevel: z.string().min(1, "Please select your grade level"),
  city: z.string().optional(),
  schoolName: z.string().optional(),
  address: z.string().min(1, "Address is required"),
  studentId: z.string().min(1, "Student ID is required"),
  agreeToTerms: z.boolean().refine(val => val === true, "You must agree to the Terms of Service")
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type SignupFormData = z.infer<typeof signupSchema>;

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema)
  });

  const gradeLevel = watch("gradeLevel");
  const agreeToTerms = watch("agreeToTerms");

  const onSubmit = async (data: SignupFormData) => {
    console.log("Signup data:", data);
    // Mock signup - redirect to home
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
    window.location.href = "/";
  };

  const gradeLevels = [
    { value: "7", label: "7th Grade" },
    { value: "8", label: "8th Grade" },
    { value: "9", label: "9th Grade" },
    { value: "10", label: "10th Grade" },
    { value: "11", label: "11th Grade" },
    { value: "12", label: "12th Grade" },
    { value: "college", label: "College" },
    { value: "working", label: "Student & Working" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-edu-light-blue via-white to-edu-light-green">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-edu-blue rounded-lg p-2">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-edu-gray-800">EduTracker</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              <Link to="/login">
                <Button variant="ghost" className="text-edu-gray-600 hover:text-edu-blue">
                  Log In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="flex min-h-screen">
        {/* Left Side - Welcome Section */}
        <div className="hidden lg:flex lg:w-2/5 bg-gradient-to-br from-edu-green to-edu-blue p-12 text-white">
          <div className="flex flex-col justify-center max-w-md mx-auto">
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-4">Join EduTracker!</h1>
              <p className="text-xl text-green-100">
                Start your personalized mathematics learning journey today
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-white/20 rounded-lg p-3 mt-1">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Free to Start</h3>
                  <p className="text-green-100">Begin with our free tier and upgrade as you progress</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-white/20 rounded-lg p-3 mt-1">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Personalized Learning Path</h3>
                  <p className="text-green-100">AI creates a custom study plan based on your grade level and goals</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-white/20 rounded-lg p-3 mt-1">
                  <School className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">School Integration</h3>
                  <p className="text-green-100">Connect with your school and teachers for seamless learning</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-white/10 rounded-lg backdrop-blur-sm">
              <p className="text-sm text-green-100 mb-2">🎯 Join 10,000+ Students</p>
              <blockquote className="text-white italic">
                "EduTracker made math fun and helped me understand concepts I struggled with for years!"
              </blockquote>
              <p className="text-sm text-green-200 mt-2">- Alex, 11th Grade</p>
            </div>
          </div>
        </div>

        {/* Right Side - Signup Form */}
        <div className="w-full lg:w-3/5 flex items-center justify-center p-8">
          <div className="w-full max-w-2xl">
            <Card className="shadow-xl border-0">
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl font-bold text-edu-gray-800 mb-2">
                  Create Your Account
                </CardTitle>
                <p className="text-edu-gray-600">
                  Fill in your details to get started with personalized learning
                </p>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Name Fields */}
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-sm font-medium text-edu-gray-700">
                        First Name *
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-edu-gray-400" />
                        <Input
                          id="firstName"
                          type="text"
                          placeholder="First name"
                          {...register("firstName")}
                          className="pl-10 h-12 border-gray-200 focus:border-edu-blue focus:ring-edu-blue"
                        />
                      </div>
                      {errors.firstName && (
                        <p className="text-sm text-red-600">{errors.firstName.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-sm font-medium text-edu-gray-700">
                        Last Name *
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-edu-gray-400" />
                        <Input
                          id="lastName"
                          type="text"
                          placeholder="Last name"
                          {...register("lastName")}
                          className="pl-10 h-12 border-gray-200 focus:border-edu-blue focus:ring-edu-blue"
                        />
                      </div>
                      {errors.lastName && (
                        <p className="text-sm text-red-600">{errors.lastName.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="middleInitial" className="text-sm font-medium text-edu-gray-700">
                        M.I. (Optional)
                      </Label>
                      <Input
                        id="middleInitial"
                        type="text"
                        placeholder="M"
                        maxLength={1}
                        {...register("middleInitial")}
                        className="h-12 border-gray-200 focus:border-edu-blue focus:ring-edu-blue text-center uppercase"
                        onChange={(e) => {
                          e.target.value = e.target.value.toUpperCase();
                        }}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-edu-gray-700">
                      Email Address *
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-edu-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        {...register("email")}
                        className="pl-10 h-12 border-gray-200 focus:border-edu-blue focus:ring-edu-blue"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-sm text-red-600">{errors.email.message}</p>
                    )}
                  </div>

                  {/* Password Fields */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-sm font-medium text-edu-gray-700">
                        Password *
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-edu-gray-400" />
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Create password"
                          {...register("password")}
                          className="pl-10 pr-10 h-12 border-gray-200 focus:border-edu-blue focus:ring-edu-blue"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-edu-gray-400 hover:text-edu-gray-600"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="text-sm text-red-600">{errors.password.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-edu-gray-700">
                        Confirm Password *
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-edu-gray-400" />
                        <Input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm password"
                          {...register("confirmPassword")}
                          className="pl-10 pr-10 h-12 border-gray-200 focus:border-edu-blue focus:ring-edu-blue"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-edu-gray-400 hover:text-edu-gray-600"
                        >
                          {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-sm text-red-600">{errors.confirmPassword.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Grade Level */}
                  <div className="space-y-2">
                    <Label htmlFor="gradeLevel" className="text-sm font-medium text-edu-gray-700">
                      Grade Level *
                    </Label>
                    <Select onValueChange={(value) => setValue("gradeLevel", value)}>
                      <SelectTrigger className="h-12 border-gray-200 focus:border-edu-blue focus:ring-edu-blue">
                        <SelectValue placeholder="Select your grade level" />
                      </SelectTrigger>
                      <SelectContent>
                        {gradeLevels.map((grade) => (
                          <SelectItem key={grade.value} value={grade.value}>
                            {grade.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.gradeLevel && (
                      <p className="text-sm text-red-600">{errors.gradeLevel.message}</p>
                    )}
                  </div>

                  {/* City & School Name */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city" className="text-sm font-medium text-edu-gray-700">
                        City (Optional)
                      </Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-edu-gray-400" />
                        <Input
                          id="city"
                          type="text"
                          placeholder="Enter your city"
                          {...register("city")}
                          className="pl-10 h-12 border-gray-200 focus:border-edu-blue focus:ring-edu-blue"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="schoolName" className="text-sm font-medium text-edu-gray-700">
                        School Name (Optional)
                      </Label>
                      <div className="relative">
                        <School className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-edu-gray-400" />
                        <Input
                          id="schoolName"
                          type="text"
                          placeholder="Enter your school name"
                          {...register("schoolName")}
                          className="pl-10 h-12 border-gray-200 focus:border-edu-blue focus:ring-edu-blue"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-sm font-medium text-edu-gray-700">
                      Address *
                    </Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-edu-gray-400" />
                      <Input
                        id="address"
                        type="text"
                        placeholder="Enter your full address"
                        {...register("address")}
                        className="pl-10 h-12 border-gray-200 focus:border-edu-blue focus:ring-edu-blue"
                      />
                    </div>
                    {errors.address && (
                      <p className="text-sm text-red-600">{errors.address.message}</p>
                    )}
                  </div>

                  {/* Student ID */}
                  <div className="space-y-2">
                    <Label htmlFor="studentId" className="text-sm font-medium text-edu-gray-700">
                      Student ID *
                    </Label>
                    <div className="relative">
                      <IdCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-edu-gray-400" />
                      <Input
                        id="studentId"
                        type="text"
                        placeholder="Enter your student ID"
                        {...register("studentId")}
                        className="pl-10 h-12 border-gray-200 focus:border-edu-blue focus:ring-edu-blue"
                      />
                    </div>
                    {errors.studentId && (
                      <p className="text-sm text-red-600">{errors.studentId.message}</p>
                    )}
                  </div>

                  {/* Terms Agreement */}
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="agreeToTerms"
                      checked={agreeToTerms}
                      onCheckedChange={(checked) => setValue("agreeToTerms", checked as boolean)}
                      className="mt-1"
                    />
                    <div className="grid gap-1.5 leading-none">
                      <Label
                        htmlFor="agreeToTerms"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        I agree to the{" "}
                        <Link to="/terms">
                          <Button variant="link" className="text-edu-blue hover:text-edu-blue-dark p-0 h-auto text-sm">
                            Terms of Service
                          </Button>
                        </Link>
                        {" "}and{" "}
                        <Link to="/privacy">
                          <Button variant="link" className="text-edu-blue hover:text-edu-blue-dark p-0 h-auto text-sm">
                            Privacy Policy
                          </Button>
                        </Link>
                      </Label>
                    </div>
                  </div>
                  {errors.agreeToTerms && (
                    <p className="text-sm text-red-600">{errors.agreeToTerms.message}</p>
                  )}

                  {/* Submit Button */}
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full h-12 bg-gradient-to-r from-edu-green to-edu-blue hover:from-edu-green-dark hover:to-edu-blue-dark text-white font-semibold"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Creating Account...</span>
                      </div>
                    ) : (
                      "Create Account"
                    )}
                  </Button>
                </form>

                <div className="mt-6">
                  <Separator className="my-4" />
                  
                  <div className="space-y-3">
                    <Button 
                      variant="outline" 
                      className="w-full h-12 border-gray-200 hover:bg-gray-50"
                      onClick={() => window.location.href = "/"}
                    >
                      <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      Continue with Google
                    </Button>

                    <Button 
                      variant="outline" 
                      className="w-full h-12 border-gray-200 hover:bg-gray-50"
                      onClick={() => window.location.href = "/"}
                    >
                      <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.11.22.081.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.748-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                      </svg>
                      Continue with Apple
                    </Button>
                  </div>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-sm text-edu-gray-600">
                    Already have an account?{" "}
                    <Link to="/login">
                      <Button variant="link" className="text-edu-blue hover:text-edu-blue-dark p-0 h-auto font-semibold">
                        Log in here
                      </Button>
                    </Link>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}