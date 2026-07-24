# Design System

This document outlines the centralized design token system used in PhotoShop Enterprise DAMS v2. 
All UI components must reference these tokens. No hardcoded values are allowed.

## 1. Color Tokens (Tailwind)

### Primary Colors
- `primary-white`: `#FFFFFF`
- `primary-black`: `#000000`
- `primary-graphite`: `#1C1C1E`
- `primary-champagne`: `#F7E7CE`
- `primary-navy`: `#000080`
- `primary-silver`: `#C0C0C0`

### Accent Colors
- `accent-emerald`: `#50C878`
- `accent-royal`: `#4169E1`
- `accent-gold`: `#FFD700`

### UI Background & Surface
- `bg-base`: `var(--bg-base)` (mapped to white/dark mode equiv)
- `bg-surface`: `var(--bg-surface)`
- `border-soft`: `var(--border-soft)`

## 2. Typography Tokens

### Font Families
- `font-sans`: `Inter`, `Plus Jakarta Sans`, `DM Sans`, `sans-serif`
- `font-display`: `Plus Jakarta Sans`, `sans-serif`

### Hierarchy Sizes
- `text-display`: `text-4xl` to `text-6xl`
- `text-heading`: `text-2xl` to `text-3xl`
- `text-subheading`: `text-lg` to `text-xl`
- `text-body`: `text-base`
- `text-caption`: `text-sm`

## 3. Spacing & Radius Tokens

### Spacing
- Standard Tailwind spacing scale is used (`p-4`, `m-2`, `gap-6`).

### Radius
- `rounded-xl`: Default for cards, modals, and major interactive elements to maintain the "Soft, Premium" look.
- `rounded-lg`: For smaller buttons and inputs.
- `rounded-full`: For avatars and badges.

## 4. Shadow & Elevation Tokens
- `shadow-soft`: `0 4px 20px rgba(0,0,0,0.05)` - Default for cards
- `shadow-float`: `0 10px 40px rgba(0,0,0,0.1)` - For modals and popovers
- `shadow-glass`: `backdrop-blur-md bg-white/70` - For glassmorphism effects

## 5. Animation Tokens (Framer Motion)
- `transition-fast`: `duration-200 ease-out`
- `transition-smooth`: `duration-300 ease-in-out`
- Default Framer Motion spring: `stiffness: 300, damping: 30`
