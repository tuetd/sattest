# Overview

EduTracker is a comprehensive online learning platform built with React and Express.js. The application provides course management, lesson tracking, quiz functionality, and user progress monitoring. It features a modern, responsive design using shadcn/ui components and Tailwind CSS, with a PostgreSQL database for data persistence.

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

## External Dependencies
- **Database**: Neon PostgreSQL serverless database
- **UI Framework**: Radix UI for accessible component primitives
- **Development Tools**: Replit integration with runtime error handling and development banner
- **Date Handling**: date-fns library for date manipulation and formatting
- **Carousel**: Embla Carousel for interactive content presentation
- **Utilities**: Various utility libraries including clsx for conditional styling and nanoid for ID generation