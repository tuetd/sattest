# Overview

EduTracker is a specialized mathematics learning platform focused on Algebra and Geometry. Built with React and Express.js, the application provides interactive practice questions with AI assistance, mock tests that generate personalized study plans, and comprehensive progress tracking. The platform features a modern, responsive design using shadcn/ui components and Tailwind CSS, with an in-memory storage system for rapid development.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens for consistent theming
- **Form Handling**: React Hook Form with Zod validation resolvers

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

### Course Structure
- **Subject Focus**: Specialized in Algebra and Geometry mathematics
- **Category Filtering**: Linear equations, polynomials, area/perimeter, angles, etc.
- **Difficulty Levels**: Easy, medium, and hard question classification
- **Progress Tracking**: Comprehensive learning analytics and achievement system

## External Dependencies
- **Database**: Neon PostgreSQL serverless database
- **UI Framework**: Radix UI for accessible component primitives
- **Development Tools**: Replit integration with runtime error handling and development banner
- **Date Handling**: date-fns library for date manipulation and formatting
- **Carousel**: Embla Carousel for interactive content presentation
- **Utilities**: Various utility libraries including clsx for conditional styling and nanoid for ID generation
- **AI Integration**: Prepared for Perplexity API integration (currently mock implementation)