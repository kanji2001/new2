# New Project - Planetskool Micro-Frontend

A micro-frontend application for project management within the Planetskool ecosystem.

## 🚀 Quick Start

### Development
```bash
# From monorepo root
npm run dev

# Or run this app only
cd apps/new-project
npm run dev
```

The app will be available at: **http://localhost:3010**

### Production Build
```bash
npm run build
```

## 🏗️ Architecture

- **Port**: 3010 (Development), 3010 (Preview)
- **Domain**: https://new-project.planetskool.com (Production)
- **Module Federation**: Exposes `./App` component
- **Remote Name**: `newProject`

## 🔐 Authentication

This app uses the centralized `@planetskool/auth` package with:
- **AuthBoundary**: Wraps the entire app to enforce authentication
- **useAuth**: Hook to access current user and auth state
- **AppHeader**: Standard Planetskool header with profile, apps menu, and notifications

### Authentication Flow
1. User must be logged in to access the app
2. If not authenticated, AuthBoundary shows login/signup UI
3. Once authenticated, user can access all app features
4. Auth state is shared across all Planetskool micro-frontends

## 📦 Dependencies

### Required Packages
- `@planetskool/auth` - Authentication system
- `@planetskool/theme` - Standardized theming
- `@planetskool/ui-components` - Shared UI components
- `@planetskool/utilities` - Common utilities

### Core Dependencies
- React 18.2
- React Router 6.30
- React Query (TanStack Query) 4.41
- Material-UI (MUI) 5.18
- TypeScript 5.2

## 🎨 Theming

Uses Planetskool standard theme:
- **Primary Color**: #3b82f6 (Blue-500)
- **Secondary Color**: #64748b (Slate-500)
- **Font**: Inter, system-ui, sans-serif

## 📁 Project Structure

```
src/
├── components/       # React components
│   └── ProjectCard.tsx
├── pages/           # Page-level components
│   ├── DashboardPage.tsx
│   └── ProjectsPage.tsx
├── App.tsx          # Root component with auth
└── main.tsx         # Entry point
```

## 🔗 Integration with App Shell

The app is integrated into the main Planetskool app-shell:

```typescript
// app-shell/vite.config.ts
remotes: {
  newProject: isProduction
    ? 'https://new-project.planetskool.com/assets/remoteEntry.js'
    : 'http://localhost:3010/assets/remoteEntry.js',
}
```

## 🛠️ Development Guidelines

### Adding New Features
1. Follow the established folder structure
2. Use TypeScript for all new files
3. Leverage shared packages from `@planetskool/*`
4. Include proper error handling and loading states
5. Maintain consistent styling with theme

### Code Standards
- Use functional components with hooks
- Implement proper TypeScript types
- Follow React best practices
- Use React Query for data fetching
- Include accessibility features

## 🚢 Deployment

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm run preview
```

### Environment Variables
- `VITE_APP_ENV=production` - Sets production mode
- Uses app-shell to determine remote URLs

## 📝 Notes

- App requires authentication - uses `@planetskool/auth`
- Shared dependencies handled by Module Federation
- Follows Planetskool architecture standards
- Port 3010 assigned for this application
