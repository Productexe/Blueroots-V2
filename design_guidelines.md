# Blueroots Design Guidelines

## Design Approach

**Selected Approach:** Modern SaaS Dashboard System with Financial Platform Influences

Drawing inspiration from Stripe's financial dashboard clarity, Linear's modern typography, and Vercel's clean interface patterns. This utility-focused approach prioritizes data legibility, trust-building through professional polish, and efficient workflows for managing political fundraising.

**Key Design Principles:**
- Professional credibility through clean, structured layouts
- Scannable data presentation with clear visual hierarchy
- Streamlined multi-step processes (KYC, withdrawals)
- Trust-building through transparency and clear status communication

---

## Core Design Elements

### A. Typography

**Font Families:**
- Primary: Inter (UI text, body, labels)
- Secondary: Space Grotesk or Cal Sans (headings, large numbers)
- Monospace: JetBrains Mono (transaction IDs, amounts)

**Hierarchy:**
- Hero Numbers (campaign stats): 3xl to 4xl, semibold (total donations display)
- Page Headings: 2xl to 3xl, semibold
- Section Headings: lg to xl, semibold
- Card Titles: base to lg, medium
- Body Text: sm to base, regular
- Labels/Meta: xs to sm, medium
- Captions: xs, regular

---

### B. Layout System

**Spacing Units:** Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Component padding: p-4 to p-6
- Section spacing: gap-6 to gap-8
- Card spacing: p-6 to p-8
- Form fields: space-y-4
- Page margins: px-4 md:px-8

**Grid Structures:**
- Dashboard: 12-column grid for stat cards (3-4 columns on desktop)
- Tables: Full-width with sticky headers
- Forms: Single column, max-w-2xl centered
- Sidebar Navigation: Fixed 64 (w-64) on desktop, full-width drawer on mobile

---

### C. Component Library

#### 1. Navigation & Layout

**Dashboard Shell:**
- Fixed sidebar (w-64) with logo at top, navigation menu, user profile at bottom
- Top bar with breadcrumbs, search, notifications icon, profile dropdown
- Main content area with page header and scrollable content
- Responsive: Collapsible sidebar to hamburger menu on mobile

**Sidebar Navigation Items:**
- Active state: filled background treatment, medium weight text
- Hover state: subtle background change
- Icons: 20px size, positioned left of text
- Group headings: xs uppercase text with reduced opacity

#### 2. Dashboard Components

**Stat Cards (Campaign Overview):**
- Grid layout: 3-4 cards per row on desktop
- Card structure: Large number (3xl, semibold), label below (sm), percentage change indicator with arrow icon
- Cards include: Total Raised, Donor Count, Average Donation, Days Remaining
- Subtle border, rounded corners (rounded-lg)

**Performance Chart Section:**
- Full-width card containing donation timeline chart
- Chart header with title and date range selector (Last 7 days, 30 days, All time)
- Simple line chart showing donation trends
- Grid background for readability

**Recent Donors Table:**
- Headers: sticky, medium weight, uppercase xs text
- Columns: Donor Name, Amount (monospace), Date, Status
- Row hover state with background change
- Pagination at bottom (showing "1-10 of 45" with prev/next)
- "View all donors" link at card bottom

#### 3. Forms & Input

**Authentication Pages (Signup/Login):**
- Centered card (max-w-md) with generous padding (p-8)
- Logo at top center
- Form fields with consistent spacing (space-y-4)
- Input fields: Full-width, rounded borders, p-3, focus ring
- Password visibility toggle icon positioned right
- Primary button: Full-width, py-3, rounded
- Google SSO button: Full-width with Google icon, outlined style
- Divider with "or" text between SSO and email form
- Helper text links below (forgot password, sign up instead)

**KYC Verification Form:**
- Multi-step wizard with progress indicator at top (Step 1 of 4)
- Sections: Personal Info, Address, Government ID Upload, Banking Details
- File upload dropzone with drag-and-drop support
- Clear field labels with required asterisks
- Inline validation feedback
- Status badge display: Pending (yellow), Approved (green), Rejected (red) with icon
- Navigation: Back/Next buttons at bottom, Save as Draft option

**Withdrawal Request Interface:**
- Card showing Available Balance (large, prominent)
- Pending Withdrawals section with mini table
- Input field for withdrawal amount with dollar sign prefix
- Helper text: "Minimum $X withdrawal" below input
- Primary action button: "Request Withdrawal"
- Withdrawal History table below with columns: Amount, Date, Status

