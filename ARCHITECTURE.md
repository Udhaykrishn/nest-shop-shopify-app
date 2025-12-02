# Component Architecture Flow

## Overview
This document illustrates the data flow and component architecture of the Announcement feature.

## Component Hierarchy

```
app.announcement.tsx (Route)
│
├── AnnouncementForm
│   ├── TextField (Polaris)
│   ├── Button (Polaris)
│   └── Form (Polaris)
│
└── AnnouncementList
    └── Card (Polaris)
        └── List Items
```

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     User Interaction                         │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              app.announcement.tsx (Route)                    │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ loader()                                                │ │
│  │  - Authenticates admin                                  │ │
│  │  - Fetches metafields via GraphQL                       │ │
│  │  - Returns messages array                               │ │
│  └────────────────────────────────────────────────────────┘ │
│                              │                               │
│                              ▼                               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ AnnouncementPage Component                             │ │
│  │  - useLoaderData() to get messages                      │ │
│  │  - useAnnouncement() for mutations                      │ │
│  │  - handleSubmit() callback                              │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                ┌─────────────┴─────────────┐
                ▼                           ▼
┌───────────────────────────┐   ┌───────────────────────────┐
│   AnnouncementForm        │   │   AnnouncementList        │
│                           │   │                           │
│  Props:                   │   │  Props:                   │
│  - onSubmit               │   │  - messages: string[]     │
│  - isSubmitting           │   │                           │
│                           │   │  Renders:                 │
│  State:                   │   │  - List of announcements  │
│  - message                │   │  - Empty state            │
│  - error                  │   │                           │
│                           │   │                           │
│  Validation:              │   │                           │
│  - Zod schema (5-70 char) │   │                           │
│                           │   │                           │
│  Actions:                 │   │                           │
│  - Form submission        │   │                           │
│  - Error handling         │   │                           │
└───────────────────────────┘   └───────────────────────────┘
                │
                ▼
┌─────────────────────────────────────────────────────────────┐
│              useAnnouncement Hook                            │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ create mutation (React Query)                          │ │
│  │  - Calls announcementService.create()                  │ │
│  │  - Revalidates on success                              │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│           announcementService (Service Layer)                │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ create(message)                                         │ │
│  │  - POST /app/api/announcement/definition               │ │
│  │  - Returns JSON response                               │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│      app.api.announcement.definition.ts (API Route)          │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ action()                                                │ │
│  │  - Authenticates admin                                  │ │
│  │  - Fetches existing metafield                           │ │
│  │  - Updates/creates metafield via GraphQL                │ │
│  │  - Returns success response                             │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              Shopify GraphQL Admin API                       │
│  - Metafield mutations                                       │
│  - Data persistence                                          │
└─────────────────────────────────────────────────────────────┘
```

## Sequence Diagram

### Creating an Announcement

```
User                AnnouncementForm    Route Handler    useAnnouncement    Service    API Route    Shopify API
 │                         │                  │                │              │           │             │
 │ Enter message           │                  │                │              │           │             │
 ├────────────────────────>│                  │                │              │           │             │
 │                         │                  │                │              │           │             │
 │ Click "Save"            │                  │                │              │           │             │
 ├────────────────────────>│                  │                │              │           │             │
 │                         │                  │                │              │           │             │
 │                         │ Validate (Zod)   │                │              │           │             │
 │                         │─────────┐        │                │              │           │             │
 │                         │         │        │                │              │           │             │
 │                         │<────────┘        │                │              │           │             │
 │                         │                  │                │              │           │             │
 │                         │ onSubmit(msg)    │                │              │           │             │
 │                         ├─────────────────>│                │              │           │             │
 │                         │                  │                │              │           │             │
 │                         │                  │ handleSubmit() │              │           │             │
 │                         │                  │───────────────>│              │           │             │
 │                         │                  │                │              │           │             │
 │                         │                  │                │ create.mutateAsync()     │             │
 │                         │                  │                ├─────────────>│           │             │
 │                         │                  │                │              │           │             │
 │                         │                  │                │              │ POST /api │             │
 │                         │                  │                │              ├──────────>│             │
 │                         │                  │                │              │           │             │
 │                         │                  │                │              │           │ GraphQL     │
 │                         │                  │                │              │           │ Mutation    │
 │                         │                  │                │              │           ├────────────>│
 │                         │                  │                │              │           │             │
 │                         │                  │                │              │           │ Success     │
 │                         │                  │                │              │           │<────────────│
 │                         │                  │                │              │           │             │
 │                         │                  │                │              │ Response  │             │
 │                         │                  │                │              │<──────────│             │
 │                         │                  │                │              │           │             │
 │                         │                  │                │ Success      │           │             │
 │                         │                  │                │<─────────────│           │             │
 │                         │                  │                │              │           │             │
 │                         │                  │                │ revalidate() │           │             │
 │                         │                  │                │─────────┐    │           │             │
 │                         │                  │                │         │    │           │             │
 │                         │                  │                │<────────┘    │           │             │
 │                         │                  │                │              │           │             │
 │                         │                  │ Success        │              │           │             │
 │                         │                  │<───────────────│              │           │             │
 │                         │                  │                │              │           │             │
 │                         │ Clear form       │                │              │           │             │
 │                         │<─────────────────│                │              │           │             │
 │                         │                  │                │              │           │             │
 │ Updated list            │                  │                │              │           │             │
 │<────────────────────────│                  │                │              │           │             │
```

## Key Architectural Decisions

### 1. Component Separation
- **Form logic** isolated in `AnnouncementForm`
- **Display logic** isolated in `AnnouncementList`
- **Route** handles only orchestration and data loading

### 2. State Management
- **Local state** in components for UI concerns
- **Server state** managed by React Query
- **Form state** encapsulated in AnnouncementForm

### 3. Data Flow
- **Unidirectional** data flow from parent to children
- **Callback props** for child-to-parent communication
- **React Query** for server state synchronization

### 4. Validation
- **Client-side** validation using Zod
- **Server-side** validation in API routes
- **Type safety** with TypeScript throughout

## Benefits

### Testability
- Each component can be tested in isolation
- Mock props easily for unit tests
- Service layer can be mocked for integration tests

### Reusability
- `AnnouncementForm` can be used in other contexts
- `AnnouncementList` can display any string array
- Service layer can be used outside React components

### Maintainability
- Clear separation of concerns
- Easy to locate and fix bugs
- Simple to add new features

### Performance
- React Query handles caching automatically
- Components re-render only when necessary
- Optimistic updates possible with React Query

## File Responsibilities

| File | Responsibility | Dependencies |
|------|---------------|--------------|
| `app.announcement.tsx` | Route orchestration, data loading | React Router, hooks |
| `AnnouncementForm.tsx` | Form UI and validation | Polaris, Zod |
| `AnnouncementList.tsx` | Display announcements | Polaris |
| `useAnnouncement.tsx` | Server state mutations | React Query, service |
| `announcement/index.ts` | API service calls | Fetch API |
| `announcement.ts` (schema) | GraphQL queries | None |
| `app.api.announcement.*.ts` | API endpoints | Shopify Admin API |

## Future Enhancements

### Potential Improvements
1. **Add delete functionality** to AnnouncementList
2. **Add edit functionality** with inline editing
3. **Add drag-and-drop** for reordering
4. **Add preview** component for storefront view
5. **Add analytics** tracking for announcement views
6. **Add scheduling** for time-based announcements
7. **Add A/B testing** for different messages
