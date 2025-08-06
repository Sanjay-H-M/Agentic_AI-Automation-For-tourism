# TravelMind AI - AI-Powered Travel Planning Platform

## Overview

TravelMind AI is a comprehensive travel planning application that leverages artificial intelligence to create personalized travel itineraries. The platform combines user preferences with AI-generated recommendations to provide complete trip planning including flights, accommodations, activities, and real-time information like weather data and carbon footprint calculations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing with three main routes: home, trip planner, and trip results
- **UI Components**: Radix UI primitives with shadcn/ui design system providing consistent, accessible components
- **Styling**: Tailwind CSS with custom design tokens for travel-specific theming and responsive design
- **State Management**: TanStack Query for server state management with optimistic updates and caching
- **Form Handling**: React Hook Form with Zod validation for robust form validation and user input handling

### Backend Architecture
- **Runtime**: Node.js with Express.js serving both API endpoints and static files
- **API Design**: RESTful API with endpoints for trip generation, weather data, and booking interfaces
- **Data Validation**: Zod schemas shared between frontend and backend for consistent type safety
- **Development Environment**: Vite integration for hot module replacement and development tooling
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development

### Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM with schema-first approach
- **ORM**: Drizzle ORM for type-safe database queries and migrations
- **Schema Management**: Centralized schema definitions in TypeScript with automatic type generation
- **Migration System**: Drizzle Kit for database schema migrations and version control
- **Connection**: Neon Database serverless PostgreSQL for production deployment

### Authentication and Authorization
- **Current State**: No authentication system implemented (userId nullable in trip storage)
- **Planned**: User registration and login system with session-based authentication
- **Authorization**: Trip ownership validation through user associations

## External Dependencies

### AI and Machine Learning
- **OpenAI API**: GPT-4o model integration for intelligent itinerary generation and travel recommendations
- **AI Services**: Custom prompt engineering for travel-specific responses and structured data generation

### Weather Services
- **OpenWeatherMap API**: Real-time weather data and forecasting for trip destinations
- **Geocoding**: Location-based weather lookup with coordinate conversion

### Database and Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting with automatic scaling
- **Drizzle ORM**: Type-safe database abstraction layer with migration support

### UI and Design
- **Radix UI**: Headless component primitives for accessibility and customization
- **shadcn/ui**: Pre-built component library built on Radix UI
- **Lucide Icons**: Consistent icon system throughout the application
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens

### Development Tools
- **Vite**: Fast build tool and development server with TypeScript support
- **React Query**: Server state management with caching and synchronization
- **React Hook Form**: Form state management with validation integration
- **TypeScript**: Static type checking across the entire application stack

### Deployment and Hosting
- **Replit Integration**: Development environment optimized for Replit with custom plugins
- **Build Process**: Separate client and server builds with static file serving
- **Environment Variables**: Configuration for API keys and database connections