#### 4. Campaign Management

**Campaign Creation Form:**
- Left sidebar with form fields, right preview pane
- Fields: Title, Description (textarea), Goal Amount, Deadline (date picker), Category (dropdown)
- Image upload with 16:9 aspect ratio preview
- Progress through sections: Details → Media → Review
- Status banner at top if KYC not approved
- Draft save functionality

**Campaign Card (in list view):**
- Horizontal card layout: Image left (w-48), content right
- Campaign title (lg, semibold), category badge
- Progress bar showing goal vs raised
- Stats row: raised amount, donor count, days left
- Action buttons: Edit, Pause, View Details
- Status indicator badge in top-right corner

#### 5. Admin Interface

**User Management Table:**
- Filter tabs: All Users, Campaign Managers, Pending KYC
- Search bar with filter dropdowns (Role, Status)
- Table columns: Name, Email, Role, Status, KYC Status, Actions
- Actions dropdown per row: View Details, Approve KYC, Suspend, Delete
- Bulk action checkbox column
- Export to CSV button above table

**Campaign Approval Interface:**
- Two-panel layout: Campaign details left, approval panel right
- Campaign preview showing all submitted information
- Associated KYC document viewer
- Approval panel with: Approve/Reject buttons, Comments textarea
- Admin notes section (internal only)

**Admin Dashboard Stats:**
- 4-column stat card grid at top
- Charts section: Donations over time, New campaigns, User growth
- Recent Activity feed showing latest actions
- Quick actions panel: Pending KYC (count), Pending Campaigns (count), Withdrawal Requests (count)

#### 6. UI Elements

**Buttons:**
- Primary: py-2 to py-3, px-4 to px-6, rounded-lg, semibold text
- Secondary: outlined variant with 2px border
- Tertiary: text-only with hover underline
- Icon buttons: square, p-2, rounded
- Loading state: spinner icon with "Processing..." text

**Badges:**
- Small rounded pills (rounded-full, px-3, py-1, text-xs)
- Status variants: Active, Paused, Pending, Approved, Rejected
- Category badges: Senate, Governor, Local, etc.

**Modals:**
- Overlay with backdrop blur
- Card centered (max-w-lg to max-w-2xl)
- Header with title and close X button
- Content section with scrollable area if needed
- Footer with action buttons (Cancel, Confirm)

**Progress Indicators:**
- Progress bar: Full-width, rounded, with percentage text
- Multi-step wizard: Connected circles with labels
- Loading spinners: 20px standard size

**Notifications/Alerts:**
- Banner style at top of content area
- Icons indicating type: Info, Success, Warning, Error
- Dismissible with X button
- Toast notifications: slide in from top-right

---

### D. Animations

**Minimal, Purpose-Driven Animations:**
- Page transitions: None (instant)
- Modal/Drawer: Slide-in (200ms ease-out)
- Dropdown menus: Fade + slight downward movement (150ms)
- Button interactions: Only built-in hover/active states
- Loading states: Gentle pulse on skeleton screens
- Chart animations: Simple fade-in on data load

---

## Page-Specific Layouts

**Campaign Manager Dashboard:**
- Top: Stat cards grid (4 columns)
- Middle: Full-width performance chart card
- Bottom: Two-column layout - Recent Donors table (2/3 width), Quick Actions sidebar (1/3 width)

**Settings Page:**
- Tab navigation: Profile, KYC Verification, Payment Details, Notifications
- Content area: Single column form (max-w-2xl) centered

**Withdrawal Page:**
- Hero section with Available Balance
- Three-column grid: Request Withdrawal form, Pending status, Quick stats
- Full-width Withdrawal History table below

**Admin Dashboard:**
- Top: 4-stat card grid
- Charts row: Two half-width chart cards side-by-side
- Recent Activity table: Full-width
- Bottom: Pending Actions section with cards for each pending item type

---

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px - Single column, stacked cards, hamburger menu
- Tablet: 768px-1024px - 2-column grids, visible sidebar toggle
- Desktop: > 1024px - Full multi-column layouts, fixed sidebar

**Mobile-Specific:**
- Bottom navigation bar for key actions
- Collapsible stat cards to accordion on mobile
- Tables convert to cards on mobile with key info visible
- Sticky CTA buttons at bottom of forms