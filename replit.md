# Overview

AcePrep is a specialized mathematics learning platform focused on Algebra and Geometry. Built with React and Express.js, the application provides interactive practice questions with AI assistance, mock tests that generate personalized study plans, and comprehensive progress tracking. The platform features a modern, responsive design using shadcn/ui components and Tailwind CSS, with an in-memory storage system for rapid development.

## Recent Changes (January 2025)
- **Color Palette System Update**: Implemented comprehensive new color system using custom hex codes: #5646ff (primary), #0074ff (blue), #008cff (cyan), #00bf8f (green), #ff0079 (pink), #b300b6 (purple), #ff7247 (orange)
- **Color System Architecture**: Created light and ultra-light variants for all colors with proper opacity levels (30% and 15%), updated CSS variables and utility classes, maintained subject-based color coding
- **Application-Wide Color Migration**: Updated all major pages (Home, Dashboard, Landing, Login, Signup, Practice) with new palette, replaced all legacy blue/green/purple colors with custom hex equivalents
- **UI Elements Color Update**: Applied new color scheme to cards, buttons, backgrounds, progress bars, status indicators, and interactive elements throughout application
- **Landing Page Enhancements**: Enhanced gradient saturation by 20%, created seamless gradient flow between all sections eliminating visual separations, removed background color animations for cleaner experience, shortened footer, and improved section order placing social proof before benefits
- **Landing Page Content**: Updated section headlines to consistent typography (text-5xl font-bold text-gray-900), switched positions of "Everything You Need to Excel" and "Proven Results" sections for better user flow, standardized spacing with mb-16 for sections and mb-6 for headlines
- **Authentication Pages**: Updated login page to "Continue your journey with AI-powered learning" and signup page to "Start your learning journey today", replaced "Free to Start" with "Expert-Verified Learning Resources" emphasizing content quality and educator backing
- **Button Standardization**: Unified all primary CTA buttons with new color scheme using custom hex codes, large size (px-24 py-12, text-3xl), chevron arrows, and hover effects
- **Angular Framework Addition**: Created complete Angular 17 recreation of the React platform with 100% feature parity, identical design, same components, and equivalent functionality. Both frameworks now available as parallel implementations
- **Design Consistency**: Maintained privacy-focused testimonials with first name + last initial format, applied seamless gradient transitions throughout landing page, removed icons from footer for minimalist design
- **Flat Design Implementation**: Removed all box shadows throughout application for complete flat design aesthetic, updated global CSS to disable shadow utilities, replaced shadow effects with subtle color transitions for interactive elements
- **Practice Questions Enhancement**: Removed "Start Adaptive Practice" and added "Generate Full Test" section based on past materials and progress, updated custom practice generator with multiple difficulty level selection using checkboxes
- **Quick Start Practice Redesign**: Removed icons from Quick Start Practice section, made practice options dynamically change based on selected subject (Algebra, Geometry, SAT Prep) with subject-specific categories and descriptions
- **Mock Tests Subject Filtering**: Updated Mock Tests page to filter completed tests and recent results based on selected subject, showing only relevant test history for Algebra, Geometry, or SAT Prep
- **Profile Page Billing Simplification**: Removed Apply Coupon card and Pause/Cancel buttons from billing section, replaced prominent "Manage Plan" button with subtle dropdown containing pause and cancel options for less appealing subscription management
- **Time/Question Display Removal**: Removed time limits and question counts from "Generate Full Test" and "Generate Full Practice" sections for cleaner, less constraining interface
- **Tests Completed Counter Fix**: Updated counter to show actual filtered test results based on selected subject rather than total results
- **SAT Capitalization**: Implemented proper "SAT" capitalization throughout application with formatSubjectName helper function, including handling standalone "sat" subjects
- **UI Helper Text Cleanup**: Removed "Min: 1, Max: 50 questions" helper text from custom test generators while maintaining input validation
- **Custom Question Input Enhancement**: Replaced Questions dropdown with custom number input field allowing users to type any number of questions (1-50) in practice generator
- **Design Consistency Improvement**: Updated Mock Tests Custom Test Generator to match Practice page layout with 3-column grid, single difficulty dropdown, and consistent field arrangement
- **Unlimited Questions Support**: Removed maximum limit constraints from question input fields, allowing unlimited questions while maintaining minimum of 1 for both Practice and Mock Tests generators
- **AI Tutor Features Card Removal**: Eliminated AI Tutor Features card from practice-enhanced.tsx sidebar continuing UI simplification while maintaining underlying functionality through action buttons

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Dual Framework Implementation
AcePrep now supports both React and Angular frameworks with identical functionality:

### React Implementation (Primary)
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens for consistent theming
- **Form Handling**: React Hook Form with Zod validation resolvers
- **Location**: Root directory (`./`)
- **Port**: 5000

### Angular Implementation (New)
- **Framework**: Angular 17 with standalone components
- **Routing**: Angular Router with lazy loading
- **State Management**: RxJS observables and Angular services
- **UI Components**: Custom Angular components matching shadcn/ui design
- **Styling**: Tailwind CSS with identical color palette and responsive design
- **Form Handling**: Reactive Forms with built-in validation
- **Location**: `./angular-aceprep/`
- **Port**: 4200

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Development Setup**: Vite middleware for hot module replacement in development
- **API Design**: RESTful endpoints organized by resource (users, courses, lessons, quizzes)
- **Error Handling**: Centralized error middleware with status code and message handling
- **Logging**: Custom request logging middleware for API monitoring

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Connection**: Neon serverless PostgreSQL driver for cloud database connectivity
- **Data Models**: Comprehensive schema including users, subjects, courses, lessons, quizzes, progress tracking, achievements, and certificates

