# Coding Standard

- **TypeScript Only**: All files must be `.ts` or `.tsx`.
- **Strict Typing**: No `any`. Use properly defined interfaces in `src/interfaces/` or `src/types/`.
- **Functional Components**: Use React Functional Components and hooks. No class components.
- **Tailwind for Styling**: Use utility classes. Extract to CSS variables in `src/styles/index.css` only for design tokens.
- **Absolute Imports**: Use `@/` alias for `src/` directory.
