# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Next.js 14 + Supabase context engineering template** designed for flexible web application development. It implements context engineering principles to provide AI assistants with comprehensive project understanding.

**Key Technologies:**
- Next.js 14 (App Router)
- TypeScript (strict mode)
- Supabase (PostgreSQL + Auth)
- Tailwind CSS
- React Query + Zustand (state management)

## Project Architecture

### Directory Structure
```
├── examples/                  # Reference implementations (DO NOT MODIFY)
│   ├── auth/                  # Authentication patterns
│   ├── components/            # UI component examples
│   ├── hooks/                 # Custom React hooks
│   ├── utils/                 # Utility functions
│   └── database/              # Schema and migrations
├── use-cases/                 # Product requirements
│   └── templates/             # PRP and feature templates
├── .claude/                   # AI configuration
├── app/                       # Next.js 14 App Router (create as needed)
├── components/                # Project-specific components
├── lib/                       # Project utilities and configurations
└── types/                     # TypeScript definitions
```

### Code Organization Principles
- **Examples directory**: Reference implementations - never modify, only copy/adapt
- **Feature-first structure**: Group related functionality together
- **Separation of concerns**: Separate auth, data, UI, and business logic
- **Type safety**: Comprehensive TypeScript coverage

## Development Commands

### Essential Commands
```bash
npm run dev                    # Development server
npm run build                  # Production build
npm run start                  # Production server
npm run lint                   # ESLint check
npm run type-check             # TypeScript compilation
npm run format                 # Prettier formatting
```

### Database Operations
```bash
supabase db start              # Local Supabase instance
supabase db push               # Apply schema changes
supabase gen types typescript --local > types/database.ts  # Generate types
```

### Testing
```bash
npm run test                   # Unit tests
npm run test:watch             # Watch mode
npm run test:e2e               # End-to-end tests
```

## Code Conventions

### File Naming
- **Components**: PascalCase (`AuthForm.tsx`)
- **Utilities**: camelCase (`supabaseClient.ts`)
- **Pages**: kebab-case (`user-profile.tsx`)
- **Constants**: UPPER_SNAKE_CASE (`API_ENDPOINTS.ts`)

### TypeScript Guidelines
- Use strict mode (enabled by default)
- Define interfaces for all data structures
- Use Supabase generated types for database operations
- Prefer `type` over `interface` for unions and computed types
- Use `const assertions` for immutable data

### Import Organization
```typescript
// 1. External libraries
import React from 'react'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'

// 2. Internal utilities and types
import { Database } from '@/types/database'
import { cn } from '@/lib/utils'

// 3. Components
import { Button } from '@/components/ui/button'

// 4. Relative imports
import './styles.css'
```

## Authentication Patterns

### Client Components
```typescript
// Use the example pattern from examples/auth/supabase-auth-client.ts
import { useSupabaseAuth } from '@/examples/auth/supabase-auth-client'

const { signIn, signUp, signOut } = useSupabaseAuth()
```

### Server Components
```typescript
// Use the example pattern from examples/auth/supabase-server.ts
import { getServerUser } from '@/examples/auth/supabase-server'

const user = await getServerUser()
```

## Database Integration

### Type Generation
Always generate types after schema changes:
```bash
supabase gen types typescript --local > types/database.ts
```

### Query Patterns
Use the React Query patterns from `examples/hooks/use-supabase-query.ts`:
```typescript
// For data fetching
const { data, isLoading } = useSupabaseQuery('profiles', {
  filters: { role: 'user' },
  orderBy: { column: 'created_at', ascending: false }
})

// For mutations
const mutation = useSupabaseMutation('profiles', 'update')
```

### Row Level Security (RLS)
- Always enable RLS on new tables
- Create specific policies for different user roles
- Use the patterns in `examples/database/supabase-migrations.sql`

## Component Development

### Component Structure
```typescript
interface ComponentProps {
  // Define props with proper TypeScript
}

export default function Component({ prop }: ComponentProps) {
  // Component logic
  return (
    // JSX with proper accessibility
  )
}
```

### Styling Guidelines
- Use Tailwind CSS utility classes
- Create custom components for repeated patterns
- Use CSS variables for theme consistency
- Implement responsive design (mobile-first)

## Error Handling

### Client-Side Errors
```typescript
try {
  const { data, error } = await supabaseOperation()
  if (error) throw error
  return data
} catch (error) {
  console.error('Operation failed:', error)
  // Handle error appropriately
}
```

### Server-Side Errors
```typescript
// API routes should return proper HTTP status codes
return NextResponse.json(
  { error: 'Unauthorized' },
  { status: 401 }
)
```

## Testing Requirements

### Unit Tests
- Test all utility functions
- Test component rendering and behavior
- Mock external dependencies (Supabase, APIs)

### Integration Tests
- Test API endpoints
- Test database operations
- Test authentication flows

### E2E Tests
- Test complete user workflows
- Test critical business processes
- Test responsive design

## Security Guidelines

### Environment Variables
- Never commit secrets to version control
- Use `.env.local` for local development
- Validate environment variables at startup

### Data Validation
```typescript
import { z } from 'zod'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
})
```

### API Security
- Validate all inputs
- Implement rate limiting
- Use CORS appropriately
- Authenticate all protected endpoints

## Performance Optimization

### Next.js Specific
- Use `loading.tsx` and `error.tsx` files
- Implement proper caching strategies
- Use `Suspense` for loading states
- Optimize images with `next/image`

### Database Performance
- Use proper indexing (see migration examples)
- Implement pagination for large datasets
- Use database views for complex queries
- Monitor query performance

## Context Engineering

### Using Templates
1. **Start with PRP**: Fill out `use-cases/templates/product-requirements-prompt.md`
2. **Feature Requests**: Use `use-cases/templates/initial-feature-request.md`
3. **Reference Examples**: Copy patterns from `examples/` directory
4. **Follow Conventions**: Maintain consistency with existing code

### AI Assistant Guidelines
- Always read existing code patterns before implementing new features
- Use the examples directory as the source of truth for patterns
- Follow the established file structure and naming conventions
- Implement comprehensive error handling and loading states
- Write tests for new functionality
- Update types after database schema changes

## Common Patterns

### Form Handling
```typescript
// Use React Hook Form with Zod validation
const form = useForm<FormData>({
  resolver: zodResolver(schema),
  defaultValues: {}
})
```

### State Management
```typescript
// Use Zustand for global state
import { create } from 'zustand'

interface Store {
  // Define store interface
}

export const useStore = create<Store>((set, get) => ({
  // Store implementation
}))
```

### Loading States
```typescript
// Implement proper loading and error states
if (isLoading) return <div>Loading...</div>
if (error) return <div>Error: {error.message}</div>
return <div>{/* Content */}</div>
```

## Deployment Considerations

### Environment Setup
- Configure proper environment variables for each environment
- Set up database migrations pipeline
- Configure monitoring and error tracking
- Set up CI/CD pipeline

### Performance Monitoring
- Monitor Core Web Vitals
- Track database query performance
- Monitor error rates and response times
- Set up alerts for critical issues

Remember: This template is designed to be flexible and scalable. Start with the examples, adapt patterns to your needs, and maintain consistency throughout the codebase.