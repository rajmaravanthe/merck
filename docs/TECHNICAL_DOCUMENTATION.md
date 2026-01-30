# Drug Development Portfolio Dashboard - Technical Documentation

## Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [Technology Stack](#technology-stack)
3. [Data Models](#data-models)
4. [Project Structure](#project-structure)
5. [Key Components](#key-components)
6. [State Management](#state-management)
7. [Performance Optimizations](#performance-optimizations)
8. [Deployment](#deployment)
9. [Development Guide](#development-guide)

## Architecture Overview

### System Architecture

The Drug Development Portfolio Dashboard is built as a modern single-page application (SPA) using Next.js with server-side rendering capabilities. The architecture follows a component-based design pattern with clear separation of concerns.

```
┌─────────────────────────────────────────────────┐
│           Browser (Client)                      │
│  ┌──────────────────────────────────────────┐  │
│  │  React Components                        │  │
│  │  - Layout                                │  │
│  │  - Pages (Portfolio, Program Detail)    │  │
│  │  - UI Components (Cards, Filters)       │  │
│  └──────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────┐  │
│  │  State Management                        │  │
│  │  - React Hooks (useState, useMemo)      │  │
│  │  - Context API (Auth)                   │  │
│  └──────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────┐
│           Next.js Server                        │
│  - Server-Side Rendering (SSR)                  │
│  - API Routes (Future)                          │
│  - Static Generation                            │
└─────────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────┐
│           Data Layer (Current: Mock)            │
│  - Synthetic Data Generation                    │
│  - Future: REST API / GraphQL                   │
│  - Future: Database (PostgreSQL/MongoDB)        │
└─────────────────────────────────────────────────┘
```

### Design Decisions

#### 1. Next.js Framework
**Rationale**: 
- Built-in SSR for improved performance and SEO
- File-based routing for intuitive page structure
- Optimized production builds
- Easy deployment to Vercel or other platforms

#### 2. TypeScript
**Rationale**:
- Type safety reduces runtime errors
- Better IDE support and autocomplete
- Self-documenting code through interfaces
- Easier refactoring and maintenance

#### 3. Tailwind CSS
**Rationale**:
- Utility-first approach for rapid UI development
- Consistent design system
- Small bundle size with purging
- Responsive design made easy
- No CSS naming conflicts

#### 4. Client-Side State Management
**Rationale**:
- React hooks (useState, useMemo) for local state
- Context API for global state (authentication)
- No external state library needed for current scope
- Reduces bundle size and complexity

#### 5. Mock Data Generation
**Rationale**:
- Realistic synthetic data for demonstration
- No backend dependency for initial development
- Easy to replace with real API calls
- Supports testing with large datasets (50+ programs)

## Technology Stack

### Core Technologies
- **Next.js 12.3.4**: React framework with SSR
- **React 18.2.0**: UI library
- **TypeScript 4.9.4**: Type-safe JavaScript
- **Tailwind CSS 3.2.4**: Utility-first CSS framework

### Development Tools
- **Node.js 14+**: Runtime environment
- **npm**: Package manager
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixing

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Data Models

### Core Entities

#### Program
Represents a drug development program (asset).

```typescript
interface Program {
  id: string;                    // Unique identifier
  code: string;                  // Program code (e.g., "MRK-001")
  name: string;                  // Program name
  description: string;           // Detailed description
  therapeuticArea: TherapeuticArea;
  phase: DevelopmentPhase;
  indication: string;            // Target disease/condition
  mechanism: string;             // Mechanism of action
  programLead: string;           // Lead scientist/manager
  startDate: string;             // ISO date string
  lastUpdated: string;           // ISO date string
  studies: Study[];              // Associated clinical studies
  totalEnrollment: number;       // Current total enrollment
  targetEnrollment: number;      // Target enrollment
  keyMilestones: Milestone[];    // Program-level milestones
  riskLevel: 'Low' | 'Medium' | 'High';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
}
```

#### Study
Represents a clinical study within a program.

```typescript
interface Study {
  id: string;
  studyId: string;               // Clinical trial ID (e.g., NCT number)
  title: string;
  phase: DevelopmentPhase;
  status: StudyStatus;
  indication: string;
  startDate: string;
  estimatedCompletionDate: string;
  actualCompletionDate?: string;
  enrollmentTarget: number;
  enrollmentCurrent: number;
  sites: number;                 // Number of study sites
  principalInvestigator: string;
  milestones: Milestone[];
}
```

#### Milestone
Represents a key milestone or deliverable.

```typescript
interface Milestone {
  id: string;
  name: string;
  description: string;
  targetDate: string;
  actualDate?: string;
  status: MilestoneStatus;
  owner: string;
}
```

### Enumerations

```typescript
type DevelopmentPhase = 
  | 'Discovery' | 'Preclinical' | 'Phase I' 
  | 'Phase II' | 'Phase III' | 'NDA/BLA' 
  | 'Approved' | 'Post-Market';

type TherapeuticArea =
  | 'Oncology' | 'Immunology' | 'Cardiovascular'
  | 'Neuroscience' | 'Infectious Disease'
  | 'Metabolic Disorders' | 'Rare Diseases' | 'Respiratory';

type StudyStatus =
  | 'Planning' | 'Recruiting' | 'Active'
  | 'Completed' | 'On Hold' | 'Terminated';

type MilestoneStatus =
  | 'Not Started' | 'In Progress' | 'Completed'
  | 'Delayed' | 'At Risk';

type UserRole =
  | 'Viewer' | 'Editor' | 'Portfolio Manager' | 'Admin';
```

## Project Structure

```
/
├── components/           # Reusable React components
│   ├── Layout.tsx       # Main layout wrapper
│   ├── ProgramCard.tsx  # Program card component
│   └── FilterPanel.tsx  # Filter controls
├── docs/                # Documentation
│   ├── USER_GUIDE.md
│   └── TECHNICAL_DOCUMENTATION.md
├── lib/                 # Utility functions and helpers
│   ├── mockData.ts      # Synthetic data generation
│   └── authContext.tsx  # Authentication context
├── pages/               # Next.js pages (routes)
│   ├── _app.tsx         # App wrapper
│   ├── index.tsx        # Portfolio dashboard
│   └── programs/
│       └── [id].tsx     # Program detail page
├── public/              # Static assets
├── styles/              # Global styles
│   └── globals.css      # Tailwind imports and global CSS
├── types/               # TypeScript type definitions
│   └── index.ts         # Core type definitions
├── next.config.js       # Next.js configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies and scripts
```

## Key Components

### Layout Component (`components/Layout.tsx`)
Main application layout providing consistent header, navigation, and footer.

**Features**:
- Responsive header with branding
- User profile display
- Navigation links
- Footer with disclaimer

### ProgramCard Component (`components/ProgramCard.tsx`)
Displays program summary information in a card format.

**Props**:
- `program: Program` - Program data to display

**Features**:
- Color-coded priority and risk badges
- Enrollment progress visualization
- Clickable card linking to detail page
- Responsive grid layout

### FilterPanel Component (`components/FilterPanel.tsx`)
Provides filtering controls for the portfolio view.

**Props**:
- `filters: FilterState` - Current filter state
- `onFilterChange: (filters: FilterState) => void` - Filter change handler

**Features**:
- Text search
- Multi-select dropdowns for phase, therapeutic area, risk, priority
- Clear all filters button
- Responsive layout

## State Management

### Local State (React Hooks)

#### Portfolio Page
```typescript
const [filters, setFilters] = useState<FilterState>({
  phase: 'All',
  therapeuticArea: 'All',
  searchTerm: '',
  riskLevel: 'All',
  priority: 'All',
});
const [currentPage, setCurrentPage] = useState(1);
```

#### Program Detail Page
```typescript
const [isEditing, setIsEditing] = useState(false);
const [editedProgram, setEditedProgram] = useState<Program | null>(null);
```

### Global State (Context API)

#### Authentication Context
```typescript
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  canEdit: () => boolean;
}
```

**Usage**:
```typescript
const { user, canEdit } = useAuth();
```

## Performance Optimizations

### 1. Memoization
Uses `useMemo` to prevent unnecessary recalculations:

```typescript
const filteredPrograms = useMemo(() => {
  return mockPrograms.filter((program) => {
    // Filter logic
  });
}, [filters]);
```

### 2. Pagination
Displays 12 programs per page to reduce DOM size:
- Improves initial render time
- Reduces memory usage
- Better user experience with large datasets

### 3. Code Splitting
Next.js automatically code-splits pages:
- Each page is a separate bundle
- Lazy loading of routes
- Reduced initial bundle size

### 4. Image Optimization
Ready for Next.js Image component:
- Automatic image optimization
- Lazy loading
- Responsive images

### 5. CSS Purging
Tailwind CSS purges unused styles in production:
- Significantly smaller CSS bundle
- Faster page loads

## Deployment

### Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Access at http://localhost:3000
```

### Production Build

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

### Environment Variables
Create `.env.local` for environment-specific configuration:

```env
# API Configuration (future)
NEXT_PUBLIC_API_URL=https://api.example.com

# Authentication (future)
NEXT_PUBLIC_AUTH_DOMAIN=auth.example.com
```

### Deployment Platforms

#### Vercel (Recommended)
1. Connect GitHub repository
2. Configure build settings (auto-detected)
3. Deploy with one click
4. Automatic deployments on git push

#### Other Platforms
- **AWS Amplify**: Full-stack deployment
- **Netlify**: Static site hosting
- **Docker**: Containerized deployment

```dockerfile
# Example Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Development Guide

### Getting Started

1. **Clone Repository**
```bash
git clone <repository-url>
cd drug-development-portfolio-dashboard
```

2. **Install Dependencies**
```bash
npm install
```

3. **Run Development Server**
```bash
npm run dev
```

4. **Open Browser**
Navigate to `http://localhost:3000`

### Adding New Features

#### Adding a New Page
1. Create file in `pages/` directory
2. Export default React component
3. Wrap with Layout component
4. Add navigation link if needed

#### Adding a New Component
1. Create file in `components/` directory
2. Define TypeScript interface for props
3. Export component
4. Import and use in pages

#### Adding New Data Fields
1. Update type definitions in `types/index.ts`
2. Update mock data generator in `lib/mockData.ts`
3. Update UI components to display new fields

### Code Style Guidelines

#### TypeScript
- Use explicit types for function parameters and return values
- Define interfaces for all component props
- Avoid `any` type

#### React
- Use functional components with hooks
- Extract reusable logic into custom hooks
- Keep components focused and single-purpose

#### CSS
- Use Tailwind utility classes
- Follow mobile-first responsive design
- Use consistent spacing scale

### Testing Strategy

#### Unit Tests (Future)
```bash
npm install --save-dev jest @testing-library/react
```

Test files: `*.test.tsx` or `*.spec.tsx`

#### Integration Tests (Future)
- Test user workflows
- Test filter combinations
- Test navigation

#### E2E Tests (Future)
```bash
npm install --save-dev cypress
```

### API Integration (Future)

When connecting to a real backend:

1. **Create API Client**
```typescript
// lib/api.ts
export async function getPrograms(): Promise<Program[]> {
  const response = await fetch('/api/programs');
  return response.json();
}
```

2. **Update Pages to Use API**
```typescript
export async function getServerSideProps() {
  const programs = await getPrograms();
  return { props: { programs } };
}
```

3. **Add Error Handling**
```typescript
try {
  const programs = await getPrograms();
} catch (error) {
  console.error('Failed to fetch programs:', error);
}
```

## Security Considerations

### Current Implementation
- No sensitive data (synthetic data only)
- Client-side only (no backend)
- No authentication required (demo mode)

### Production Recommendations

1. **Authentication**
   - Implement OAuth 2.0 or SAML
   - Use secure session management
   - Implement CSRF protection

2. **Authorization**
   - Enforce role-based access control on backend
   - Validate permissions server-side
   - Audit user actions

3. **Data Protection**
   - Encrypt data in transit (HTTPS)
   - Encrypt sensitive data at rest
   - Implement data retention policies
   - Follow HIPAA/GDPR compliance if applicable

4. **Input Validation**
   - Sanitize user inputs
   - Validate on both client and server
   - Prevent XSS and injection attacks

## Troubleshooting

### Common Issues

#### Build Errors
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

#### TypeScript Errors
```bash
# Check TypeScript configuration
npx tsc --noEmit
```

#### Styling Issues
```bash
# Rebuild Tailwind CSS
npm run dev
```

## Future Enhancements

### Planned Features
1. **Backend Integration**
   - REST API or GraphQL
   - Real-time data updates
   - Data persistence

2. **Advanced Visualizations**
   - Enrollment trend charts
   - Timeline views
   - Risk heat maps

3. **Export Functionality**
   - PDF reports
   - Excel exports
   - Data visualization exports

4. **Collaboration Features**
   - Comments and notes
   - Activity feed
   - Notifications

5. **Advanced Filtering**
   - Saved filter presets
   - Complex query builder
   - Custom views

## Support and Maintenance

### Version Control
- Use semantic versioning (MAJOR.MINOR.PATCH)
- Maintain changelog
- Tag releases

### Monitoring (Production)
- Error tracking (e.g., Sentry)
- Performance monitoring
- User analytics

### Documentation Updates
- Update docs with each feature addition
- Maintain API documentation
- Keep README current

---

**Version**: 1.0
**Last Updated**: January 2026
**Maintained by**: Clinical R&D IT Team
**License**: Proprietary

