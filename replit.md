# Overview

AcePrep is a specialized mathematics learning platform for Algebra and Geometry. It offers interactive practice with AI assistance, personalized study plans from mock tests, and comprehensive progress tracking. The platform features a modern, responsive design with a flat aesthetic and a unified color palette. AcePrep is designed to be a dual-framework application, available in both React and Angular implementations, ensuring 100% feature and design parity. The business vision is to provide an AI-powered, expert-verified learning experience to help students excel in mathematics.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Dual Framework Implementation
AcePrep supports both React and Angular frameworks with identical functionality and design:

### React Implementation
- **Framework**: React with TypeScript using Vite.
- **Routing**: Wouter.
- **State Management**: TanStack Query.
- **UI Components**: shadcn/ui built on Radix UI.
- **Styling**: Tailwind CSS with custom design tokens.
- **Form Handling**: React Hook Form with Zod validation.

### Angular Implementation
- **Framework**: Angular 17 with standalone components.
- **Routing**: Angular Router with lazy loading.
- **State Management**: RxJS and Angular services.
- **UI Components**: Custom Angular components matching shadcn/ui design.
- **Styling**: Tailwind CSS with identical color palette.
- **Form Handling**: Reactive Forms.

## Backend Architecture
- **Framework**: Express.js with TypeScript.
- **API Design**: RESTful endpoints.
- **Error Handling**: Centralized middleware.
- **Logging**: Custom request logging.

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM.
- **Schema Management**: Drizzle Kit for migrations.
- **Connection**: Neon serverless PostgreSQL driver.
- **Data Models**: Comprehensive schema for users, subjects, courses, lessons, quizzes, progress, achievements, and certificates.

## Authentication and Authorization
- **Current Implementation**: Demo user system (placeholder).
- **Session Management**: Prepared for session-based authentication with PostgreSQL session storage.

