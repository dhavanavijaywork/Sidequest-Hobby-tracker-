# SideQuest — Your Personal Adventure & Hobby Tracker

> **"Turn your free time into little adventures."**

SideQuest is a modern, responsive Angular web application built to help you discover, save, complete, and create bite-sized hobbies, mini-challenges, and everyday experiences. Designed as a portfolio-ready product without backend complexity, it showcases practical, idiomatic Angular architecture with clean state management and LocalStorage persistence.

---

## Key Features

- **Discover Page**
  - Welcome banner with custom vector illustration and quick **Surprise Me!** trigger.
  - **Today's Pick (Daily Quest)** selected deterministically from the current date so it stays consistent all day across page reloads.
  - **8 Explore Categories** (*Creativity, Fitness, Learning, Food & Cooking, Photography, Exploration, Mindfulness, Technology*) with live quest counts and instant filtering.
  - Multi-filter quest discovery by **category**, **difficulty**, **available time**, and debounced **search**.
  - **Surprise Me!** modal that picks an uncompleted quest at random (with re-roll, save, and graceful "all quests completed" state).
- **My Quests**
  - Personal saved collection with status filter pills (*All, Not Started, In Progress, Completed*) and sorting (*Recently Added, Shortest Duration, Difficulty*).
  - Inline actions to start, complete, view details, or remove from saved.
- **Quest Details**
  - Route-parameterized view (`/quests/:id`) displaying description, estimated time, difficulty, materials, numbered instructions, and completion date.
  - Save, Start, and Mark as Completed actions with a celebratory completion banner and graceful **Not Found** state for invalid IDs.
- **Completed Quests**
  - Chronological log of finished adventures with completion dates, categories, and total time invested.
- **My Creations**
  - Create, edit, and delete your own custom quests using **Angular Reactive Forms** with clear validation messages.
  - Built-in sample activities are protected and cannot be deleted.
  - Destructive delete actions require confirmation via a reusable dialog.
- **Progress Dashboard**
  - Live-calculated stats (*Total Saved, Completed, In Progress, Total Time Spent*).
  - Completion ratio progress bar, CSS horizontal bar chart **Category Breakdown**, recent activity timeline, and dynamic motivational copy.

---

## Technology Stack

- **Angular 21** (standalone components, modern `@if` / `@for` / `@switch` templates, Signals)
- **TypeScript 5.9** (strict mode)
- **HTML5 & Custom CSS3** (CSS variables, Flexbox, Grid, responsive breakpoints, subtle animations)
- **Angular Router** (lazy-loaded feature routes & route parameters)
- **Angular Reactive Forms** (validators, custom non-blank/min-length validators, create/edit reuse)
- **RxJS** (debounced search input stream & router title tracking)
- **Browser LocalStorage** (safe persistence wrapper)
- **Vitest** (`@angular/build:unit-test`) for unit testing
- **Lightweight Inline Lucide Icon System** (zero extra icon dependencies)

---

## Project Folder Structure

```text
src/
  app/
    models/
      quest.model.ts              # Strong TypeScript interfaces & union types
    data/
      quest-data.ts               # 24 realistic sample quests + 8 category definitions
    core/
      services/
        storage.service.ts        # Safe LocalStorage wrapper
        quest.service.ts          # Single source of truth (Signals + Computed + RxJS search)
        toast.service.ts          # Lightweight toast notification queue
    shared/
      components/
        icon/                     # Reusable Lucide-style SVG icon component
        sidebar/                  # Responsive navigation sidebar with live badges
        topbar/                   # Greeting, page title & debounced search bar
        quest-card/               # Reusable card supporting Discover & My Quests modes
        category-card/            # Interactive category tile
        empty-state/              # Reusable friendly zero-state component
        confirmation-dialog/      # Reusable modal confirmation prompt
        progress-bar/             # Reusable accessible CSS progress bar
        surprise-modal/           # Random quest generator overlay
        toast-container/          # Auto-dismissing action feedback toasts
      pipes/
        duration.pipe.ts          # Formats minutes ("1 hour 30 minutes" / "1h 30m")
      directives/
        highlight.directive.ts    # Subtle hover highlight attribute directive
    layout/
      main-layout/                # App shell (sidebar + topbar + router outlet + toasts)
    features/
      discover/                   # Landing page with daily pick, filters & Surprise Me
      my-quests/                  # Saved collection with status filters & sorting
      quest-details/              # Dynamic /quests/:id details page
      completed/                  # Completed quests history
      my-creations/               # Custom quest CRUD with Reactive Forms
      progress/                   # Dynamic stats, category bars & recent activity
    app.routes.ts
    app.config.ts
```

---

## Installation & Running Locally

