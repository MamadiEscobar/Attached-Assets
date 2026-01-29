# replit.md

## Overview

This is a click tracking application built with a React frontend and Express backend. Users can click buttons on the interface, and each click is logged to a PostgreSQL database with a sequential number, date, and time. The application displays the last registered click and supports exporting all click data to CSV.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Animations**: Framer Motion for button interactions and UI transitions
- **Build Tool**: Vite with path aliases (@/ for client/src, @shared/ for shared)

### Backend Architecture
- **Framework**: Express 5 with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL
- **API Design**: RESTful endpoints defined in shared/routes.ts with Zod validation
- **Development**: tsx for TypeScript execution, Vite dev server for hot reloading

### Data Storage
- **Database**: PostgreSQL (connection via DATABASE_URL environment variable)
- **Schema**: Single `clicks` table with id, button name, sequence number, date (YYYY-MM-DD), and time (HH:MM)
- **Migrations**: Drizzle Kit for schema management (`npm run db:push`)

### Shared Code Pattern
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts`: Database schema definitions and Zod validation schemas
- `routes.ts`: API endpoint definitions with input/output types

### Build Process
- Development: Vite dev server proxied through Express
- Production: Vite builds to dist/public, esbuild bundles server to dist/index.cjs
- Server dependencies are bundled to reduce cold start times

## External Dependencies

### Database
- PostgreSQL via `pg` driver and `drizzle-orm`
- Connection pooling with `connect-pg-simple` for sessions

### UI Components
- shadcn/ui component library (Radix UI primitives)
- Lucide React for icons
- Class Variance Authority for component variants

### Development Tools
- Replit-specific Vite plugins for error overlay, cartographer, and dev banner
- TypeScript with strict mode enabled