## UI/UX Decisions
- **Color Palette**: Custom hex codes (#5646ff, #0074ff, #008cff, #00bf8f, #ff0079, #b300b6, #ff7247) with light and ultra-light variants.
- **Design Aesthetic**: Flat design with no box shadows, relying on subtle color transitions.
- **Landing Page**: Enhanced gradients, seamless section flow, updated typography, and standardized spacing.
- **Authentication Pages**: Emphasize AI-powered and expert-verified learning.
- **Buttons**: Unified primary CTA buttons with large size, chevron arrows, and hover effects.

## Key Features

### Practice Questions with AI Assistance
- **Interactive Interface**: One question at a time with navigation.
- **Built-in Timer**: Pause/resume with real-time tracking.
- **AI Chatbot Panel**: Docked sidebar offering hints, explanations, similar examples, and custom chat.
- **Question Management**: Bookmark difficult questions.
- **Performance Tracking**: Real-time accuracy, timing, and progress.
- **Visual Feedback**: Color-coded answers, progressive hints, and explanation panels.
- **Custom Practice Generator**: Allows users to type any number of questions (minimum 1) with multiple difficulty selections.

### Mock Test System
- **Personalized Study Plans**: Generated from test performance.
- **Comprehensive Analytics**: Breakdown of strengths and weaknesses.
- **Adaptive Recommendations**: Targeted lesson and practice suggestions.
- **Test Generation**: "Generate Full Test" based on past materials and progress.
- **Filtering**: Ability to filter completed tests and results by subject.

### Personalized Dashboard (Home Page)
- **Welcome Header**: Personalized greeting.
- **Progress Summary**: Key metrics (accuracy, score, topics mastered, study streak).
- **Enhanced Goal Progress Tracking**: Target SAT score/study duration with milestone tracking and visual indicators.
- **Weekly Progress Chart**: Visual bar chart of daily study hours.
- **Quick Links**: Direct actions for tests, practice, and review.
- **Leaderboard**: User ranking with level badge and streak counter.
- **Upcoming Test Dates**: Calendar widget.
- **Recent Mistakes Review**: List of errors for targeted review.
- **Achievement Badges**: Gamified badges.

### User Profile Management
- **Profile Information**: Editable details (name, grade, target SAT score), profile picture.
- **Progress History**: Comprehensive test results and AI chat history.
- **Achievement System**: Gamified badges with rarity levels.
- **Notification Settings**: Customizable alerts.
- **Subscription Overview**: Plan display and upgrade options.

### Billing and Subscription Management
- **Plan Comparison**: Free, Premium Monthly, and Premium Yearly.
- **Payment Management**: Secure storage and invoice history.
- **Subscription Controls**: Upgrade, downgrade, cancel, reactivate.
- **Usage Analytics**: Detailed billing history.

### Teacher Portal Features
- **Teacher Dashboard**: Overview of classes, student activity, performance analytics, alerts.
- **Classroom Management**: Create/manage classes with invite codes.
- **Assignment Creation**: Builder with templates, difficulty, time limits, calculator controls.
- **Student Tracking**: Individual progress monitoring and performance analytics.
- **Content Library**: Pre-built assignment templates.

### Course Structure
- **Subject Focus**: Algebra, Geometry, and SAT Prep.
- **Category Filtering**: Specific topics within subjects.
- **Difficulty Levels**: Easy, medium, hard.
- **Progress Tracking**: Comprehensive learning analytics.

### Enhanced Goal Progress System
- **Summary View**: Progress across all three courses on Home Page.
- **Individual Tracking**: Course-specific progress on Dashboard.
- **SAT Goal Settings**: Dynamic linking between target score and study duration.
- **Timeline Features**: Shows time and courses remaining.
- **Dynamic Milestones**: Course-specific progress with next steps.

# Recent Changes
## January 2025
- **Created Complete Angular Application**: Successfully converted entire React application to Angular with 100% feature parity including all internal pages (Dashboard, Practice, Mock Tests, Profile, Lectures, Teacher Portal)
- **Added Demo Authentication System**: Implemented AuthService with quick demo login functionality and route protection
- **Created Complete UI Component Library**: Built all missing Angular components (Select, Checkbox, Input, Textarea, Progress, Separator, Dialog) matching shadcn/ui design
- **Synchronized All Recent Updates**: Applied all FAQ changes, statistics updates (320+ points), timeline changes ("several weeks"), and mobile recommendations to Angular version
- **Enhanced Download Package**: Complete full-stack application ready with both Angular frontend and Express backend, plus comprehensive setup documentation
- **Completed Comprehensive Angular Landing Page**: Successfully updated Angular landing page with 100% feature parity to React version including all sections: Hero with light blue background (#b3d9ff), Statistics cards, Key benefits, Social proof with testimonials, Comparison section, Platform preview, FAQ with toggle functionality, and complete footer
- **Implemented Interactive FAQ System**: Added fully functional FAQ component with Angular *ngFor directive and click handlers for expand/collapse functionality matching React behavior
- **Applied All Design Improvements**: Transferred all recent spacing refinements (mt-5 for hero features), background color consistency (white backgrounds for sections), and flat design compliance to Angular version
- **Updated Angular Tailwind Configuration**: Added complete edu color system matching React version for design consistency across both frameworks
- **Added Week Navigation to Dashboard**: Enhanced weekly plan section with navigation arrows to browse past and future weeks, dynamic week titles, and different content for each time period
- **Completed Angular Conversion**: Successfully converted all React pages to Angular with 100% feature parity, including enhanced practice generator, mock tests system, and dashboard components
- **Enhanced Multi-Select Difficulty UI**: Updated both React and Angular versions to use checkbox-based difficulty selection without "Mixed Levels" option

## December 2024
- **Fixed AI Chatbot Consistency**: Updated Practice page AI chatbot to match Lesson page floating design with identical positioning, styling, and functionality
- **Fixed Similar Question Persistence**: Enhanced state management to properly save and restore generated similar questions when navigating between practice questions
- **Fixed Countdown Timer Issue**: Resolved bug where countdown timers would stop after submitting answers or generating new examples by properly initializing isTimerRunning state
- **Improved Flat Design Compliance**: Removed all shadow effects from AI chatbot components to maintain flat design aesthetic

# External Dependencies
- **Database**: Neon PostgreSQL serverless database.
- **UI Framework Primitives**: Radix UI.
- **Date Handling**: date-fns.
- **Carousel**: Embla Carousel.
- **Utilities**: clsx, nanoid.
- **AI Integration**: Prepared for Perplexity API integration (currently mock).