### Prerequisites
- Node.js 20+ (tested on Node 22)
- npm 10+

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start
# Open http://localhost:4200 in your browser

# 3. Run unit tests
npm test -- --watch=false

# 4. Create a production build
npm run build
```

---

## How LocalStorage Persistence Works

All user state is persisted automatically via `StorageService` under the key `sidequest_state_v1`:

- `savedQuestIds`: Array of unique saved quest IDs.
- `savedDates`: ISO timestamp per saved quest for accurate *Recently Added* sorting.
- `questStatuses`: Map of quest ID → `'not_started' | 'in_progress' | 'completed'`.
- `completionDates`: ISO completion timestamp per completed quest (prevents duplicate records).
- `customQuests`: Array of user-created quests (strictly separate from `DEFAULT_QUESTS`).

When the app loads, `QuestService` safely validates the parsed JSON and drops any malformed entries or invalid IDs. If no saved state exists yet, the app starts cleanly with the 24 built-in sample activities.

---

## Architecture & Key Design Decisions

1. **Single Source of Truth**: `QuestService` holds the persisted primitive signals and derives `allQuests`, `savedQuests`, `completedQuests`, `categoryCounts`, `dailyQuest`, and `progressStats` with `computed()`. Every page stays automatically synchronized without manual event buses or duplicated state.
2. **Data Integrity Rules**:
   - Saving prevents duplicates.
   - Completing a quest automatically saves it and prevents duplicate completion records.
   - Starting an already-completed quest never downgrades its status.
   - Editing a custom quest updates every view instantly.
   - Deleting a custom quest cleans up its saved, status, and completion entries.
3. **Zero Unnecessary Dependencies**: All charts are pure CSS bars (`ProgressBarComponent`), all icons are crisp inline Lucide SVGs (`IconComponent`), and all data lives locally.
4. **Lazy-Loaded Standalone Routes**: Each feature page is lazy-loaded via `loadComponent` for fast startup and clear feature boundaries.

---

## Angular Concepts I Learned Through This Project

This section summarizes the core Angular concepts demonstrated in SideQuest in straightforward, interview-ready terms:

- **Components**: Instead of putting everything in one giant file, the UI is split into focused standalone components—reusable building blocks (`QuestCardComponent`, `CategoryCardComponent`, `EmptyStateComponent`, `ProgressBarComponent`, `ConfirmationDialogComponent`) and page-level feature components (`DiscoverComponent`, `MyQuestsComponent`, etc.).
- **Component Communication**: Parent components pass data down using signal-based `input()` / `input.required()`, and child components notify parents about user actions using `output()`. For example, `QuestCardComponent` never mutates storage directly—it emits `saveToggled`, `startClicked`, `completeClicked`, or `removeClicked`, and the parent delegates to `QuestService`.
- **Services**: Business logic and state live inside dedicated services (`QuestService`, `StorageService`, `ToastService`) rather than inside templates or individual components. This keeps components thin and makes logic easy to unit test.
- **Dependency Injection (DI)**: Using Angular's `inject()` function and `@Injectable({ providedIn: 'root' })`, the same singleton service instance is shared across every page so saving a quest on Discover immediately updates the sidebar badge and My Quests page.
- **Signals**: Signals hold reactive state (like `_savedQuestIds`, `_questStatuses`, and `_customQuests`). When a signal updates, Angular efficiently refreshes only the parts of the DOM that depend on it.
- **Computed Signals**: `computed()` creates read-only derived values that recalculate automatically—such as `savedQuests`, `completedQuests`, `categoryCounts`, `dailyQuest`, and `progressStats`. Nothing is hardcoded or manually kept in sync.
- **Routing**: `app.routes.ts` maps URLs to lazy-loaded standalone feature components, uses `routerLink` and `routerLinkActive` for navigation state, and reads dynamic `:id` route parameters via `ActivatedRoute` on the Quest Details page.
- **Reactive Forms**: The custom quest creator/editor uses `FormBuilder`, built-in validators (`Validators.required`, `Validators.min`), and custom validators (rejecting whitespace-only input) to give instant, accessible error feedback and clean submit handling.
- **Custom Pipes**: `DurationPipe` transforms raw minutes (e.g., `90`) into readable text (`"1 hour 30 minutes"` or `"1h 30m"`), keeping formatting logic reusable and templates clean.
- **Custom Directives**: `HighlightDirective` (`[appHighlight]`) attaches subtle hover background transitions to reusable cards using Angular's `host` bindings and `Renderer2`.
- **LocalStorage Integration**: Wrapping `window.localStorage` inside `StorageService` isolates JSON parsing, availability checks, and error handling so corrupt storage never crashes the app.
