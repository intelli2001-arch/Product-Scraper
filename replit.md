# 급상승 레이더 (Rising Models Radar)

## Overview

A Korean automotive sales trend dashboard that displays "rising models" from Danawa (다나와) car sales data. The application calculates and ranks vehicles based on month-over-month sales changes, rank improvements, and a composite scoring algorithm. Users can filter by domestic/import vehicles, minimum sales thresholds, and exclude new entries.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **Build Tool**: Vite with custom plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: RESTful endpoints under `/api/*`
- **Current Data**: In-memory sample data generation (mock data for MVP)

### Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Zod-based validation schemas in `shared/schema.ts`
- **Database**: PostgreSQL (configured via `DATABASE_URL` environment variable)

### Key Design Decisions

1. **Shared Schema Pattern**: The `shared/` directory contains Zod schemas used by both frontend and backend, ensuring type safety across the stack.

2. **In-Memory Storage for MVP**: Currently uses generated sample data (`server/storage.ts`) rather than persistent storage. The infrastructure for PostgreSQL is in place but not actively used.

3. **Korean Localization**: The UI is fully in Korean with Korean number formatting and date labels.

4. **Scoring Algorithm**: Models are ranked by a composite score combining:
   - Month-over-month absolute sales change
   - Month-over-month percentage change
   - Rank improvement from previous month

### API Endpoints
- `GET /api/months` - Available months for data selection
- `GET /api/radar/:month/:nation` - Radar models for specific month and nation (domestic/import)

### Build System
- Development: `npm run dev` - Uses Vite dev server with HMR
- Production: `npm run build` - Bundles client with Vite, server with esbuild
- Database: `npm run db:push` - Pushes schema changes to PostgreSQL

## External Dependencies

### Database
- **PostgreSQL**: Primary database (connection via `DATABASE_URL` environment variable)
- **Drizzle Kit**: Database migration and schema management

### UI Framework
- **Radix UI**: Accessible component primitives (accordion, dialog, dropdown, etc.)
- **shadcn/ui**: Pre-styled component library built on Radix
- **Lucide React**: Icon library

### Data Fetching
- **TanStack React Query**: Server state management and caching

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Component variant management

### Development Tools
- **Vite**: Frontend build tool with React plugin
- **esbuild**: Server bundling for production
- **TypeScript**: Type checking across the codebase

### Data Source (Planned)
- **Danawa Auto**: External data source for Korean car sales statistics
  - Domestic URL: `https://auto.danawa.com/auto/?Month=YYYY-MM-00&Nation=domestic&Tab=Model&Work=record`
  - Import URL: `https://auto.danawa.com/auto/?Month=YYYY-MM-00&Nation=export&Tab=Model&Work=record`