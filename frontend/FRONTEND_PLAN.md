# Frontend Implementation Plan

## Project Overview

Simple React 19 + Vite + shadcn + Tailwind v4 application with hello world functionality and error button.

## Technology Stack

- React 19.1.0
- Vite 7.0.4
- TypeScript 5.8.3
- Tailwind CSS 4.1.11
- shadcn/ui components
- Lucide React icons

## Implementation Plan

### Phase 1: Main Page Implementation

#### 1. App Component (`src/App.tsx`)

- **Purpose**: Main application entry point
- **Features**:
    - Display "Hello World" message
    - Include hazard button that throws uncaught error
- **Components Used**:
    - `Button` from shadcn/ui
    - Custom error throwing functionality
- **Styling**: Tailwind CSS classes for centering and layout

#### 2. Components Required

##### HazardButton Component (`src/components/HazardButton.tsx`)

- **Purpose**: Button that throws uncaught "Hello World" error
- **Features**:
    - Uses shadcn Button component
    - onClick handler that throws Error("Hello World")
    - NO error catching - let it crash the UI
    - Warning styling (destructive variant)
- **Dependencies**:
    - `@/components/ui/button`
    - Lucide React icon (AlertTriangle)

#### 3. Existing Infrastructure to Utilize

- **shadcn/ui Button**: Already available in `src/components/ui/button.tsx`
- **Tailwind CSS**: Already configured with v4
- **TypeScript**: Already configured
- **Existing styles**: Base styling in `src/styles/`

#### 4. File Structure

```
src/
├── App.tsx (modify existing)
├── components/
│   ├── HazardButton.tsx (create new)
│   └── ui/ (existing shadcn components)
└── styles/ (existing)
```

### Phase 2: Styling & Layout

#### 1. App Layout

- Center content vertically and horizontally
- Simple flexbox layout
- Responsive design using Tailwind classes

#### 2. Component Styling

- Use existing Tailwind theme
- Leverage shadcn design system
- Destructive button variant for hazard button

### Phase 3: Error Handling Strategy

- **Intentional NO error boundaries**
- Let the error crash the React component tree
- Error should be visible in browser console
- UI should show React error overlay in development

## Implementation Notes

- Keep it extremely simple - no additional features
- Use existing dependencies only
- Leverage pre-configured shadcn components
- Follow TypeScript best practices
- Maintain consistent code style with existing template

## Files to Modify/Create

1. **Modify**: `src/App.tsx` - Main application component
2. **Create**: `src/components/HazardButton.tsx` - Error throwing button component

## Dependencies Required

- All required dependencies already installed in package.json
- No additional installations needed

## Testing Strategy

- Manual testing only (click button to verify error throws)
- Verify error appears in console as "Hello World"
- Confirm UI crashes without recovery
