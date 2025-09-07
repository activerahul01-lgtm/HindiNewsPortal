# Overview

This is a bilingual news platform application ("घर तक एक्सप्रेस न्यूज") built with React frontend and Express.js backend. The platform serves news articles in Hindi with subscription-based access to premium content and e-paper functionality. The application includes user authentication, content management, payment processing via Stripe, and administrative capabilities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for client-side routing
- **UI Components**: Radix UI primitives with custom styling via class-variance-authority
- **Typography**: Custom Hindi font support with Noto Sans Devanagari and Inter fonts

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Authentication**: Replit Auth with OpenID Connect integration
- **Session Management**: Express sessions with PostgreSQL session store
- **API Design**: RESTful endpoints with role-based access control

## Database Schema
- **Users**: Authentication data, subscription status, and role management
- **Articles**: Content with categorization, premium flags, and author attribution
- **E-papers**: Digital newspaper editions with PDF storage
- **Subscription Plans**: Pricing tiers and feature access
- **User Subscriptions**: Active subscription tracking
- **Sessions**: Secure session storage for authentication

## Authentication & Authorization
- **Provider**: Replit Auth using OpenID Connect protocol
- **Session Storage**: PostgreSQL-backed sessions with configurable TTL
- **Role-Based Access**: Admin and user roles with protected routes
- **Middleware**: Authentication guards for protected endpoints

## Content Management
- **Article System**: Multi-category news articles with rich content support
- **Premium Content**: Subscription-gated articles for revenue generation
- **E-paper System**: Digital newspaper distribution with viewer functionality
- **Image Handling**: URL-based image storage and display

## Payment Processing
- **Provider**: Stripe for subscription management and payment processing
- **Subscription Models**: Multiple tiers (basic, premium, annual) with different access levels
- **Customer Management**: Automatic Stripe customer creation and subscription tracking

# External Dependencies

## Core Infrastructure
- **Database**: PostgreSQL with Neon serverless driver for scalable database operations
- **Session Store**: connect-pg-simple for PostgreSQL session persistence
- **Authentication**: Replit Auth service for user management

## Payment Services
- **Stripe**: Complete payment processing including subscription management, customer handling, and billing
- **Stripe React**: Frontend components for secure payment form handling

## Development Tools
- **Vite**: Fast development server and build tool with React plugin
- **TypeScript**: Type safety across frontend and backend
- **Drizzle Kit**: Database migration and schema management
- **ESBuild**: Production build optimization for server-side code

## UI and Styling
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Radix UI**: Accessible component primitives for complex UI interactions
- **Lucide React**: Consistent icon library for user interface elements
- **shadcn/ui**: Pre-built component library with customizable styling

## State Management
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Form handling with validation using Zod schemas

## Utility Libraries
- **date-fns**: Date manipulation and formatting for news timestamps
- **clsx/twMerge**: Conditional CSS class management
- **nanoid**: Unique identifier generation for various entities