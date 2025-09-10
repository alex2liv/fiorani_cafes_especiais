# Fiorani Cafés Especiais

## Overview

This is a modern full-stack web application for Fiorani Cafés Especiais, a Brazilian specialty coffee shop. The application serves as both a promotional website showcasing the coffee shop's story, products, and menu, as well as an e-commerce platform for selling roasted coffee beans online. Built with React/TypeScript frontend and Express.js backend, the application emphasizes premium coffee experiences and artisanal craftsmanship.

The site features a sophisticated single-page application design with smooth scrolling navigation between sections including home, about us, roasted coffee products, café menu, and contact information. The design reflects the premium nature of the brand with elegant typography, warm color schemes, and high-quality imagery.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **Routing**: Wouter for lightweight client-side routing with single-page application structure
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom design tokens for Fiorani brand colors (green, brown, gold)
- **State Management**: TanStack Query (React Query) for server state management and data fetching
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Runtime**: Node.js with Express.js framework using ES modules
- **Language**: TypeScript for type safety across the entire application
- **API Design**: RESTful API structure with `/api` prefix for all endpoints
- **Development**: Hot reload with Vite middleware integration for seamless development experience
- **Storage Interface**: Abstracted storage layer with in-memory implementation (ready for database integration)

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL for cloud deployment
- **Schema Management**: Drizzle migrations with schema definitions in shared directory
- **Development Storage**: In-memory storage implementation for rapid prototyping

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **User Schema**: Basic user model with username/password authentication ready for implementation
- **Validation**: Zod schemas for runtime type validation and API request validation

### Component Architecture
- **Design System**: Comprehensive UI component library with consistent styling and behavior
- **Layout**: Single-page application with navigation sections (Hero, About, Products, Menu, Contact, Footer)
- **Responsive Design**: Mobile-first approach with responsive breakpoints and mobile menu
- **Accessibility**: Radix UI primitives ensure WCAG compliance and keyboard navigation

## External Dependencies

### Core Technologies
- **React Ecosystem**: React 18, React DOM, React Hook Form, TanStack Query
- **Backend**: Express.js, Node.js with TypeScript compilation via tsx and esbuild
- **Database**: Drizzle ORM, Neon Database serverless PostgreSQL driver
- **Build Tools**: Vite with React plugin, TypeScript compiler, ESBuild for production builds

### UI and Styling
- **Component Library**: Radix UI primitives for accessible components (dialogs, dropdowns, forms, etc.)
- **Styling**: Tailwind CSS with PostCSS, Autoprefixer
- **Icons**: Lucide React for consistent iconography, Font Awesome for social media icons
- **Typography**: Google Fonts (Playfair Display, Inter, Italiana) for premium typography

### Development and Quality
- **Code Quality**: TypeScript for type safety, ESLint and path aliases for clean imports
- **Development**: Replit-specific plugins for cloud development environment
- **Utilities**: Class Variance Authority for component variants, clsx for conditional classes
- **Date Handling**: date-fns for date manipulation and formatting

### Additional Features
- **Carousel**: Embla Carousel for product showcases and image galleries
- **Command Palette**: CMDK for search and navigation functionality
- **Animations**: CSS-based animations and transitions for smooth user experience
- **Asset Management**: Static asset serving for images and brand materials