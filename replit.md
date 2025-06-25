# WNP Ventures Landing Page

## Overview

This is a full-stack web application built with a React frontend and Express.js backend, serving as the landing page for WNP Ventures - a tech-enabled brand studio. The application features a vibrant, personality-driven design built with shadcn/ui components and Tailwind CSS, with a PostgreSQL database managed through Drizzle ORM. The primary functionality includes a contact form system and showcases the brand's philosophy of building for hobbyists who embrace the journey over perfection.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Build Tool**: Vite for development and production builds
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js 20 (ES Modules)
- **API Style**: RESTful API endpoints
- **Middleware**: Custom logging and error handling middleware
- **Development**: Hot reload with tsx for TypeScript execution

### Database Architecture
- **Database**: PostgreSQL 16
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Connection**: @neondatabase/serverless for PostgreSQL connectivity
- **Schema Management**: Centralized schema definitions with Zod validation

## Key Components

### Data Models
- **Users**: Basic user model with username and password fields
- **Contacts**: Contact form submissions with name, email, message, and timestamp

### API Endpoints
- `POST /api/contact` - Submit contact form
- `GET /api/contacts` - Retrieve all contact submissions

### UI Components
- Comprehensive shadcn/ui component library implementation
- Custom contact form with validation
- Responsive design with mobile-first approach
- Toast notifications for user feedback

### Storage Layer
- Dual storage implementation pattern (interface-based)
- In-memory storage for development/testing
- Database storage ready for production use

## Data Flow

1. **Frontend Request**: User interacts with React components
2. **Form Validation**: Client-side validation using Zod schemas
3. **API Call**: TanStack Query manages HTTP requests to Express backend
4. **Server Processing**: Express routes handle business logic
5. **Database Operations**: Drizzle ORM manages database interactions
6. **Response Handling**: Results returned through the same chain with error handling

## External Dependencies

### Frontend Dependencies
- React ecosystem (React, React DOM, React Hook Form)
- UI/UX libraries (Radix UI primitives, Lucide React icons)
- Styling (Tailwind CSS, class-variance-authority)
- State management (TanStack Query)
- Form validation (Zod, @hookform/resolvers)

### Backend Dependencies
- Express.js framework
- Database connectivity (@neondatabase/serverless)
- ORM and migration tools (Drizzle ORM, Drizzle Kit)
- Development tools (tsx, esbuild)

### Development Dependencies
- Vite with React plugin
- TypeScript compiler
- Replit-specific plugins for development environment

## Deployment Strategy

### Development Environment
- Replit-based development with auto-reload
- PostgreSQL module enabled
- Port configuration: 5000 (internal) → 80 (external)
- Development server runs both frontend and backend

### Production Build Process
1. Frontend build via Vite (outputs to `dist/public`)
2. Backend build via esbuild (outputs to `dist`)
3. Static file serving for production frontend assets
4. Environment-based configuration management

### Environment Configuration
- Database URL configuration through environment variables
- NODE_ENV-based development/production switching
- Replit deployment target set to autoscale

## Changelog
- June 25, 2025. Initial setup

## User Preferences

Preferred communication style: Simple, everyday language.