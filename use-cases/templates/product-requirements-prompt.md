# Product Requirements Prompt (PRP) Template

## Project Overview

### Project Name
[Enter the name of your project/feature]

### Project Description
[Provide a comprehensive 2-3 paragraph description of what you're building]

### Target Audience
[Define who will use this application/feature]

### Business Objectives
[List the main business goals this project will achieve]

## Technical Requirements

### Tech Stack Preferences
- **Frontend**: [ ] Next.js 14 [ ] React [ ] TypeScript [ ] Other: ________
- **Backend**: [ ] Next.js API Routes [ ] Supabase [ ] Node.js [ ] Other: ________
- **Database**: [ ] Supabase PostgreSQL [ ] MongoDB [ ] MySQL [ ] Other: ________
- **Authentication**: [ ] Supabase Auth [ ] NextAuth.js [ ] Auth0 [ ] Other: ________
- **Styling**: [ ] Tailwind CSS [ ] shadcn/ui [ ] CSS Modules [ ] Other: ________
- **State Management**: [ ] React Query [ ] Zustand [ ] Redux [ ] Context API [ ] Other: ________

### Environment & Deployment
- **Hosting**: [ ] Vercel [ ] Netlify [ ] AWS [ ] Other: ________
- **Database Hosting**: [ ] Supabase [ ] PlanetScale [ ] Railway [ ] Other: ________
- **CDN/Storage**: [ ] Supabase Storage [ ] AWS S3 [ ] Cloudinary [ ] Other: ________

## Functional Requirements

### Core Features
[List the essential features that must be implemented]

1. **Feature 1**: [Description]
   - User Story: As a [user type], I want [goal] so that [benefit]
   - Acceptance Criteria:
     - [ ] Criterion 1
     - [ ] Criterion 2
     - [ ] Criterion 3

2. **Feature 2**: [Description]
   - User Story: As a [user type], I want [goal] so that [benefit]
   - Acceptance Criteria:
     - [ ] Criterion 1
     - [ ] Criterion 2
     - [ ] Criterion 3

### Secondary Features
[List nice-to-have features for future iterations]

### User Roles & Permissions
[Define different user types and their access levels]

| Role | Permissions | Description |
|------|-------------|-------------|
| Guest | View public content | Non-authenticated users |
| User | CRUD own data | Registered users |
| Admin | Full access | System administrators |

## User Experience Requirements

### User Journey
[Describe the main user flows through your application]

1. **Onboarding Flow**
   - Landing page → Registration → Email verification → Profile setup → Dashboard

2. **Core Usage Flow**
   - [Describe main user interactions]

### UI/UX Preferences
- **Design Style**: [ ] Modern/Minimal [ ] Corporate [ ] Playful [ ] Other: ________
- **Layout**: [ ] Dashboard [ ] Landing + App [ ] Single Page [ ] Multi-page
- **Mobile Responsiveness**: [ ] Mobile-first [ ] Desktop-first [ ] Progressive enhancement
- **Accessibility**: [ ] WCAG 2.1 AA [ ] Basic accessibility [ ] Screen reader support

## Data Architecture

### Data Models
[Define your main data entities]

```typescript
// Example User Profile
interface UserProfile {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  created_at: string
  updated_at: string
  role: 'user' | 'admin'
}

// Add other data models here
```

### Database Schema Requirements
- [ ] User authentication and profiles
- [ ] Content management
- [ ] File uploads
- [ ] Activity logging
- [ ] Settings storage
- [ ] Other: ________

### Data Relationships
[Describe how your data entities relate to each other]

## Security & Compliance

### Authentication Requirements
- [ ] Email/password authentication
- [ ] OAuth (Google, GitHub, etc.)
- [ ] Magic link authentication
- [ ] Two-factor authentication
- [ ] Role-based access control (RBAC)

### Data Security
- [ ] Data encryption at rest
- [ ] Secure API endpoints
- [ ] Input validation and sanitization
- [ ] Rate limiting
- [ ] CSRF protection
- [ ] XSS protection

### Compliance Requirements
- [ ] GDPR compliance
- [ ] CCPA compliance
- [ ] SOC 2 compliance
- [ ] Other: ________

## Performance Requirements

### Performance Targets
- Page load time: [target, e.g., < 2 seconds]
- API response time: [target, e.g., < 500ms]
- Concurrent users: [target, e.g., 1000 users]
- Uptime: [target, e.g., 99.9%]

### Optimization Requirements
- [ ] Server-side rendering (SSR)
- [ ] Static site generation (SSG)
- [ ] Image optimization
- [ ] Code splitting
- [ ] Caching strategy
- [ ] CDN integration

## Integration Requirements

### Third-party Services
[List external services you need to integrate]

- [ ] Payment processing (Stripe, PayPal)
- [ ] Email service (SendGrid, AWS SES)
- [ ] Analytics (Google Analytics, Mixpanel)
- [ ] Monitoring (Sentry, LogRocket)
- [ ] Other: ________

### API Requirements
- [ ] RESTful API
- [ ] GraphQL API
- [ ] Real-time subscriptions
- [ ] Webhooks
- [ ] Rate limiting
- [ ] API versioning

## Development & Operations

### Development Workflow
- [ ] Git workflow (feature branches, etc.)
- [ ] Code review process
- [ ] Automated testing
- [ ] Continuous integration
- [ ] Deployment automation

### Testing Requirements
- [ ] Unit tests
- [ ] Integration tests
- [ ] End-to-end tests
- [ ] Performance tests
- [ ] Security tests

### Monitoring & Analytics
- [ ] Application monitoring
- [ ] Error tracking
- [ ] User analytics
- [ ] Performance monitoring
- [ ] Security monitoring

## Constraints & Assumptions

### Technical Constraints
[List any technical limitations or requirements]

### Budget Constraints
[Any cost considerations or limitations]

### Timeline Constraints
[Project deadlines and milestones]

### Resource Constraints
[Team size, skill requirements, etc.]

## Success Criteria

### Key Performance Indicators (KPIs)
[How will you measure success?]

1. **User Engagement**
   - Daily active users: [target]
   - Session duration: [target]
   - Feature adoption rate: [target]

2. **Technical Performance**
   - Page load speed: [target]
   - Error rate: [target]
   - Uptime: [target]

3. **Business Metrics**
   - Conversion rate: [target]
   - User retention: [target]
   - Revenue/cost savings: [target]

## Additional Context

### Inspiration & References
[Links to similar applications or design inspiration]

### Special Considerations
[Any unique requirements or edge cases]

### Future Roadmap
[Planned features for future versions]

---

## Implementation Notes for Claude Code

### Preferred Code Patterns
[Specify any coding patterns or conventions you prefer]

### Testing Approach
[Describe your preferred testing strategy]

### Documentation Requirements
[Specify what documentation you need]

### Code Review Criteria
[What should be checked during code reviews]

---

*This PRP template should be filled out completely before starting development. Each section provides crucial context for Claude Code to deliver exactly what you need.*