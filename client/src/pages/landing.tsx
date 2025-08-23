import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { useState, useEffect, useRef } from "react";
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

// Animated Counter Component
function AnimatedCounter({ end, duration = 2000, suffix = "", prefix = "" }: { 
  end: number; 
  duration?: number; 
  suffix?: string; 
  prefix?: string; 
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(end * easeOutCubic));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return (
    <div ref={ref} className="text-4xl font-bold text-black mb-2">
      {prefix}{count.toLocaleString()}{suffix}
    </div>
  );
}

export default function Landing() {
  const testimonials = [
    {
      name: "Sarah C.",
      grade: "11th Grade",
      quote: "I went from a 1200 to a 1480 in just 8 weeks. The AI tutor helped me understand exactly where I was making mistakes.",
      rating: 5,
      improvement: "+280 points"
    },
    {
      name: "Marcus J.",
      grade: "12th Grade", 
      quote: "The personalized practice questions were exactly what I needed. No more wasting time on stuff I already knew.",
      rating: 5,
      improvement: "+320 points"
    },
    {
      name: "Emma R.",
      grade: "9th Grade",
      quote: "My parents were amazed at how quickly my math scores improved. The explanations are so clear!",
      rating: 5,
      improvement: "+240 points"
    },
    {
      name: "Alex T.",
      grade: "12th Grade",
      quote: "The questions felt harder than the real SAT, but that's what made me feel ready.",
      rating: 5,
      improvement: "+190 points"
    },
    {
      name: "Jessica P.",
      grade: "10th Grade",
      quote: "Helped me improve in just a few days.",
      rating: 4,
      improvement: "+150 points"
    },
    {
      name: "David K.",
      grade: "12th Grade",
      quote: "It saved me from cramming. I followed the plan and saw my score go up.",
      rating: 5,
      improvement: "+260 points"
    },
    {
      name: "Maya P.",
      grade: "9th Grade",
      quote: "AcePrep helped me figure out exactly what I was doing wrong and I actually started improving fast.",
      rating: 5,
      improvement: "+220 points"
    },
    {
      name: "Ryan M.",
      grade: "10th Grade",
      quote: "Would definitely use again.",
      rating: 4,
      improvement: "+180 points"
    },
    {
      name: "Sophie W.",
      grade: "12th Grade",
      quote: "Best study tool I've used.",
      rating: 5,
      improvement: "+300 points"
    },
    {
      name: "Jordan L.",
      grade: "11th Grade",
      quote: "Making my own practice tests helped me fix the topics I always struggled with.",
      rating: 5,
      improvement: "+210 points"
    },
    {
      name: "Taylor B.",
      grade: "9th Grade",
      quote: "Way better than my old tutor.",
      rating: 5,
      improvement: "+270 points"
    },
    {
      name: "Casey J.",
      grade: "11th Grade",
      quote: "I boosted my score by over 100 points in just a few weeks. Way better than anything else I tried.",
      rating: 5,
      improvement: "+140 points"
    },
    {
      name: "Morgan D.",
      grade: "10th Grade",
      quote: "I love how I can study whenever I want and still get detailed explanations like a real tutor.",
      rating: 5,
      improvement: "+160 points"
    },
    {
      name: "Riley C.",
      grade: "9th Grade",
      quote: "What I like most is I don't have to wait for anyone. I just ask and get help instantly.",
      rating: 5,
      improvement: "+230 points"
    },
    {
      name: "Sam W.",
      grade: "11th Grade",
      quote: "Highly recommended.",
      rating: 5,
      improvement: "+200 points"
    },
    {
      name: "Avery G.",
      grade: "12th Grade",
      quote: "The plans actually make sense. Not just 'do 5 tests' but daily steps that build up.",
      rating: 5,
      improvement: "+250 points"
    },
    {
      name: "Quinn R.",
      grade: "11th Grade",
      quote: "I used to feel stuck after every wrong answer. Now I understand why I got it wrong.",
      rating: 5,
      improvement: "+170 points"
    },
    {
      name: "Blake A.",
      grade: "10th Grade",
      quote: "Real progress in less time.",
      rating: 5,
      improvement: "+190 points"
    },
    {
      name: "Cameron M.",
      grade: "12th Grade",
      quote: "I didn't expect much, but this works way better than YouTube or any app I tried.",
      rating: 5,
      improvement: "+280 points"
    }
  ];

  const parentQuotes = [
    {
      name: "Jennifer W., Parent",
      quote: "Finally, a program that doesn't waste our time. My daughter's confidence in math has completely transformed."
    },
    {
      name: "David M., Math Teacher",
      quote: "I recommend AcePrep to all my students. The diagnostic accuracy is impressive and the results speak for themselves."
    }
  ];

  const benefits = [
    {
      icon: <Target className="w-6 h-6 text-edu-blue" />,
      title: "Unlimited Expert-Verified Questions with Unlimited Smart Generation",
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
              <span className="text-xl font-bold text-edu-gray-800">AcePrep</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link to="/login">
                <Button variant="ghost" className="text-gray-700 hover:text-blue-600 font-medium">
                  Log In
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2">
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-200 to-blue-50 py-24 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-grid-white/[0.1] [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-l from-blue-400/30 to-indigo-400/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-gradient-to-r from-purple-400/35 to-blue-400/35 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-indigo-400/25 to-purple-400/25 rounded-full blur-2xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-6 leading-tight">
              <div className="text-5xl md:text-6xl font-bold text-gray-800 mb-3">Study Less.</div>
              <div className="text-7xl md:text-8xl font-black" style={{ background: 'linear-gradient(to right, #10b981, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Score More
              </div>
            </div>
            
            <p className="text-xl text-gray-700 mb-8 leading-relaxed max-w-3xl mx-auto">
              No random drills. No generic reviews. Every session is designed to improve your score. 
              Our system learns what you need and gives you only the most effective questions and lessons.
            </p>
            
            <div className="flex justify-center mb-8">
              <Link to="/signup">
                <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700 px-16 py-8 text-2xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300">
                  Increase Your Score Now <ChevronRight className="w-6 h-6 ml-3" />
                </Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-10">
              <div className="text-center p-8">
                <div className="text-gray-800 font-bold text-lg leading-tight">Unlimited Practice Questions</div>
              </div>
              <div className="text-center p-8">
                <div className="text-gray-800 font-bold text-lg leading-tight">Significant Score Boost in Under 3 Weeks</div>
              </div>
              <div className="text-center p-8">
                <div className="text-gray-800 font-bold text-lg leading-tight">On-Demand Tutor Support</div>
              </div>
            </div>

            {/* Statistics */}
            <div className="grid md:grid-cols-3 gap-8 mt-3">
              <div className="text-center p-6 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105 hover:-translate-y-1">
                <AnimatedCounter end={87} suffix="%" duration={1200} />
                <div className="text-lg font-semibold text-gray-700">Students improved within 4 weeks</div>
              </div>
              <div className="text-center p-6 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105 hover:-translate-y-1">
                <AnimatedCounter end={320} prefix="+" duration={1000} />
                <div className="text-lg font-semibold text-gray-700">Average point increase</div>
              </div>
              <div className="text-center p-6 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105 hover:-translate-y-1">
                <AnimatedCounter end={15000} suffix="+" duration={1500} />
                <div className="text-lg font-semibold text-gray-700">Students helped</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof & Reviews */}
      <section className="py-14 bg-gradient-to-b from-blue-50 to-slate-50 -mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 pt-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Proven Results from <span className="text-edu-green">Real Students</span>
            </h2>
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
              animationDuration: `${testimonials.length * 6.8}s`
            }}>
              {testimonials.concat(testimonials).map((testimonial, index) => (
                <Card key={index} className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 flex-shrink-0 w-80">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-5 h-5 ${
                            i < testimonial.rating 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-300'
                          }`} 
                        />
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

      {/* Key Benefits */}
      <section className="py-14 bg-gradient-to-b from-slate-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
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

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-b from-indigo-50 to-gray-50 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300/20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-300/20 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-indigo-300/20 rounded-full blur-xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-16">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              How It <span className="text-edu-blue">Works</span>
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Get started in minutes with our proven 4-step process
            </p>
          </div>

          <div className="space-y-16">
            {howItWorks.map((step, index) => (
              <div key={index} className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                {/* Content Side */}
                <div className={`lg:w-1/3 text-center lg:text-left ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {step.title.replace(/^\d+\.\s*/, '')}
                  </h3>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    {step.description}
                  </p>
                  {index < howItWorks.length - 1 && (
                    <div className="flex justify-center lg:justify-start">
                      <div className="w-12 h-1 bg-gradient-to-r from-edu-blue to-edu-green rounded-full"></div>
                    </div>
                  )}
                </div>

                {/* Screenshot Side */}
                <div className={`lg:w-2/3 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="w-full max-w-4xl mx-auto h-96 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105">
                    {index === 0 && (
                      <svg className="w-full h-full block" viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
                        <defs>
                          <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#e0f2fe"/>
                            <stop offset="100%" stopColor="#f0f9ff"/>
                          </linearGradient>
                        </defs>
                        <rect width="600" height="480" fill="url(#bgGrad)" rx="16"/>
                        
                        {/* Header */}
                        <rect x="0" y="0" width="600" height="80" fill="#3b82f6"/>
                        
                        {/* Progress Circle */}
                        <circle cx="180" cy="220" r="80" fill="#ffffff" stroke="#e2e8f0" strokeWidth="8"/>
                        <circle cx="180" cy="220" r="60" fill="none" stroke="#e2e8f0" strokeWidth="15"/>
                        <circle cx="180" cy="220" r="60" fill="none" stroke="#10b981" strokeWidth="15" 
                                strokeDasharray="330" strokeDashoffset="43" transform="rotate(-90 180 220)"/>
                        <text x="180" y="235" textAnchor="middle" className="text-4xl font-bold" fill="#10b981" fontFamily="Arial">87%</text>
                        
                        {/* Stats Blocks */}
                        <rect x="350" y="160" width="220" height="60" rx="12" fill="#3b82f6"/>
                        <rect x="350" y="240" width="220" height="60" rx="12" fill="#f59e0b"/>
                        <rect x="350" y="320" width="220" height="60" rx="12" fill="#10b981"/>
                        
                        {/* CTA Button */}
                        <rect x="100" y="400" width="400" height="70" rx="20" fill="#3b82f6"/>
                        <text x="300" y="445" textAnchor="middle" className="text-2xl font-bold" fill="white" fontFamily="Arial">START</text>
                      </svg>
                    )}
                    {index === 1 && (
                      <svg className="w-full h-full block" viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
                        <defs>
                          <linearGradient id="bgGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#f0fdf4"/>
                            <stop offset="100%" stopColor="#ecfdf5"/>
                          </linearGradient>
                        </defs>
                        <rect width="600" height="480" fill="url(#bgGrad2)" rx="16"/>
                        
                        {/* Header */}
                        <rect x="0" y="0" width="600" height="70" fill="#10b981"/>
                        
                        {/* Timeline */}
                        <line x1="90" y1="110" x2="90" y2="370" stroke="#d1d5db" strokeWidth="6"/>
                        
                        {/* Step 1 - Large Color Block */}
                        <circle cx="90" cy="140" r="20" fill="#10b981"/>
                        <rect x="130" y="115" width="450" height="50" rx="15" fill="#10b981"/>
                        
                        {/* Step 2 - Large Color Block */}
                        <circle cx="90" cy="210" r="20" fill="#3b82f6"/>
                        <rect x="130" y="185" width="450" height="50" rx="15" fill="#3b82f6"/>
                        
                        {/* Step 3 - Large Color Block */}
                        <circle cx="90" cy="280" r="20" fill="#f59e0b"/>
                        <rect x="130" y="255" width="450" height="50" rx="15" fill="#f59e0b"/>
                        
                        {/* Progress Bar */}
                        <rect x="50" y="340" width="500" height="30" rx="15" fill="#e2e8f0"/>
                        <rect x="50" y="340" width="300" height="30" rx="15" fill="#10b981"/>
                        <text x="300" y="360" textAnchor="middle" className="text-lg font-bold" fill="white" fontFamily="Arial">60%</text>
                      </svg>
                    )}
                    {index === 2 && (
                      <svg className="w-full h-full block" viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
                        <defs>
                          <linearGradient id="bgGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#fdf4ff"/>
                            <stop offset="100%" stopColor="#faf5ff"/>
                          </linearGradient>
                        </defs>
                        <rect width="600" height="480" fill="url(#bgGrad3)" rx="16"/>
                        
                        {/* Question Panel */}
                        <rect x="0" y="0" width="600" height="100" fill="#8b5cf6"/>
                        <text x="300" y="60" textAnchor="middle" className="text-3xl font-bold" fill="white" fontFamily="Arial">2x + 5 = 13</text>
                        
                        {/* AI Assistant Panel */}
                        <rect x="20" y="120" width="260" height="340" rx="20" fill="#8b5cf6"/>
                        <circle cx="150" cy="180" r="40" fill="white"/>
                        <text x="150" y="195" textAnchor="middle" className="text-2xl font-bold" fill="#8b5cf6" fontFamily="Arial">AI</text>
                        
                        {/* AI Features */}
                        <rect x="40" y="240" width="200" height="50" rx="25" fill="#3b82f6"/>
                        <rect x="40" y="310" width="200" height="50" rx="25" fill="#10b981"/>
                        <rect x="40" y="380" width="200" height="50" rx="25" fill="#f59e0b"/>
                        
                        {/* Answer Options */}
                        <rect x="300" y="120" width="280" height="340" rx="20" fill="#ffffff"/>
                        
                        <rect x="320" y="160" width="240" height="60" rx="15" fill="#f3f4f6"/>
                        <rect x="320" y="240" width="240" height="60" rx="15" fill="#10b981"/>
                        <circle cx="540" cy="270" r="15" fill="white"/>
                        <rect x="320" y="320" width="240" height="60" rx="15" fill="#f3f4f6"/>
                      </svg>
                    )}
                    {index === 3 && (
                      <svg className="w-full h-full block" viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
                        <defs>
                          <linearGradient id="bgGrad4" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#f0fdfa"/>
                            <stop offset="100%" stopColor="#f0fdf4"/>
                          </linearGradient>
                        </defs>
                        <rect width="600" height="480" fill="url(#bgGrad4)" rx="16"/>
                        
                        {/* Header Stats */}
                        <rect x="20" y="20" width="170" height="100" rx="20" fill="#10b981"/>
                        <text x="105" y="80" textAnchor="middle" className="text-3xl font-bold" fill="white" fontFamily="Arial">1450</text>
                        
                        <rect x="215" y="20" width="170" height="100" rx="20" fill="#3b82f6"/>
                        <text x="300" y="80" textAnchor="middle" className="text-3xl font-bold" fill="white" fontFamily="Arial">+320</text>
                        
                        <rect x="410" y="20" width="170" height="100" rx="20" fill="#f59e0b"/>
                        <text x="495" y="80" textAnchor="middle" className="text-3xl font-bold" fill="white" fontFamily="Arial">1600</text>
                        
                        {/* Progress Chart */}
                        <rect x="30" y="150" width="540" height="200" rx="20" fill="#ffffff"/>
                        
                        {/* Progress Line */}
                        <path d="M70 300 L130 280 L190 260 L250 240 L310 220 L370 210 L430 200 L530 190" stroke="#10b981" strokeWidth="8" fill="none"/>
                        
                        {/* Data Points */}
                        <circle cx="70" cy="300" r="12" fill="#10b981"/>
                        <circle cx="130" cy="280" r="12" fill="#10b981"/>
                        <circle cx="190" cy="260" r="12" fill="#10b981"/>
                        <circle cx="250" cy="240" r="12" fill="#10b981"/>
                        <circle cx="310" cy="220" r="12" fill="#10b981"/>
                        <circle cx="370" cy="210" r="12" fill="#10b981"/>
                        <circle cx="430" cy="200" r="12" fill="#10b981"/>
                        <circle cx="530" cy="190" r="12" fill="#f59e0b"/>
                        
                        {/* Achievement Badge */}
                        <rect x="30" y="380" width="540" height="60" rx="15" fill="#10b981"/>
                        <circle cx="90" cy="410" r="20" fill="white"/>
                        <text x="90" y="420" textAnchor="middle" className="text-lg font-bold" fill="#10b981" fontFamily="Arial">✓</text>
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center mt-16">
            <Link to="/signup">
              <Button size="lg" className="bg-edu-blue hover:bg-edu-blue/90 text-white px-16 py-8 text-2xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300">
                Start Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Validation & Trust Markers */}
      <section className="py-14 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Trusted by <span className="text-edu-blue">Education Professionals</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105">
              <h3 className="text-xl font-semibold text-gray-700">
                Backed by former SAT instructors
              </h3>
            </div>

            <div className="text-center p-8 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105">
              <h3 className="text-xl font-semibold text-gray-700">
                Built by certified engineers and educators
              </h3>
            </div>

            <div className="text-center p-8 bg-white/95 rounded-xl backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/30 hover:scale-105">
              <h3 className="text-xl font-semibold text-gray-700">
                Trusted by top teachers and academic coaches
              </h3>
            </div>
          </div>
        </div>
      </section>


      {/* Footer */}
      <footer className="bg-edu-gray-800 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-lg font-bold mb-3">AcePrep</div>
            <div className="flex flex-wrap justify-center gap-4 text-sm mb-3">
              <Link to="/terms" className="text-gray-400 hover:text-white">Terms</Link>
              <Link to="/privacy" className="text-gray-400 hover:text-white">Privacy</Link>
              <Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link>
            </div>
            <div className="text-xs text-gray-400">
              © 2024 AcePrep. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}