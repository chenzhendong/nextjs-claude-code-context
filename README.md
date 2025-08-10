# Next.js + Supabase Context Engineering Template

A comprehensive, flexible template for building modern web applications with Next.js 14 and Supabase, designed specifically for optimal AI-assisted development with Claude Code.

## 🎯 Purpose

This template implements **context engineering principles** to provide AI assistants with comprehensive project understanding, enabling more accurate and efficient development assistance. It's designed to be flexible and adaptable for various web application use cases.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm
- Supabase account (for database and auth)

### Setup

1. **Clone this template**
   ```bash
   git clone <your-repo-url>
   cd your-project-name
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or  
   pnpm install
   ```

3. **Configure Supabase**
   ```bash
   # Create .env.local file
   cp .env.example .env.local
   
   # Add your Supabase credentials
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Set up database schema**
   ```bash
   # Apply the example migrations in examples/database/
   # Or use Supabase CLI:
   supabase db push
   ```

## 📁 Project Structure

```
├── .claude/                    # AI assistant configuration
│   ├── commands/              # Custom AI workflow scripts
│   └── settings.local.json    # AI interaction preferences
├── examples/                  # Reference implementations
│   ├── auth/                  # Authentication patterns
│   ├── components/            # Reusable UI components
│   ├── hooks/                 # Custom React hooks
│   ├── utils/                 # Utility functions
│   └── database/              # Database schemas & migrations
├── use-cases/                 # Product requirements & templates
│   └── templates/             # PRP and feature request templates
├── config/                    # Configuration files
├── docs/                      # Project documentation
├── CLAUDE.md                  # AI assistant guidelines
└── README.md                  # This file
```

## 🛠 Technology Stack

### Core Technologies
- **Framework**: [Next.js 14](https://nextjs.org) with App Router
- **Language**: TypeScript
- **Database**: [Supabase](https://supabase.com) (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: [Tailwind CSS](https://tailwindcss.com)

### Recommended Additions
- **UI Components**: [shadcn/ui](https://ui.shadcn.com)
- **State Management**: [React Query](https://tanstack.com/query) + [Zustand](https://github.com/pmndrs/zustand)
- **Form Handling**: [React Hook Form](https://react-hook-form.com)
- **Validation**: [Zod](https://zod.dev)
- **Testing**: [Jest](https://jestjs.io) + [Testing Library](https://testing-library.com)
- **E2E Testing**: [Playwright](https://playwright.dev)

## 📚 Available Examples

### Authentication
- **Client-side auth**: `examples/auth/supabase-auth-client.ts`
- **Server-side auth**: `examples/auth/supabase-server.ts`
- **Auth form component**: `examples/components/auth-form.tsx`

### Data Management
- **Custom React Query hooks**: `examples/hooks/use-supabase-query.ts`
- **Type definitions**: `examples/utils/supabase-types.ts`
- **Database migrations**: `examples/database/supabase-migrations.sql`

### Components
- Flexible, reusable components following Next.js 14 best practices
- TypeScript-first approach
- Tailwind CSS styling
- Accessibility considerations

## 📋 Planning Templates

### Product Requirements Prompt (PRP)
Use `use-cases/templates/product-requirements-prompt.md` for comprehensive project planning:
- Technical requirements
- User experience specifications
- Data architecture
- Security considerations
- Performance targets

### Feature Requests
Use `use-cases/templates/initial-feature-request.md` for detailed feature specifications:
- User stories and acceptance criteria
- Technical implementation details
- Testing requirements
- Security considerations

## 🤖 AI-Assisted Development

This template is optimized for AI assistants like Claude Code:

1. **Comprehensive Context**: The `CLAUDE.md` file provides project-specific guidelines
2. **Example-Driven**: Reference implementations for common patterns
3. **Structured Requirements**: Templates for clear feature specifications
4. **Best Practices**: Follows industry standards and conventions

### Using with Claude Code

1. Fill out a PRP template for your project
2. Use example code as reference for patterns
3. Create feature requests using the provided templates
4. Leverage the structured project organization for efficient development

## 🔧 Development Workflow

### Recommended Commands

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run start           # Start production server

# Code Quality
npm run lint            # Run ESLint
npm run type-check      # Run TypeScript compiler
npm run format          # Format code with Prettier

# Testing
npm run test            # Run unit tests
npm run test:watch      # Run tests in watch mode
npm run test:e2e        # Run end-to-end tests

# Database
supabase db start       # Start local Supabase
supabase db push        # Push schema changes
supabase gen types typescript --local > types/database.ts
```

### Code Standards

- **TypeScript**: Strict mode enabled
- **ESLint**: Extended from Next.js recommended
- **Prettier**: Consistent code formatting
- **File naming**: kebab-case for files, PascalCase for components
- **Import ordering**: External, internal, relative imports

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
- **Netlify**: Works with standard Next.js configuration
- **AWS**: Use AWS Amplify or custom EC2 setup
- **Railway/Render**: Good alternatives with simple setup

### Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# Optional: Additional services
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
```

## 🔒 Security Best Practices

- **Environment Variables**: Never commit secrets to version control
- **Row Level Security**: Implemented in Supabase policies
- **Input Validation**: Use Zod schemas for API validation
- **CORS**: Properly configured for production domains
- **Authentication**: Secure session management with Supabase Auth

## 📖 Documentation

### For Developers
- Review `CLAUDE.md` for project-specific guidelines
- Check `examples/` directory for implementation patterns
- Follow the coding standards outlined above

### For Product Teams
- Use PRP templates for comprehensive project planning
- Create feature requests with detailed specifications
- Reference user stories and acceptance criteria formats

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Fill out feature request template** in `use-cases/templates/`
4. **Follow coding standards** outlined in `CLAUDE.md`
5. **Write tests** for new functionality
6. **Submit a pull request**

### Contribution Guidelines

- Use the provided templates for planning
- Follow TypeScript and Next.js best practices
- Write comprehensive tests
- Update documentation as needed
- Ensure all checks pass before submitting PR

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by [context engineering principles](https://github.com/coleam00/context-engineering-intro)
- Built on top of [Next.js](https://nextjs.org) and [Supabase](https://supabase.com)
- Community examples and best practices from the Next.js ecosystem

## 📞 Support

- **Issues**: Create an issue in the GitHub repository
- **Discussions**: Use GitHub Discussions for questions
- **Documentation**: Check the `docs/` directory for detailed guides

---

**Happy coding! 🚀**

*This template is designed to grow with your project. Start simple, add complexity as needed, and always maintain clear documentation for optimal AI assistance.*