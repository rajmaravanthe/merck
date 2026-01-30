# Drug Development Portfolio Dashboard

A comprehensive clinical R&D portfolio management system for browsing, filtering, and managing drug development programs across therapeutic areas and development phases.

![Next.js](https://img.shields.io/badge/Next.js-12.3.4-black)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9.4-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.2.4-38bdf8)

## 🎯 Features

### Portfolio Management
- **Browse Programs**: View all drug development programs with key metrics
- **Advanced Filtering**: Filter by phase, therapeutic area, risk level, and priority
- **Search**: Full-text search across program names, codes, and descriptions
- **Pagination**: Efficient browsing of large datasets (50+ programs)

### Program Details
- **Comprehensive Views**: Detailed program information including studies and milestones
- **Enrollment Tracking**: Visual progress bars for enrollment metrics
- **Study Management**: View all associated clinical studies with status tracking
- **Milestone Tracking**: Monitor key program milestones and deliverables

### Authorization & Editing
- **Role-Based Access**: Four user roles (Viewer, Editor, Portfolio Manager, Admin)
- **Metadata Editing**: Edit program information (for authorized users)
- **Permission Controls**: View-only or edit access based on user role

### Performance
- **Optimized Rendering**: Memoization and pagination for large datasets
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Fast Load Times**: Code splitting and optimized builds

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ (tested with Node 14.15.3)
- npm 6+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd drug-development-portfolio-dashboard

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
├── components/          # Reusable React components
│   ├── Layout.tsx      # Main layout wrapper
│   ├── ProgramCard.tsx # Program card component
│   └── FilterPanel.tsx # Filter controls
├── docs/               # Documentation
│   ├── USER_GUIDE.md
│   ├── TECHNICAL_DOCUMENTATION.md
│   └── ARCHITECTURE_DECISIONS.md
├── lib/                # Utilities and helpers
│   ├── mockData.ts     # Synthetic data generation
│   └── authContext.tsx # Authentication context
├── pages/              # Next.js pages (routes)
│   ├── _app.tsx        # App wrapper
│   ├── index.tsx       # Portfolio dashboard
│   └── programs/[id].tsx # Program detail page
├── types/              # TypeScript definitions
│   └── index.ts        # Core type definitions
└── styles/             # Global styles
    └── globals.css     # Tailwind imports
```

## 🛠️ Technology Stack

- **Framework**: Next.js 12.3.4
- **UI Library**: React 18.2.0
- **Language**: TypeScript 4.9.4
- **Styling**: Tailwind CSS 3.2.4
- **State Management**: React Hooks + Context API

## 📊 Data Model

### Core Entities
- **Program**: Drug development program (asset)
- **Study**: Clinical study within a program
- **Milestone**: Key deliverable or checkpoint
- **User**: System user with role-based permissions

### Development Phases
Discovery → Preclinical → Phase I → Phase II → Phase III → NDA/BLA → Approved → Post-Market

### Therapeutic Areas
Oncology, Immunology, Cardiovascular, Neuroscience, Infectious Disease, Metabolic Disorders, Rare Diseases, Respiratory

## 👥 User Roles

| Role | Permissions |
|------|-------------|
| **Viewer** | Browse and view all program information |
| **Editor** | View and edit program metadata |
| **Portfolio Manager** | Full access to view and edit programs |
| **Admin** | Complete system access with administrative privileges |

## 📖 Documentation

- **[User Guide](docs/USER_GUIDE.md)**: End-user documentation for portfolio managers
- **[Technical Documentation](docs/TECHNICAL_DOCUMENTATION.md)**: Architecture, data models, and development guide
- **[Architecture Decisions](docs/ARCHITECTURE_DECISIONS.md)**: Rationale for key technical decisions

## 🔒 Security & Compliance

### Current Implementation (Demo)
- Synthetic data only (no real patient data)
- No PII/PHI
- Client-side only application

### Production Recommendations
- Implement OAuth 2.0 or SAML authentication
- Enforce role-based access control on backend
- Encrypt data in transit and at rest
- Follow HIPAA/GDPR compliance requirements
- Implement audit logging

## 🎨 Design Principles

1. **User-Centric**: Designed for portfolio managers' daily workflows
2. **Performance**: Optimized for large datasets (50+ programs, 100+ studies)
3. **Accessibility**: Responsive design, keyboard navigation
4. **Maintainability**: TypeScript, component-based architecture
5. **Scalability**: Ready for backend integration

## 🧪 Testing

### Current Status
- Manual testing completed
- Synthetic data with 50 programs, 100+ studies

### Future Testing Strategy
- Unit tests with Jest and React Testing Library
- Integration tests for user workflows
- E2E tests with Cypress
- Performance testing with large datasets

## 🚢 Deployment

### Recommended Platform: Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Alternative Platforms
- AWS Amplify
- Netlify
- Docker container

## 🔮 Future Enhancements

### Planned Features
1. **Backend Integration**: REST API or GraphQL
2. **Real-Time Updates**: WebSocket connections
3. **Advanced Visualizations**: Charts, timelines, heat maps
4. **Export Functionality**: PDF reports, Excel exports
5. **Collaboration**: Comments, notifications, activity feeds
6. **Advanced Analytics**: Predictive modeling, risk analysis

## 📝 License

Proprietary - All rights reserved

## 👨‍💻 Development Team

**Maintained by**: Clinical R&D IT Team  
**Version**: 1.0  
**Last Updated**: January 2026

## 🤝 Contributing

This is a proprietary internal application. For questions or support:
- Email: support@example.com
- Internal Wiki: [Link to internal documentation]

---

**Note**: This application uses synthetic data for demonstration purposes. No real patient data or PHI is included.

