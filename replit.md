# Overview

Splash Cam is a web application that serves as "Surfline for pickup hoops." Users can browse basketball courts in major US cities (San Diego, Los Angeles, San Francisco, New York), watch live cam feeds (currently placeholder videos), check real-time court activity levels, and manage their favorite courts. The app combines street basketball culture with modern web functionality to help players find their next pickup game.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client uses a React-based single-page application built with Vite and TypeScript. The UI is constructed with shadcn/ui components built on top of Radix UI primitives, styled with Tailwind CSS. The design follows an urban basketball aesthetic with a dark theme inspired by NBA Street Vol 2, featuring street orange primary colors and concrete gray backgrounds.

Navigation is handled by Wouter for client-side routing, with three main pages: Home (city selection), City (court listings), and Court (individual court details with video player). State management uses TanStack Query for server state and localStorage for favorites persistence.

## Backend Architecture
The server is built with Express.js in TypeScript, serving both API endpoints and static assets. It uses a layered architecture with:

- Route handlers in `server/routes.ts` that define REST API endpoints
- Storage abstraction layer (`IStorage` interface) currently implemented with in-memory storage (`MemStorage`)
- Shared schema definitions using Drizzle ORM and Zod for type safety between client and server

The API follows RESTful conventions with endpoints for cities (`/api/cities`), courts (`/api/courts`), and voting functionality for busy level tracking.

## Data Storage Solutions
Currently uses in-memory storage for development with plans to migrate to PostgreSQL. The schema is defined using Drizzle ORM with the following main entities:
- Cities (slug, name, state)
- Courts (location data, amenities like lights/surface/hoops count)
- Court votes (for busy level tracking with timestamps)
- Users (basic authentication schema ready)

Data is seeded with sample courts across the four target cities, each with realistic location data and amenities.

## Authentication and Authorization
Basic user schema is defined but not currently implemented. The app uses localStorage for favorites functionality without requiring user accounts, following the MVP approach of shipping core features first.

## Real-time Features
Court busy levels are determined by recent user votes (within 30 minutes) using a simple voting system. Users can vote on whether a court is "DEAD" (low), "POPPIN'" (medium), or "PACKED" (high) activity level.

# External Dependencies

## UI Framework
- **React 18** with TypeScript for component development
- **shadcn/ui + Radix UI** for accessible component primitives
- **Tailwind CSS** for styling with custom design system
- **Wouter** for lightweight client-side routing
- **TanStack Query** for server state management and caching

## Database and ORM
- **Neon Database** (PostgreSQL) configured but using in-memory storage for development
- **Drizzle ORM** for type-safe database operations and migrations
- **Drizzle Zod** for runtime validation and schema inference

## Build Tools and Development
- **Vite** for build tooling and development server
- **TypeScript** for type safety across the full stack
- **ESBuild** for production server bundling

## Video Integration
Currently uses **YouTube embeds** for placeholder live streams with a fallback placeholder video URL. The video player component is designed to eventually support actual live camera feeds.

## Deployment
Configured for deployment with Node.js production server and static asset serving. Build process generates optimized client bundle and server code for production deployment.