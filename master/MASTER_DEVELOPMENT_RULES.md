# Master Development Rules

These rules are permanent standards for all developers (human and AI) working on PhotoShop Enterprise DAMS v2.

## 1. Core Principle
Phase 1 is strictly a Premium UI/UX Prototype. 
- NO backend code.
- NO real API calls.
- NO database integration.
- NO authentication logic.
- NO AI processing.

## 2. Component Architecture
- All UI components MUST be highly reusable and placed in `src/components/`.
- No duplicated UI elements. If you use a button, use the shared `<Button />` component.
- Every component must have clear TypeScript interfaces.

## 3. Mock Data Strictness
- All screens must be driven by JSON mock data located in `src/mock/`.
- Absolutely NO hardcoded values (text, colors, images) inside React components.
- Components must consume data via props.

## 4. Design Token System
- All styling must use centralized design tokens defined in Tailwind config and CSS variables (`src/styles/`).
- Do not use arbitrary values like `w-[120px]` or `bg-[#1a1a1a]` unless absolutely necessary and documented.

## 5. Placeholder Strategy
- Future features (Export, Save, AI, Cloud) must have UI placeholders.
- Use explicit comments for Claude in Phase 2:
  ```typescript
  // Claude Hook
  // API Placeholder
  ```
