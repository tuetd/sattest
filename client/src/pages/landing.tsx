import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { 
  GraduationCap, 
  Target, 
  Brain, 
  MessageCircle, 
  FileText, 
  Calendar,
  BookOpen,
  TrendingUp,
  CheckCircle,
  Star,
  Users,
  Award,
  Zap,
  BarChart3,
  Clock,
  Shield,
  ChevronRight
} from "lucide-react";

export default function Landing() {
  const testimonials = [
    {
      name: "Sarah Chen",
      grade: "11th Grade",
      quote: "I went from a 1200 to a 1480 in just 8 weeks. The AI tutor helped me understand exactly where I was making mistakes.",
      rating: 5,
      improvement: "+280 points"
    },
    {
      name: "Marcus Johnson",
      grade: "12th Grade", 
      quote: "The personalized practice questions were exactly what I needed. No more wasting time on stuff I already knew.",
      rating: 5,
      improvement: "+320 points"
    },
    {
      name: "Emma Rodriguez",
      grade: "10th Grade",
      quote: "My parents were amazed at how quickly my math scores improved. The explanations are so clear!",
      rating: 5,
      improvement: "+240 points"
    },
    {
      name: "Alex Thompson",
      grade: "12th Grade",
      quote: "The questions felt harder than the real SAT, but that's what made me feel ready.",
      rating: 5,
      improvement: "+190 points"
    },
    {
      name: "Jessica Park",
      grade: "11th Grade",
      quote: "Helped me improve in just a few days.",
      rating: 5,
      improvement: "+150 points"
    },
    {
      name: "David Kim",
      grade: "12th Grade",
      quote: "It saved me from cramming. I followed the plan and saw my score go up.",
      rating: 5,
      improvement: "+260 points"
    },
    {
      name: "Maya Patel",
      grade: "11th Grade",
      quote: "AcePrep helped me figure out exactly what I was doing wrong and I actually started improving fast.",
      rating: 5,
      improvement: "+220 points"
    },
    {
      name: "Ryan Martinez",
      grade: "10th Grade",
      quote: "Would definitely use again.",
      rating: 5,
      improvement: "+180 points"
    },
    {
      name: "Sophie Williams",
      grade: "12th Grade",
      quote: "Best study tool I've used.",
      rating: 5,
      improvement: "+300 points"
    },
    {
      name: "Jordan Lee",
      grade: "11th Grade",
      quote: "Making my own practice tests helped me fix the topics I always struggled with.",
      rating: 5,
      improvement: "+210 points"
    },
    {
      name: "Taylor Brown",
      grade: "12th Grade",
      quote: "Way better than my old tutor.",
      rating: 5,
      improvement: "+270 points"
    },
    {
      name: "Casey Johnson",
      grade: "11th Grade",
      quote: "I boosted my score by over 100 points in just a few weeks. Way better than anything else I tried.",
      rating: 5,
      improvement: "+140 points"
    },
    {
      name: "Morgan Davis",
      grade: "10th Grade",
      quote: "I love how I can study whenever I want and still get detailed explanations like a real tutor.",
      rating: 5,
      improvement: "+160 points"
    },
    {
      name: "Riley Chen",
      grade: "12th Grade",
      quote: "What I like most is I don't have to wait for anyone. I just ask and get help instantly.",
      rating: 5,
      improvement: "+230 points"
    },
    {
      name: "Sam Wilson",
      grade: "11th Grade",
      quote: "Highly recommended.",
      rating: 5,
      improvement: "+200 points"
    },
    {
      name: "Avery Garcia",
      grade: "12th Grade",
      quote: "The plans actually make sense. Not just 'do 5 tests' but daily steps that build up.",
      rating: 5,
      improvement: "+250 points"
    },
    {
      name: "Quinn Rodriguez",
      grade: "11th Grade",
      quote: "I used to feel stuck after every wrong answer. Now I understand why I got it wrong.",
      rating: 5,
      improvement: "+170 points"
    },
    {
      name: "Blake Anderson",
      grade: "10th Grade",
      quote: "Real progress in less time.",
      rating: 5,
      improvement: "+190 points"
    },
    {
      name: "Cameron Miller",
      grade: "12th Grade",
      quote: "I didn't expect much, but this works way better than YouTube or any app I tried.",
      rating: 5,
      improvement: "+280 points"
    }
  ];

  const parentQuotes = [
    {
      name: "Jennifer Wu, Parent",
      quote: "Finally, a program that doesn't waste our time. My daughter's confidence in math has completely transformed."
    },
    {
      name: "David Martinez, Math Teacher",
      quote: "I recommend EduTracker to all my students. The diagnostic accuracy is impressive and the results speak for themselves."
    }
  ];

  const benefits = [
    {
      icon: <Target className="w-6 h-6 text-edu-blue" />,
      title: "20,000+ Expert-Verified Questions with Unlimited Smart Generation",
      description: "Comprehensive question bank with AI-powered generation for unlimited practice"
    },
    {
      icon: <Brain className="w-6 h-6 text-edu-green" />,
      title: "Accurately Detect Your Mistakes and Turn Them Into Strengths", 
      description: "Advanced error analysis transforms your weakest areas into your strongest"
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-edu-blue" />,
      title: "24/7 On-Demand Tutor",
      description: "AI tutor available anytime to provide hints, explanations, and personalized guidance"
    },
    {
      icon: <FileText className="w-6 h-6 text-edu-green" />,
      title: "Custom Mock & Practice Test Generator",
      description: "Personalized tests that adapt to your skill level and target areas for improvement"
    },
    {
      icon: <BookOpen className="w-6 h-6 text-edu-blue" />,
      title: "Free Lecture Notes & Review Materials Included",
      description: "Comprehensive study materials and resources at no additional cost"
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-edu-green" />,
      title: "Personalized Plan Based on Your Goals and Time - Built for Faster Results",
      description: "Custom study plans optimized for your schedule and target score"
    }
  ];

  const howItWorks = [
    {
      step: 1,
      icon: <BarChart3 className="w-8 h-8 text-edu-blue" />,
      title: "1. Take Quick Assessment",
      description: "Complete our 5-minute diagnostic to identify your strengths and areas for improvement"
    },
    {
      step: 2,
      icon: <Brain className="w-8 h-8 text-edu-green" />,
      title: "2. Get Your Custom Plan", 
      description: "Receive a personalized study roadmap tailored to your specific goals and timeline"
    },
    {
      step: 3,
      icon: <Target className="w-8 h-8 text-edu-blue" />,
      title: "3. Practice with AI Support",
      description: "Work through targeted questions with instant feedback and step-by-step explanations"
    },
    {
      step: 4,
      icon: <TrendingUp className="w-8 h-8 text-edu-green" />,
      title: "4. See Results Fast",
      description: "Track your improvement and watch your scores increase week by week"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="bg-edu-blue rounded-lg p-2">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-edu-gray-800">EduTracker</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link to="/login">
                <Button variant="ghost" className="text-edu-gray-600 hover:text-edu-blue">
                  Log In
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-gradient-to-r from-edu-green to-edu-blue hover:from-edu-green-dark hover:to-edu-blue-dark text-white">
                  Sign Up Free
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-100 via-indigo-50 to-white py-24 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-grid-white/[0.1] [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-l from-blue-300/20 to-indigo-300/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-gradient-to-r from-purple-300/25 to-blue-300/25 rounded-full blur-3xl animate-bounce" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-indigo-300/15 to-purple-300/15 rounded-full blur-2xl animate-spin" style={{ animationDuration: '20s' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-6 leading-tight">
              <div className="text-5xl md:text-6xl font-bold text-gray-800 mb-3">Study Less.</div>
              <div className="text-6xl md:text-7xl font-black" style={{ background: 'linear-gradient(to right, #10b981, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Score More
              </div>
            </div>
            
            <p className="text-xl text-gray-700 mb-8 leading-relaxed max-w-3xl mx-auto">
              No random drills. No generic reviews. Every session is designed to improve your score. 
              Our system learns what you need and gives you only the most effective questions and lessons.
            </p>
            
            <div className="flex justify-center mb-12">
              <Link to="/signup">
                <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700 px-12 py-6 text-xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300">
                  Increase Your Score Now <ChevronRight className="w-6 h-6 ml-3" />
                </Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-16">
              <div className="text-center p-8 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105">
                <div className="text-gray-700 font-semibold">Unlimited Practice Questions</div>
              </div>
              <div className="text-center p-8 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105">
                <div className="text-gray-700 font-semibold">Significant Score Boost in Under 3 Weeks</div>
              </div>
              <div className="text-center p-8 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105">
                <div className="text-gray-700 font-semibold">On-Demand Tutor Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-edu-gray-800 mb-4">
              Everything You Need to <span className="text-edu-blue">Excel</span>
            </h2>
            <p className="text-xl text-edu-gray-600 max-w-2xl mx-auto">
              Comprehensive tools and features designed to maximize your learning efficiency and test performance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-8 border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-gradient-to-br from-white to-gray-50">
                <CardContent className="p-0">
                  <div className="text-center">
                    <h3 className="font-bold text-edu-gray-800 text-xl leading-tight">
                      {benefit.title}
                    </h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof & Reviews */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-edu-gray-800 mb-4">
              Proven Results from <span className="text-edu-green">Real Students</span>
            </h2>
            <div className="flex items-center justify-center space-x-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-edu-blue">87%</div>
                <div className="text-edu-gray-600">Students improved within 4 weeks</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-edu-green">+280</div>
                <div className="text-edu-gray-600">Average point increase</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-edu-blue">15,000+</div>
                <div className="text-edu-gray-600">Students helped</div>
              </div>
            </div>
          </div>

          {/* Student Testimonials */}
          <div className="text-center mb-8">
            <Badge variant="secondary" className="px-6 py-3 text-base font-medium">
              Used by students across top-performing districts and competitive schools
            </Badge>
          </div>
          <div className="relative overflow-hidden mb-16">
            <div className="flex animate-scroll gap-8" style={{
              width: `${testimonials.length * 320}px`,
              animationDuration: `${testimonials.length * 8}s`
            }}>
              {testimonials.concat(testimonials).map((testimonial, index) => (
                <Card key={index} className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 flex-shrink-0 w-80">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <blockquote className="text-edu-gray-700 mb-4 italic">
                      "{testimonial.quote}"
                    </blockquote>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-edu-gray-800">{testimonial.name}</div>
                        <div className="text-sm text-edu-gray-600">{testimonial.grade}</div>
                      </div>
                      <Badge variant="secondary" className="bg-edu-green/10 text-edu-green border-edu-green/20">
                        {testimonial.improvement}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Parent & Teacher Quotes */}
          <div className="grid md:grid-cols-2 gap-8">
            {parentQuotes.map((quote, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <blockquote className="text-lg text-edu-gray-700 mb-4 italic">
                    "{quote.quote}"
                  </blockquote>
                  <div className="font-semibold text-edu-gray-800">{quote.name}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-b from-blue-100 via-indigo-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              How It <span className="text-edu-blue">Works</span>
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Get started in minutes with our proven 4-step process
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {howItWorks.map((step, index) => (
              <div key={index} className="text-center p-8 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105">
                <div className="w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center">
            <Link to="/signup">
              <Button size="lg" className="bg-edu-blue hover:bg-edu-blue/90 text-white px-12 py-6 text-xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300">
                Start Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Validation & Trust Markers */}
      <section className="py-20 bg-gradient-to-b from-blue-100 via-indigo-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Trusted by <span className="text-edu-blue">Education Professionals</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105">
              <div className="w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-edu-blue" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-3">
                Backed by former SAT instructors
              </h3>
              <p className="text-gray-700">
                Our content is created and reviewed by experienced SAT prep instructors with proven track records
              </p>
            </div>

            <div className="text-center p-8 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105">
              <div className="w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-edu-green" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-3">
                Built by certified engineers and educators
              </h3>
              <p className="text-gray-700">
                Our platform combines cutting-edge AI technology with proven educational methodologies
              </p>
            </div>

            <div className="text-center p-8 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105">
              <div className="w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-edu-blue" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-3">
                Trusted by top teachers and academic coaches
              </h3>
              <p className="text-gray-700">
                Recommended by leading educators at competitive schools and top-performing districts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-black/5" />
        <div className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your SAT Prep?
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Join thousands of students who have already improved their scores with our proven system
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/signup">
              <Button size="lg" className="bg-white text-edu-blue hover:bg-gray-100 px-12 py-6 text-xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300">
                Increase Your Score Now
              </Button>
            </Link>
            <div className="text-green-100 text-lg font-medium">
              No credit card required • Cancel anytime
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-edu-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="bg-edu-blue rounded-lg p-2">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">EduTracker</span>
            </div>
            <p className="text-gray-400 mb-8">
              Transforming mathematics education through intelligent, personalized learning
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-sm">
              <Link to="/terms" className="text-gray-400 hover:text-white">Terms of Service</Link>
              <Link to="/privacy" className="text-gray-400 hover:text-white">Privacy Policy</Link>
              <Link to="/contact" className="text-gray-400 hover:text-white">Contact Us</Link>
              <Link to="/support" className="text-gray-400 hover:text-white">Support</Link>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-700 text-sm text-gray-400">
              © 2024 EduTracker. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}