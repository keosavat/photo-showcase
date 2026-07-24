# Component Guide

## Anatomy of a Component

Every component in `src/components/` should follow this structure:

```typescript
import React from 'react';
import { cn } from '@/utils/cn'; // For Tailwind class merging

// 1. Interfaces
export interface MyComponentProps {
  title: string;
  className?: string;
  // Claude Hook: Add API callback types here in Phase 2
  // onSave?: (id: string) => Promise<void>;
}

// 2. Component Definition
export const MyComponent: React.FC<MyComponentProps> = ({ title, className }) => {
  // 3. State (UI state only)
  const [isOpen, setIsOpen] = React.useState(false);

  // 4. Render
  return (
    <div className={cn("base-classes", className)}>
      {title}
    </div>
  );
};
```

## Reusability Rule
If a UI element is used in more than one place, it MUST be extracted to `src/components/shared/`.
