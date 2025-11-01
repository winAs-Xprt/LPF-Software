# Business Management System - Design Guidelines

## Design Approach

**Selected Approach:** Design System with Linear/Notion-inspired Aesthetic

**Justification:** This is a utility-focused, information-dense business application requiring efficiency, learnability, and consistency. The design will follow modern SaaS design patterns seen in Linear, Notion, and Asana, optimized for data-heavy interfaces with multiple dashboards, forms, and analytics views.

**Core Design Principles:**
- Clarity over decoration: Every element serves a functional purpose
- Information hierarchy through subtle contrast and spacing
- Consistent patterns across all modules for cognitive efficiency
- Rapid visual scanning with clear status indicators and data visualization

---

## Typography System

**Font Stack:**
- Primary: Inter (via Google Fonts) - for all UI text, optimized for screen readability
- Monospace: JetBrains Mono - for project numbers, financial data, IDs

**Hierarchy:**
- Page Titles: text-3xl, font-semibold (30px)
- Section Headers: text-2xl, font-semibold (24px)
- Card Titles/Module Headers: text-xl, font-semibold (20px)
- Subsection Headers: text-lg, font-medium (18px)
- Body Text: text-base, font-normal (16px)
- Secondary Text: text-sm, font-normal (14px)
- Captions/Labels: text-xs, font-medium, uppercase tracking-wide (12px)
- Data/Numbers: text-base, font-medium, tabular-nums

---

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Micro spacing (within components): p-2, gap-2, space-x-2
- Standard spacing (between elements): p-4, gap-4, m-4
- Section spacing: p-6, py-8, gap-8
- Module spacing: p-8, py-12, gap-12
- Page margins: px-6, py-8 (mobile), px-8, py-12 (desktop)

**Grid System:**
- Dashboard cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Data tables: Full-width responsive tables with horizontal scroll
- Forms: Single column max-w-2xl for optimal completion
- Analytics: grid-cols-1 lg:grid-cols-2 for chart pairs

**Container Strategy:**
- Main content area: max-w-7xl mx-auto
- Form containers: max-w-2xl
- Full-width modules: w-full with inner padding

---

## Navigation & Information Architecture

**Top Navigation Bar:**
- Fixed header: h-16, border-b
- Left: Logo/Brand name with home link
- Center: Main navigation tabs (Dashboard, Leads, Projects, Tasks, Finance)
- Right: Search icon, notifications bell, user avatar dropdown
- Navigation items: px-4, hover state with subtle underline
- Active tab: bottom border accent, font-semibold

**User Dropdown Menu:**
- Profile section with avatar, name, role badge
- Menu items: Profile Settings, Team Management, Logout
- Dividers between sections: border-t

**Breadcrumbs:** (for deep navigation)
- Below header: text-sm with separator slashes
- Clickable ancestors, non-clickable current page

---

## Dashboard Layout

**Overview Cards (Metrics):**
- Grid layout: 4 cards across desktop, 2 on tablet, 1 on mobile
- Card structure: p-6, rounded-lg, border, hover:shadow-md transition
- Content: Icon (top-left), Metric title (text-sm, uppercase), Large number (text-3xl, font-bold), Trend indicator (text-sm with arrow icon), Percentage change

**Data Visualization Section:**
- Charts in 2-column grid on desktop
- Each chart container: p-6, rounded-lg, border
- Chart title: text-lg, font-semibold, mb-4
- Recharts integration with 8px gap between bars/lines

---

## Lead Tracking Module

**Filter Bar:**
- Sticky below header: py-4, border-b
- Horizontal layout: flex gap-4, flex-wrap
- Status pills: Multi-select chips with counts (e.g., "Hot (12)")
- Source dropdown, Date range picker, Search input (flex-1)
- View toggle icons: Grid/List (right-aligned)

**Lead Grid View:**
- Cards: p-6, rounded-lg, border, hover:shadow-lg
- Status badge: top-right, rounded-full, px-3, py-1, text-xs, font-semibold
- Company logo placeholder: w-12 h-12, rounded-full
- Contact info: text-sm, icons with text
- Action buttons: bottom, flex gap-2, text-sm
- Color coding: Blue (New), Red (Hot), Gray (Cold), Purple (Old), Green (Closed)

**Lead List View:**
- Table with sticky header
- Columns: Status dot, Name, Company, Email, Source, Created Date, Actions
- Row hover: subtle background change
- Status dots: w-3 h-3, rounded-full in status color

**Lead Details Modal:**
- Full-screen overlay with backdrop blur
- Modal: max-w-3xl, centered, p-8
- Sections: Contact Info, Notes, Activity Timeline, Convert to Project CTA
- Close button: top-right, icon-only

---

## Project Management Module

**Project Cards (Grid View):**
- Two-column grid on desktop
- Card: p-6, rounded-lg, border
- Header: Project number (monospace, text-xs), Status badge, Menu dots
- Title: text-xl, font-semibold, mb-2
- Client name: text-sm, mb-4
- Metrics grid: 2x2 mini cards within card
  - Budget vs Actual: Progress bar with amounts
  - Profit: Large number with percentage
  - Tasks: Completion ratio (12/20)
  - Timeline: Progress bar with dates
