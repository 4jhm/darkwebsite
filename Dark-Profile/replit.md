# replit.md

## Overview

This is a personal portfolio/landing page application featuring a cinematic, dark-themed design with animated social media links. The app displays a profile image with floating animation, typing text effects, and social media icons that link to various platforms. It includes a "click to enter" splash screen with a background video.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for floating effects, typing animations, and transitions
- **State Management**: TanStack React Query for server state
- **Build Tool**: Vite with path aliases (@/ for client/src, @shared/ for shared)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: RESTful endpoints defined in shared/routes.ts with Zod schemas
- **Database ORM**: Drizzle ORM with PostgreSQL

### Data Storage
- **Database**: PostgreSQL (connection via DATABASE_URL environment variable)
- **Schema Location**: shared/schema.ts using Drizzle's pgTable definitions
- **Migrations**: Drizzle Kit with migrations in /migrations directory

### Project Structure
```
client/           # React frontend
  src/
    components/   # React components including UI library
    hooks/        # Custom React hooks
    pages/        # Page components
    lib/          # Utilities and query client
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route handlers
  storage.ts      # Database access layer
  db.ts           # Database connection
shared/           # Shared code between client/server
  schema.ts       # Drizzle database schema
  routes.ts       # API route definitions with Zod
```

### Key Design Decisions

1. **Shared Route Definitions**: API routes are defined in shared/routes.ts with Zod schemas for type-safe client-server communication

2. **Storage Pattern**: Database operations are abstracted through an IStorage interface in server/storage.ts, allowing for easy testing or swapping implementations

3. **Component Library**: Uses shadcn/ui components (New York variant) built on Radix UI primitives with Tailwind CSS

4. **Dark Theme**: Custom CSS variables in index.css define a nearly-black color scheme with white/gray accents

## External Dependencies

### Database
- PostgreSQL database (required, configured via DATABASE_URL)
- Drizzle ORM for queries and schema management
- connect-pg-simple for session storage capability

### Frontend Libraries
- framer-motion: Animation library for complex UI animations
- react-icons: Social media brand icons (Twitter, GitHub, Instagram, Discord, etc.)
- @tanstack/react-query: Server state management
- Radix UI: Accessible component primitives (via shadcn/ui)

### Development Tools
- Vite: Frontend build tool with HMR
- esbuild: Server bundling for production
- drizzle-kit: Database migration management

### Fonts (Google Fonts)
- Inter: Sans-serif body text
- JetBrains Mono: Monospace text
- DM Sans, Fira Code, Geist Mono: Additional typography options