## Authentication and Authorization
- **Current Implementation**: Demo user system (placeholder for full authentication)
- **Session Management**: Ready for session-based authentication with connect-pg-simple for PostgreSQL session storage
- **Security**: Prepared infrastructure for user authentication and authorization mechanisms

## Navigation Structure
- **Landing Page** (root "/"): Marketing page with hero section, benefits, social proof, and trust markers for new visitors
- **Dashboard** (/dashboard): Personalized home page with goal tracking and progress overview for logged-in users
- **Courses**: Subject-based learning paths with progress tracking
- **Lectures**: Comprehensive learning materials for Algebra and Geometry
- **Mock Tests**: Personalized test generation with study plan recommendations  
- **Practice**: AI-assisted question practice with progress tracking
- **Profile**: User account management and progress history
- **Authentication**: Complete login and signup system with form validation

## Key Features

### Practice Questions with AI Assistance
- **Interactive Question Interface**: One question at a time with next/previous navigation
- **Built-in Timer**: Pause/resume functionality with reset option and real-time tracking
- **AI Chatbot Panel**: Docked sidebar with intelligent assistance features
  - "Ask for Hint" button with progressive hint revelation (step-by-step)
  - "Explain This Question" button for detailed explanations
  - "Show Similar Example" button for related practice problems
  - Custom chat input for student questions with mock AI responses
- **Question Management**: Bookmark difficult questions for later review
- **Performance Tracking**: Real-time accuracy, timing, and progress statistics
- **Visual Feedback**: Color-coded answer options, progressive hints display, and explanation panels

### Mock Test System
- **Personalized Study Plans**: Generated based on test performance and weak areas
- **Comprehensive Analytics**: Detailed breakdown of strengths and improvement areas
- **Adaptive Recommendations**: Targeted lesson and practice suggestions

### Personalized Dashboard (Home Page)
- **Welcome Header**: Personalized greeting with user's name and motivational message
- **Progress Summary Widget**: Key metrics display (overall accuracy, average score, topics mastered, study streak)
- **Enhanced Goal Progress Tracking**: Prominent card with target SAT score, milestone tracking, and visual progress indicators (appears on both Home and Dashboard pages)
- **Weekly Progress Chart**: Visual bar chart showing daily study hours over the past week
- **Quick Links**: Action buttons for "Take a Mock Test", "Continue Practice", and "Review Mistakes"
- **Leaderboard/Ranking**: User's current rank among peers with level badge and streak counter (star ratings removed)
- **Upcoming Test Dates**: Calendar widget showing scheduled tests with countdown timers
- **Recent Mistakes Review**: List of recent errors with subject/topic categorization for targeted review
- **Achievement Badges**: Latest earned badges and accomplishments with gamification elements

### User Profile Management
- **Profile Information**: Editable name, grade, target SAT score with profile picture management
- **Progress History**: Comprehensive test results tracking and AI chat history with detailed analytics
- **Achievement System**: Gamified badges with rarity levels (common, rare, epic, legendary)
- **Notification Settings**: Customizable alerts for study reminders, progress reports, and achievements
- **Subscription Overview**: Current plan display with upgrade options

### Billing and Subscription Management (Integrated in Profile)
- **Plan Comparison**: Free, Premium Monthly ($30), and Premium Yearly ($300) with feature comparisons
- **Payment Management**: Secure payment method storage and invoice history
- **Subscription Controls**: Upgrade, downgrade, cancel, and reactivate subscription options
- **Coupon System**: Promotional code application with validation
- **Usage Analytics**: Detailed billing history and renewal management

### Teacher Portal Features
- **Teacher Dashboard**: Overview of all classes, student activity summaries, performance analytics, and student alerts
- **Classroom Management**: Create and manage classes with invite codes, student roster management, and class settings
- **Assignment Creation**: Comprehensive assignment builder with templates, difficulty settings, time limits, and calculator controls
- **Student Tracking**: Individual student progress monitoring, assignment completion tracking, and performance analytics
- **Content Library**: Pre-built assignment templates for Algebra, Geometry, and SAT Prep with customizable settings

### Course Structure
- **Subject Focus**: Specialized in Algebra, Geometry, and SAT Prep mathematics
- **Three Main Subjects**: Algebra (Linear Functions), Geometry (Triangle Theorems), SAT Prep (comprehensive test preparation)
- **Category Filtering**: Linear equations, polynomials, area/perimeter, angles, SAT math sections, etc.
- **Difficulty Levels**: Easy, medium, and hard question classification
- **Progress Tracking**: Comprehensive learning analytics and achievement system

### Enhanced Goal Progress System
- **Home Page**: Summary view showing progress across all three courses (Algebra 72%, Geometry 85%, SAT Prep 45%)
- **Dashboard Page**: Individual course tracking with filtering buttons for Algebra, Geometry, and SAT Prep
- **SAT Goal Settings**: 
  - Choose between target score (1450) or study duration (3 months)
  - Automatic calculation: 1450 target = 3 months study time, or 5 months study = 1500 target score
  - Real-time updates between score and time goals
- **Timeline Features**: Shows time remaining and courses remaining to reach target (e.g., "4 months" and "6 courses")
- **Dynamic Milestones**: Course-specific progress tracking with personalized next steps

## External Dependencies
- **Database**: Neon PostgreSQL serverless database
- **UI Framework**: Radix UI for accessible component primitives
- **Development Tools**: Replit integration with runtime error handling and development banner
- **Date Handling**: date-fns library for date manipulation and formatting
- **Carousel**: Embla Carousel for interactive content presentation
- **Utilities**: Various utility libraries including clsx for conditional styling and nanoid for ID generation
- **AI Integration**: Prepared for Perplexity API integration (currently mock implementation)