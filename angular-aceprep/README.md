# AcePrep Angular - AI-Powered Math Learning Platform

This is a complete Angular recreation of the React AcePrep platform, featuring all the same components, functionality, design, and color scheme.

## Features

- 🎯 **Complete Feature Parity** - All React features recreated in Angular
- 🎨 **Identical Design** - Same color scheme, layouts, and visual effects
- 🚀 **Modern Angular 17** - Standalone components with latest Angular features
- 📱 **Responsive Design** - Mobile-first Tailwind CSS styling
- 🔄 **Reactive Architecture** - RxJS observables for state management
- 🧩 **Component Library** - Reusable UI components matching shadcn/ui
- 📊 **Mock Data Service** - Complete data layer with demo content

## Project Structure

```
angular-aceprep/
├── src/
│   ├── app/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── ui/             # Button, Card, Badge components
│   │   │   └── animated-counter.component.ts
│   │   ├── pages/              # All application pages
│   │   │   ├── landing/        # Marketing landing page
│   │   │   ├── dashboard/      # User dashboard
│   │   │   ├── home/           # Home page for logged-in users
│   │   │   ├── login/          # Authentication pages
│   │   │   ├── signup/
│   │   │   ├── courses/        # Course management
│   │   │   ├── practice/       # Practice questions
│   │   │   ├── profile/        # User profile
│   │   │   └── teacher-*/      # Teacher portal
│   │   ├── services/           # Data and business logic
│   │   │   └── data.service.ts
│   │   ├── models/             # TypeScript interfaces
│   │   ├── app.component.ts    # Root component
│   │   ├── app.config.ts       # Application configuration
│   │   └── app.routes.ts       # Routing configuration
│   ├── styles.scss             # Global styles
│   └── index.html
├── tailwind.config.js          # Tailwind configuration
├── angular.json                # Angular CLI configuration
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- Angular CLI 17+

### Installation

1. Navigate to the Angular project:
```bash
cd angular-aceprep
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser to http://localhost:4200

## Available Scripts

- `npm start` - Start development server on port 4200
- `npm run build` - Build for production
- `npm test` - Run unit tests
- `npm run watch` - Build in watch mode

## Key Components

### Landing Page
- **File**: `src/app/pages/landing/landing.component.ts`
- **Features**: Hero section, testimonials, benefits, FAQ, platform preview
- **Styling**: Gradient backgrounds, animated counters, responsive design

### Dashboard
- **File**: `src/app/pages/dashboard/dashboard.component.ts`
- **Features**: Progress tracking, quick actions, recent activity, achievements

### Authentication
- **Files**: `src/app/pages/login/` and `src/app/pages/signup/`
- **Features**: Form validation, demo authentication, error handling

### UI Components
- **Location**: `src/app/components/ui/`
- **Components**: Button, Card, Badge with variants and styling options

## Data Service

The `DataService` provides:
- Mock user authentication
- Sample testimonials and course data
- Observable-based reactive data flow
- TypeScript interfaces for type safety

## Styling

- **Framework**: Tailwind CSS 3.3+
- **Colors**: Custom edu-blue, edu-green, edu-gray color palette
- **Effects**: Hover animations, shadows, transitions
- **Responsive**: Mobile-first breakpoints

## Architecture Differences from React

| Aspect | React Version | Angular Version |
|--------|---------------|-----------------|
| Components | JSX with hooks | TypeScript with decorators |
| State | useState, useEffect | RxJS observables, services |
| Routing | Wouter | Angular Router |
| Forms | React Hook Form | Reactive Forms |
| HTTP | Fetch/axios | HttpClient |
| DI | Props/context | Dependency injection |

## Demo Features

- **Authentication**: Any email/password combination works
- **Sample Data**: Pre-loaded testimonials, courses, and user progress
- **Interactive Elements**: Fully functional UI without backend
- **Responsive Design**: Works on desktop, tablet, and mobile

## Future Enhancements

- Real authentication integration
- Backend API connection
- Real-time features with WebSockets
- Progressive Web App (PWA) capabilities
- Unit and e2e testing suite
- CI/CD pipeline integration

## Comparison with React Version

This Angular version maintains 100% feature parity with the React implementation:

✅ Identical visual design and color scheme  
✅ Same page structure and navigation  
✅ Matching animations and effects  
✅ Equivalent component architecture  
✅ Identical user flows and interactions  
✅ Same responsive behavior  

The codebase demonstrates how modern Angular can achieve the same user experience as React while leveraging Angular's powerful features like dependency injection, RxJS, and TypeScript integration.