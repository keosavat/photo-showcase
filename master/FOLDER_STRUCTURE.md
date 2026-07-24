# Enterprise Folder Structure

The project follows a strict architecture designed for scalability and clean separation of concerns.

```text
photo-showcase/
├── docs/               # Additional documentation
├── master/             # Master development rules and guidelines
├── src/
│   ├── assets/         # Static assets (images, icons, global fonts)
│   ├── brand/          # Brand Kit related mock data and types
│   ├── components/     # Reusable UI components (no business logic)
│   │   ├── ui/         # Primitive components (shadcn/ui)
│   │   └── shared/     # Complex shared components
│   ├── config/         # App configuration (theme, navigation)
│   ├── constants/      # Global constants
│   ├── features/       # Feature-specific components and views
│   ├── hooks/          # Custom React hooks (UI only for Phase 1)
│   ├── interfaces/     # TypeScript interfaces
│   ├── layouts/        # Page layouts (Sidebar, Header, Main)
│   ├── mock/           # JSON mock data for Phase 1
│   ├── pages/          # Top-level page components
│   ├── preview/        # Preview Engine components
│   ├── styles/         # Global CSS and Tailwind directives
│   ├── templates/      # Template Engine components
│   ├── theme/          # Theme provider and design tokens
│   ├── types/          # TypeScript types
│   └── utils/          # Utility functions
├── public/             # Public static assets
└── ...
```