- Footer: Assigned avatars (overlapping circles, max 3 + count)

**Project Detail View:**
- Tabbed interface: Overview, Tasks, Milestones, Finance, Team
- Tab bar: border-b, active tab with bottom border
- Content area: py-8

**Project Timeline View (Gantt-style):**
- Horizontal timeline with month markers
- Project bars: rounded, height-8, with project name overlay
- Hover: tooltip with dates and completion percentage

---

## Task Management (Kanban Board)

**Board Layout:**
- Horizontal scrollable columns: flex gap-6, overflow-x-auto
- Column: min-w-80, max-w-96
- Column header: p-4, border-b, status name + count badge
- Column body: p-4, space-y-3, min-h-screen

**Task Cards:**
- Card: p-4, rounded-lg, border, cursor-move, hover:shadow-md
- Priority indicator: left border (4px) - Red (Urgent), Orange (High), Blue (Medium), Gray (Low)
- Title: font-medium, mb-2
- Description: text-sm, text-muted, line-clamp-2
- Footer: flex justify-between
  - Assignee avatar: w-6 h-6
  - Due date: text-xs with calendar icon
  - Estimated hours: text-xs with clock icon
- Drag state: opacity-50, cursor-grabbing

**Task Detail Modal:**
- Right-side drawer: w-1/3, slide-in animation
- Sections: Title (editable inline), Description, Status dropdown, Priority selector, Assignment, Dates, Time tracking, Attachments, Comments

---

## Financial Dashboard

**Financial Overview:**
- Top metrics: 4-card grid (Total Revenue, Total Costs, Net Profit, Payment Pending)
- Trend charts: Revenue vs Cost line chart (full-width), Category breakdown pie chart

**Transaction Table:**
- Filterable by: Project, Type (Revenue/Cost), Date range, Category
- Table columns: Date, Project, Type badge, Category, Amount, Status, Actions
- Type badges: Green (Revenue), Red (Cost), Orange (Expense), Blue (Refund)
- Amount formatting: Tabular nums, right-aligned, currency symbol

**Monthly Report Cards:**
- Timeline of months: Horizontal scroll
- Month card: p-6, rounded-lg, border
- Content: Month name, Total in/out, Net amount, Key transactions list

---

## Form Components

**Multi-Step Forms (Project Creation):**
- Progress indicator: top, step numbers with connecting lines
- Active step: filled circle, bold text
- Completed step: checkmark icon
- Form container: max-w-2xl, p-8
- Navigation: Previous/Next buttons at bottom

**Input Fields:**
- Label: text-sm, font-medium, mb-2
- Input: h-10, px-3, rounded-md, border, focus:ring-2
- Helper text: text-xs, mt-1
- Error state: border-red, text-red error message

**Select Dropdowns:**
- Trigger: h-10, px-3, flex items-center justify-between
- Dropdown: shadow-lg, rounded-md, border, max-h-60 overflow-y-auto
- Options: px-3, py-2, hover background

**Date Pickers:**
- Calendar popover with month/year navigation
- Selected date: accent background
- Date range: start and end highlighted with connecting fill

---

## Charts & Data Visualization

**Chart Containers:**
- Consistent height: h-80
- Padding: p-6
- Title above chart: mb-6

**Chart Types:**
- Line charts: Smooth curves, 2px stroke, dot markers on hover
- Bar charts: Rounded corners, 8px gap
- Pie charts: Donut style with center metric, labeled segments
- Area charts: Gradient fill, subtle opacity

---

## Status Indicators & Badges

**Status Badges:**
- Pill shape: px-3, py-1, rounded-full, text-xs, font-semibold
- Variants with semantic colors and subtle backgrounds
- Icon prefix (optional): w-4 h-4, mr-1

**Progress Bars:**
- Container: h-2, rounded-full, background gray
- Fill: rounded-full, transition-all, height matches container
- Label above: text-sm, flex justify-between (percentage on right)

---

## Interactive States

**Hover States:**
- Cards: subtle shadow increase, border color shift
- Buttons: brightness adjustment
- Table rows: background tint

**Loading States:**
- Skeleton loaders: animated pulse, rounded matching components
- Spinner: center of container for full-page loads

**Empty States:**
- Centered content: icon (w-16 h-16), message (text-lg), description (text-sm), CTA button

---

## Authentication Pages

**Login/Signup Layout:**
- Split screen on desktop: Left (form), Right (branding/illustration)
- Mobile: Full-screen form, minimal branding header
- Form: max-w-md, centered, p-8
- Logo: top-center, mb-8
- Social auth buttons: full-width, mb-4, with provider icons
- Divider: "OR" text with horizontal lines
- Form fields: stacked, mb-4
- Submit button: full-width, h-12
- Footer links: text-sm, text-center

---

## Accessibility & Responsiveness

- Focus indicators: ring-2, ring-offset-2 on all interactive elements
- Keyboard navigation: tab order follows visual hierarchy
- ARIA labels on icon-only buttons
- Screen reader announcements for dynamic updates
- Mobile breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch targets: minimum h-10 on mobile