# MantraAssist - Complete Application Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Brand Identity & Design System](#brand-identity--design-system)
3. [Architecture & Technical Stack](#architecture--technical-stack)
4. [File Structure](#file-structure)
5. [Authentication System](#authentication-system)
6. [Navigation & Layout](#navigation--layout)
7. [Pages Overview](#pages-overview)
8. [Components Reference](#components-reference)
9. [User Flows](#user-flows)
10. [Integration Systems](#integration-systems)
11. [AI Features](#ai-features)
12. [Data Models](#data-models)
13. [Design Patterns](#design-patterns)

---

## Project Overview

### What is MantraAssist?
MantraAssist is a comprehensive, modern healthcare AI dashboard interface for an intelligent EHR/EMR integration and patient engagement platform by MantraCare. It serves as a centralized hub for healthcare providers to manage:

- **Patient appointments** with intelligent scheduling
- **AI-powered patient intake** and conversation management
- **Electronic prescriptions** with pharmacy integration
- **Billing and payments** tracking
- **EHR/EMR system connections** (Epic, Cerner, Athena, etc.)
- **Voice AI interactions** and call analytics
- **Clinical documentation** automation

### Target Users
- Healthcare providers (doctors, nurses, practitioners)
- Clinic administrators
- Medical office staff
- Practice managers

### Key Value Propositions
1. **Unified Interface**: Single dashboard for all clinical operations
2. **AI-Powered**: Automated patient intake, documentation, and conversation handling
3. **Integration Ready**: Connects with major EHR/EMR systems and pharmacies
4. **HIPAA Compliant**: Enterprise-grade security and compliance
5. **Analytics-Driven**: Real-time insights into clinic performance

---

## Brand Identity & Design System

### Color Palette

#### Primary Colors
- **Primary Blue**: `#0078B7` - Main brand color, used for primary actions, links, and key UI elements
- **Secondary Teal**: `#00BFA6` - Accent color for success states and secondary actions
- **Sidebar Navy**: `#0A3D62` - Deep clinical blue for navigation sidebar

#### Semantic Colors
- **Success**: `#10B981` (Green) - Positive actions, completed states
- **Warning**: `#F59E0B` (Amber) - Warnings, pending states
- **Error**: `#EF4444` (Red) - Errors, critical states, urgent items
- **Info**: Primary Blue `#0078B7`

#### Neutral Colors
- **Text Primary**: `#1A1A1A` - Main text color
- **Text Secondary**: `#6B7280` - Secondary text, labels
- **Background**: `#F9FAFB` - Page background
- **Card Background**: `#FFFFFF` - Card and panel backgrounds
- **Border**: `#E5E7EB` - Borders and dividers

### Typography
- **Font Family**: Inter (sans-serif) - Used throughout entire application
- **Font Sizes**: Managed via global CSS, NOT via Tailwind classes
- **Font Weights**: Managed via global CSS, NOT via Tailwind classes
- **Line Heights**: Managed via global CSS, NOT via Tailwind classes

### Design Tokens
- **Border Radius**: 8-12px for cards and panels
- **Shadows**: Soft shadows using `shadow-sm`, `shadow-md`, `shadow-lg`
- **Spacing**: Reduced for optimal 100% zoom experience
  - Sidebar: 240px width (reduced from 256px)
  - Padding: Compact 12-16px (reduced from 16-24px)
  - Gaps: 12-16px between elements

### Visual Style
- **Clean & Clinical**: Professional healthcare aesthetic
- **Card-Based Layouts**: Information organized in distinct cards
- **Information Dense**: Maximum data visibility without clutter
- **Responsive**: Optimized for desktop (100% zoom) and mobile
- **Modern**: Contemporary UI patterns with subtle gradients and shadows

---

## Architecture & Technical Stack

### Technology Stack
- **Framework**: React 18+ with TypeScript
- **Styling**: Tailwind CSS v4.0
- **UI Components**: Shadcn/ui component library
- **Icons**: Lucide React
- **Charts**: Recharts library
- **State Management**: React Hooks (useState, useEffect)
- **Routing**: Client-side routing (component-based navigation)

### Key Libraries
- `lucide-react` - Icon system
- `recharts` - Data visualization
- `date-fns` - Date manipulation
- `react-hook-form@7.55.0` - Form handling
- `sonner@2.0.3` - Toast notifications
- `motion/react` - Animations

### Project Structure
```
/
├── App.tsx                          # Main application entry point
├── styles/
│   └── globals.css                   # Global styles and CSS tokens
├── pages/                            # Main application pages
│   ├── LoginPage.tsx
│   ├── SignupPage.tsx
│   ├── OverviewPage.tsx
│   ├── AppointmentsPage.tsx
│   ├── PrescriptionsPage.tsx
│   ├── BillingPage.tsx
│   ├── ConversationsPage.tsx
│   ├── VoicePage.tsx
│   ├── PatientsPage.tsx
│   └── SettingsPage.tsx
├── components/                       # Reusable components
│   ├── ui/                          # Shadcn UI components
│   ├── tabs/                        # Tab-specific components
│   ├── figma/                       # Figma-specific utilities
│   └── [Various components]
└── guidelines/                       # Documentation
```

### Design Principles
1. **Component Composition**: Small, reusable components
2. **Props Over State**: Pass data down, events up
3. **Type Safety**: Full TypeScript coverage
4. **Accessibility**: WCAG 2.1 AA compliant
5. **Performance**: Optimized for 100% zoom, efficient re-renders

---

## File Structure

### Core Application Files

#### `/App.tsx`
Main application component managing:
- Authentication state
- Page routing/navigation
- Layout composition (sidebar + header + content)
- Modal states (EHR connection, sandbox auth)
- User session management

**Key Features**:
- Conditional rendering based on auth state
- Centralized modal management
- Navigation state handling
- Demo/sandbox mode support

#### `/styles/globals.css`
Global CSS configuration including:
- Tailwind v4 imports
- CSS custom properties/tokens
- Typography system (h1-h6, p, labels)
- Base element styling
- Color scheme definitions
- Custom scrollbar styles

### Pages Directory

#### `/pages/LoginPage.tsx`
**Purpose**: User authentication entry point

**Features**:
- Email/password login form
- "Remember me" checkbox
- Forgot password link
- Google OAuth option
- Sign-up navigation
- Demo access notice

**Props**:
- `onLogin: () => void` - Login success callback
- `onSignup: () => void` - Navigate to signup

#### `/pages/SignupPage.tsx`
**Purpose**: New user registration

**Features**:
- Full name, email, password fields
- Password confirmation
- Terms acceptance checkbox
- Login navigation
- Provider-focused messaging

**Props**:
- `onSignup: () => void` - Registration success callback
- `onLogin: () => void` - Navigate to login

#### `/pages/OverviewPage.tsx`
**Purpose**: Main dashboard/landing page after login

**Layout Sections**:
1. **Header**: Welcome message, search, notifications, profile
2. **KPI Cards** (4 metrics):
   - Total Patients (with % change)
   - Appointments Today (with % change)
   - Active Conversations (with % change)
   - Revenue This Month (with % change)
3. **Feature Showcase Cards**:
   - AI-Powered Patient Intake
   - Voice Call Analytics
   - Smart Prescription Management
   - Automated Documentation
4. **Charts Row**:
   - Patient Engagement (Area chart)
   - Call Volume Trends (Bar chart)
   - AI Actions Distribution (Pie chart)
5. **Bottom Panels**:
   - Quick Scheduler (upcoming appointments)
   - Recent Prescriptions
   - Billing Overview (recent invoices)

**Interactive Elements**:
- "Start New Intake" button → Opens PatientIntakeModal
- "View Guide" button → Opens PatientIntakeQuickGuide
- "View All" links for each panel
- Chart interactions (tooltips, legends)

#### `/pages/AppointmentsPage.tsx`
**Purpose**: Comprehensive appointment management

**Features**:
- **Calendar Views**: Month and Week toggle
- **Appointment Cards**: Time-grouped, color-coded by status
  - Confirmed (blue)
  - Pending (yellow)
  - Completed (green)
  - Cancelled (red)
- **New Appointment**: "Schedule Appointment" button
- **Patient Info**: Name, type, time, status badge
- **Stats Cards**: 
  - Total Appointments
  - Today's Appointments
  - Pending Confirmations
  - Completion Rate

**Calendar Features**:
- Color-coded dots for appointment days
- Today highlighting
- Month/Year navigation
- Week view with time slots (8 AM - 6 PM)
- Responsive grid layout

**Props**: None (standalone page)

#### `/pages/PrescriptionsPage.tsx`
**Purpose**: Prescription and pharmacy management

**Features**:
1. **Header Actions**:
   - "New Prescription" button
   - "Connect Pharmacy" button (opens PharmacyConnectionModal)
2. **Stats Cards**:
   - Active Prescriptions
   - Pending Refills
   - Connected Pharmacies
3. **Prescriptions Table**:
   - Patient name
   - Medication
   - Dosage
   - Status (Active/Pending/Completed)
   - Refills remaining
   - Date prescribed
   - Actions (View, Refill)
4. **Connected Pharmacies Panel**:
   - Logo, name, address
   - Connected date
   - Status badge
   - Disconnect option

**Pharmacy Integration**:
- CVS Pharmacy (connected)
- Walgreens (connected)
- Rite Aid (example)

#### `/pages/BillingPage.tsx`
**Purpose**: Financial management and invoicing

**Features**:
1. **Header Actions**:
   - "New Invoice" button
   - "Export Report" button
2. **Financial Stats**:
   - Total Revenue
   - Outstanding Balance
   - Paid This Month
   - Pending Payments
3. **Recent Invoices Table**:
   - Invoice number
   - Patient name
   - Service description
   - Amount
   - Status (Paid/Pending/Overdue)
   - Date
   - Actions (View, Download)
4. **Payment Methods Panel**:
   - Credit cards on file
   - Insurance information
   - Payment history

**Status Colors**:
- Paid: Green
- Pending: Yellow
- Overdue: Red

#### `/pages/ConversationsPage.tsx`
**Purpose**: AI conversation and patient communication hub

**Features**:
1. **Tabs System**:
   - Activity (default)
   - Clinic Performance
   - Outbound Calls
2. **Activity Tab** (ActivityTab.tsx):
   - Real-time conversation queue
   - Conversation activity chart (24-hour)
   - Call transfer overview
   - Patient satisfaction metrics
3. **Clinic Performance Tab** (ClinicPerformanceTab.tsx):
   - Performance metrics
   - Clinic-wide analytics
4. **Outbound Calls Tab** (OutboundCallsTab.tsx):
   - Call heatmap (by day/hour)
   - Outbound call statistics

**Real-time Features**:
- Live conversation status
- Active call indicators
- Queue management
- Performance tracking

#### `/pages/VoicePage.tsx`
**Purpose**: Voice AI and call analytics

**Features**:
1. **Voice Stats**:
   - Total Calls Today
   - Average Call Duration
   - AI Resolution Rate
   - Patient Satisfaction
2. **Call Activity Chart**:
   - 24-hour call volume
   - Peak time identification
3. **Recent Calls Table**:
   - Patient name
   - Call type
   - Duration
   - Status
   - Timestamp
   - Actions (Listen, Transcript)
4. **AI Insights Panel**:
   - Common call topics
   - Resolution patterns
   - Improvement suggestions

#### `/pages/PatientsPage.tsx`
**Purpose**: Patient database and management

**Features**:
1. **Search & Filter**:
   - Search by name, ID
   - Filter by status, tags
2. **Patient Stats**:
   - Total Patients
   - New This Month
   - Active Patients
3. **Patients Table**:
   - Patient ID
   - Name
   - Age/Gender
   - Last Visit
   - Status
   - Upcoming Appointments
   - Actions (View, Edit, Message)
4. **Quick Actions**:
   - Add New Patient
   - Import Patients
   - Export List

#### `/pages/SettingsPage.tsx`
**Purpose**: User and system configuration

**Tabs**:
1. **Profile**:
   - Avatar upload
   - Name, email, phone
   - Specialty, license number
   - Bio
   - Save changes
2. **EHR Connections**:
   - Connected systems list
   - Add new EHR button
   - Connection status
   - Last sync time
3. **Notifications**:
   - Email preferences
   - Push notifications
   - SMS alerts
   - Frequency settings
4. **Security**:
   - Change password
   - Two-factor authentication
   - Session management
   - Login history
5. **Billing Settings**:
   - Payment methods
   - Billing address
   - Invoice preferences
   - Tax information

---

## Components Reference

### Layout Components

#### `/components/AuthLayout.tsx`
**Purpose**: Authentication page wrapper

**Features**:
- Gradient background (sidebar navy → primary blue → teal)
- Centered card layout
- MantraAssist branding
- HIPAA/SOC 2 footer
- Decorative blur elements

**Props**:
- `children: ReactNode` - Form content

**Styling**:
- Full-screen gradient background
- 3-color gradient flow
- Subtle blur decorations
- Centered white card
- Responsive padding

#### `/components/DashboardSidebar.tsx`
**Purpose**: Main navigation sidebar

**Features**:
- MantraAssist logo/branding
- Navigation menu items with icons
- Active page highlighting
- EHR connections section
- "Add EHR" button
- Connected systems list (Epic, Cerner, Athena)
- Logout button

**Navigation Items**:
- Overview (LayoutDashboard icon)
- Appointments (Calendar icon)
- Conversations (MessageSquare icon)
- Voice (Phone icon)
- Prescriptions (FileText icon)
- Patients (Users icon)
- Billing & Payments (CreditCard icon)
- Settings (Settings icon)

**Dimensions**:
- Width: 240px (fixed)
- Background: #0A3D62 (sidebar navy)
- Text: White
- Active indicator: Teal accent

**Props**:
- `currentPage: string` - Active page identifier
- `onNavigate: (page: string) => void` - Navigation callback
- `onAddEHR: () => void` - Add EHR modal trigger
- `onLogout: () => void` - Logout callback

#### `/components/DashboardHeader.tsx`
**Purpose**: Top navigation bar

**Features**:
- Page title
- Search bar (with icon)
- Notification bell (with badge)
- User avatar + name
- Profile dropdown
- Responsive layout

**Dimensions**:
- Height: Compact (reduced for 100% zoom)
- Background: White
- Border: Bottom border
- Shadow: Subtle shadow-sm

**Props**:
- `onLogout: () => void` - Logout callback

**Interactive Elements**:
- Search input (placeholder-based)
- Notification icon (shows count badge)
- Profile menu (name + avatar)

### Dashboard Components

#### `/components/KPICard.tsx`
**Purpose**: Key performance indicator display

**Features**:
- Title
- Large value display
- Percentage change indicator
- Trend arrow (up/down)
- Color-coded trends (green = positive, red = negative)

**Props**:
- `title: string` - Metric name
- `value: string | number` - Main value
- `change: string` - Percentage change (e.g., "+12.5%")
- `trend: 'up' | 'down'` - Trend direction
- `icon: ReactNode` - Icon component

**Styling**:
- White card background
- Rounded corners (8px)
- Shadow-sm
- Compact padding (12px)
- Icon in primary blue circle

#### `/components/FeatureCard.tsx`
**Purpose**: Feature showcase with description

**Props**:
- `title: string` - Feature name
- `description: string` - Feature description
- `icon: ReactNode` - Icon component
- `color: string` - Accent color

**Features**:
- Colored icon background
- Title and description
- "Learn More" link
- Hover effects

**Styling**:
- White background
- 12px border radius
- Soft shadow
- Compact spacing

#### `/components/QuickScheduler.tsx`
**Purpose**: Upcoming appointments widget

**Features**:
- Next 5 appointments display
- Patient name, type, time
- Status badges
- "View All" link
- Empty state handling

**Data Structure**:
```typescript
{
  id: number;
  patient: string;
  time: string;
  type: string;
  status: 'Confirmed' | 'Pending';
}
```

**Status Colors**:
- Confirmed: Blue badge
- Pending: Yellow badge

#### `/components/PrescriptionsPanel.tsx`
**Purpose**: Recent prescriptions widget

**Features**:
- Last 5 prescriptions
- Patient, medication, dosage
- Status badges
- "View All" link

**Data Structure**:
```typescript
{
  id: number;
  patient: string;
  medication: string;
  dosage: string;
  status: 'Active' | 'Pending' | 'Completed';
}
```

**Status Colors**:
- Active: Green
- Pending: Yellow
- Completed: Gray

#### `/components/BillingPanel.tsx`
**Purpose**: Recent invoices widget

**Features**:
- Last 5 invoices
- Patient, amount, status
- Date
- "View All" link

**Data Structure**:
```typescript
{
  id: number;
  patient: string;
  amount: string;
  status: 'Paid' | 'Pending' | 'Overdue';
  date: string;
}
```

**Status Colors**:
- Paid: Green
- Pending: Yellow
- Overdue: Red

### Chart Components

#### `/components/AIActionsChart.tsx`
**Purpose**: Pie chart for AI action distribution

**Features**:
- Recharts PieChart
- Action categories with percentages
- Color-coded segments
- Interactive legend
- Tooltips

**Data Categories**:
- Appointment Scheduling
- Patient Intake
- Documentation
- Prescription Refills
- General Inquiries

**Colors**: Primary blue, teal, purple, amber, green

#### Charts in OverviewPage
**Patient Engagement**: Area chart showing weekly trends
**Call Volume**: Bar chart showing daily call counts
Both use Recharts library with consistent styling

### Calendar Components

#### `/components/AppointmentCalendar.tsx`
**Purpose**: Interactive appointment calendar

**Features**:
- **View Modes**: Month view, Week view (toggle)
- **Month View**:
  - Full month grid (7 columns)
  - Day numbers
  - Appointment count dots (color-coded)
  - Today highlighting
  - Previous/Next month navigation
- **Week View**:
  - 7-day columns
  - Hourly time slots (8 AM - 6 PM)
  - Appointment cards in time slots
  - Scrollable time grid

**Color Coding**:
- Confirmed: Blue dots/cards
- Pending: Yellow dots/cards
- Completed: Green dots/cards
- Cancelled: Red dots/cards

**Interactions**:
- Click day to select
- Toggle view mode
- Navigate months
- Scroll week view

**Props**: None (self-contained state)

### Modal Components

#### `/components/SandboxAuthModal.tsx`
**Purpose**: EHR sandbox authorization flow

**Features**:
- 3-step wizard (Select System, Authorize, Configure)
- EHR system selection (Epic, Cerner, Athena, Allscripts)
- Mock OAuth authorization
- Permission configuration checkboxes
- Progress indicator
- Success confirmation

**Flow**:
1. **Step 1**: Choose EHR system
2. **Step 2**: Authorize access (simulated)
3. **Step 3**: Configure permissions (read/write toggles)

**Props**:
- `isOpen: boolean`
- `onClose: () => void`
- `onComplete: () => void`

#### `/components/AddEHRModal.tsx`
**Purpose**: Simple EHR system selector

**Features**:
- List of available EHR systems
- System logos/icons
- "Connect" buttons
- Close/cancel actions

**Props**:
- `isOpen: boolean`
- `onClose: () => void`
- `onSelectEHR: (system: string) => void`

#### `/components/EHRConnectionModal.tsx`
**Purpose**: Enhanced EHR connection with live sync

**Features**:
- Similar to SandboxAuthModal
- Additional live sync toggle
- Sync frequency settings
- Connection testing
- Detailed permissions

**Props**:
- `isOpen: boolean`
- `onClose: () => void`

#### `/components/PharmacyConnectionModal.tsx`
**Purpose**: 4-step pharmacy integration wizard

**Steps**:
1. **Search Pharmacy**: Search bar, results list
2. **Verify Details**: Address, hours, contact confirmation
3. **Configure Settings**: Notification preferences, auto-refill
4. **Success**: Connection confirmation

**Features**:
- Pharmacy search (mock data)
- Location display
- Operating hours
- Contact information
- Preference toggles
- Success animation

**Props**:
- `isOpen: boolean`
- `onClose: () => void`
- `onComplete: () => void`

#### `/components/PatientIntakeModal.tsx`
**Purpose**: AI-powered patient intake session

**Features**:
- **Chat Interface**: Message bubbles (patient vs AI)
- **Real-time Typing**: Simulated AI thinking
- **Message Types**:
  - Text messages
  - Quick reply buttons
  - Form submissions
- **Auto-scroll**: Latest message visible
- **Input Field**: Patient response entry
- **Header**: Patient info, session timer
- **Footer**: End session button

**Conversation Flow**:
1. AI greeting
2. Reason for visit question
3. Symptoms inquiry
4. Medical history
5. Confirmation & summary
6. Appointment scheduling

**Data Extraction**:
- Chief complaint
- Symptoms
- Duration
- Medical history
- Allergies
- Current medications

**Props**:
- `isOpen: boolean`
- `onClose: () => void`

#### `/components/PatientIntakeQuickGuide.tsx`
**Purpose**: Help documentation for intake feature

**Features**:
- Feature overview
- Benefits list
- How it works steps
- Best practices
- FAQ section

**Props**:
- `isOpen: boolean`
- `onClose: () => void`

#### `/components/NewAppointmentModal.tsx`
**Purpose**: Schedule new appointment form

**Fields**:
- Patient selection (dropdown)
- Appointment type (dropdown)
- Date picker
- Time slot selection
- Duration
- Notes (textarea)

**Props**:
- `isOpen: boolean`
- `onClose: () => void`
- `onSave: (data) => void`

#### `/components/NewPrescriptionModal.tsx`
**Purpose**: Create prescription form

**Fields**:
- Patient selection
- Medication search/select
- Dosage
- Frequency
- Duration
- Refills
- Instructions
- Pharmacy selection

**Props**:
- `isOpen: boolean`
- `onClose: () => void`
- `onSave: (data) => void`

#### `/components/NewInvoiceModal.tsx`
**Purpose**: Create billing invoice

**Fields**:
- Patient selection
- Service type
- Service description
- Amount
- Due date
- Payment method
- Notes

**Props**:
- `isOpen: boolean`
- `onClose: () => void`
- `onSave: (data) => void`

### Analytics Components

#### `/components/ConversationQueue.tsx`
**Purpose**: Live conversation monitoring

**Features**:
- Active conversations list
- Patient name, topic
- Status indicators (Active, Waiting, In Progress)
- Duration timer
- AI confidence score
- Quick actions (View, Take Over)

**Data Structure**:
```typescript
{
  id: number;
  patient: string;
  topic: string;
  status: 'Active' | 'Waiting' | 'In Progress';
  duration: string;
  confidence: number; // 0-100
}
```

#### `/components/ConversationActivity.tsx`
**Purpose**: 24-hour conversation volume chart

**Features**:
- Line chart (Recharts)
- Hourly data points
- Interactive tooltips
- Gradient fill
- Time axis (12 AM - 11 PM)

#### `/components/CallTransferOverview.tsx`
**Purpose**: Call transfer statistics

**Features**:
- Transfer rate metrics
- Department breakdown
- Pie chart visualization
- Color-coded segments

**Departments**:
- Scheduling
- Billing
- Clinical
- Pharmacy
- General

#### `/components/PatientSatisfaction.tsx`
**Purpose**: Patient feedback metrics

**Features**:
- Overall satisfaction score (out of 5)
- Star rating display
- Feedback categories
- Trend indicators
- Recent reviews

#### `/components/CallHeatmap.tsx`
**Purpose**: Call volume heatmap by time

**Features**:
- 7-day × 24-hour grid
- Color intensity by call volume
- Hover tooltips
- Peak time identification
- Day labels (Mon-Sun)
- Hour labels (12 AM - 11 PM)

**Color Scale**:
- Low volume: Light blue
- Medium volume: Medium blue
- High volume: Dark blue
- Very high volume: Teal

### Tab Components

#### `/components/tabs/ActivityTab.tsx`
**Purpose**: Conversations page activity view

**Sections**:
- Conversation queue (top)
- Conversation activity chart
- Call transfer overview
- Patient satisfaction metrics

#### `/components/tabs/ClinicPerformanceTab.tsx`
**Purpose**: Clinic-wide performance metrics

**Features**:
- Performance KPIs
- Department statistics
- Provider metrics
- Efficiency scores

#### `/components/tabs/OutboundCallsTab.tsx`
**Purpose**: Outbound call analytics

**Features**:
- Call heatmap
- Outbound call volume
- Success rate metrics
- Campaign performance

### Documentation Components

#### `/components/DocumentationModal.tsx`
**Purpose**: General help/documentation viewer

**Features**:
- Markdown content support
- Searchable documentation
- Category navigation
- Code examples
- Images and diagrams

**Props**:
- `isOpen: boolean`
- `onClose: () => void`
- `content: string` - Documentation content

#### `/components/AIExtractionFlowDiagram.tsx`
**Purpose**: Visual flow diagram for AI intake

**Features**:
- Step-by-step visualization
- Process flow arrows
- Icon representations
- Color-coded stages
- Explanatory text

**Flow Stages**:
1. Patient initiates contact
2. AI greeting and triage
3. Information extraction
4. Data validation
5. EHR integration
6. Provider notification

---

## User Flows

### Authentication Flow

#### Login Flow
1. User lands on **LoginPage**
2. Enters email and password
3. (Optional) Checks "Remember me"
4. (Optional) Clicks "Forgot password" → Password reset flow
5. Clicks "Sign In" button
6. App.tsx sets `isAuthenticated = true`
7. User redirected to **OverviewPage**

**Alternative**: Click "Continue with Google" → OAuth flow (simulated)

**Demo Access**: Any credentials work in sandbox mode

#### Signup Flow
1. User clicks "Sign up" on LoginPage
2. Navigated to **SignupPage**
3. Enters full name, email, password, confirm password
4. Checks "I agree to terms" checkbox
5. Clicks "Create Account"
6. App.tsx sets `isAuthenticated = true`
7. User redirected to **OverviewPage**

**Alternative**: Click "Sign in" to return to LoginPage

#### Logout Flow
1. User clicks profile dropdown in DashboardHeader
2. Clicks "Logout"
3. App.tsx sets `isAuthenticated = false`
4. All state cleared
5. User redirected to **LoginPage**

### EHR Integration Flow

#### First-Time EHR Connection
1. User on **SettingsPage** → EHR Connections tab
2. Clicks "Add EHR System"
3. **AddEHRModal** opens
4. User selects EHR system (e.g., "Epic")
5. Modal closes
6. **SandboxAuthModal** opens automatically
7. **Step 1**: Confirm Epic selection
8. Click "Continue to Authorization"
9. **Step 2**: Mock authorization screen appears
10. Click "Authorize Access"
11. **Step 3**: Configure permissions (checkboxes)
12. Click "Complete Setup"
13. Success message appears
14. Modal closes
15. Epic appears in "Connected Systems" list

#### Sidebar EHR Connection
1. User in dashboard, sees sidebar
2. Clicks "Add EHR" button in sidebar
3. **AddEHRModal** opens
4. (Continue as above from step 4)

#### Managing Existing Connections
1. User on **SettingsPage** → EHR Connections tab
2. Sees list of connected systems
3. Each connection shows:
   - System name and logo
   - Connection status (Active/Inactive)
   - Last sync time
   - "Disconnect" button
   - "Sync Now" button
4. Click "Disconnect" → Confirmation dialog → Remove connection
5. Click "Sync Now" → Manual data sync trigger

### Pharmacy Integration Flow

#### Connecting a Pharmacy
1. User on **PrescriptionsPage**
2. Clicks "Connect Pharmacy" button
3. **PharmacyConnectionModal** opens

**Step 1: Search Pharmacy**
4. User types pharmacy name or location
5. Results list appears (CVS, Walgreens, etc.)
6. User selects a pharmacy
7. Clicks "Continue"

**Step 2: Verify Details**
8. Pharmacy info displayed (address, hours, phone)
9. User reviews information
10. Clicks "Confirm Details"

**Step 3: Configure Settings**
11. User sets preferences:
    - Refill notifications (toggle)
    - Low stock alerts (toggle)
    - Auto-refill (toggle)
    - Preferred communication method (dropdown)
12. Clicks "Connect Pharmacy"

**Step 4: Success**
13. Success screen with confirmation
14. "View Prescriptions" or "Add Another Pharmacy" options
15. Modal closes
16. Pharmacy appears in "Connected Pharmacies" panel

#### Managing Pharmacy Connections
1. User on **PrescriptionsPage**
2. Scrolls to "Connected Pharmacies" panel
3. Each pharmacy shows:
   - Logo and name
   - Address
   - Connection date
   - Status badge
   - "Disconnect" button
4. Click "Disconnect" → Confirmation → Remove pharmacy

### Appointment Management Flow

#### Creating a New Appointment
1. User on **AppointmentsPage** or **OverviewPage**
2. Clicks "Schedule Appointment" / "New Appointment"
3. **NewAppointmentModal** opens
4. User fills form:
   - Select patient (dropdown or search)
   - Select appointment type (Consultation, Follow-up, etc.)
   - Choose date (calendar picker)
   - Choose time slot
   - Set duration (15min, 30min, 1hr)
   - Add notes (optional)
5. Clicks "Schedule Appointment"
6. Modal closes
7. Toast notification: "Appointment scheduled successfully"
8. Appointment appears in calendar
9. Patient receives notification (simulated)

#### Viewing Appointments
**Calendar View**:
1. User on **AppointmentsPage**
2. Sees calendar with appointment indicators
3. Toggles between Month/Week view
4. Clicks on a day → Shows appointments for that day
5. In Week view, sees appointments in time slots

**List View** (in OverviewPage Quick Scheduler):
1. Shows next 5 upcoming appointments
2. Each shows: patient, time, type, status
3. Click "View All" → Navigate to AppointmentsPage

#### Managing Existing Appointments
1. User clicks on appointment card
2. Appointment details dialog opens
3. Options:
   - Reschedule (opens date/time picker)
   - Cancel (confirmation required)
   - Mark as Completed
   - Add notes
   - Send reminder to patient
4. Changes saved automatically
5. Status badge updates in calendar

### Prescription Management Flow

#### Creating a Prescription
1. User on **PrescriptionsPage** or patient profile
2. Clicks "New Prescription"
3. **NewPrescriptionModal** opens
4. User fills form:
   - Select patient
   - Search medication (autocomplete)
   - Enter dosage (e.g., "10mg")
   - Set frequency (e.g., "Twice daily")
   - Set duration (e.g., "30 days")
   - Number of refills (0-12)
   - Special instructions
   - Select pharmacy (from connected list)
5. Clicks "Send to Pharmacy"
6. Modal closes
7. Toast: "Prescription sent successfully"
8. Prescription appears in active prescriptions list
9. Pharmacy receives electronic prescription (simulated)

#### Managing Prescriptions
1. User on **PrescriptionsPage**
2. Views prescriptions table
3. Each prescription shows:
   - Patient name
   - Medication + dosage
   - Status (Active/Pending/Completed)
   - Refills remaining
   - Date prescribed
4. Actions available:
   - **View**: Full prescription details
   - **Refill**: Send refill to pharmacy
   - **Discontinue**: Mark as inactive
   - **Edit**: Modify dosage/instructions
5. Click "Refill" → Confirmation → Sent to pharmacy
6. Refills count decrements

#### Prescription Refill Requests
1. Patient requests refill (external trigger)
2. Appears in "Pending Refills" count
3. Provider reviews request on PrescriptionsPage
4. Options:
   - Approve → Sends to pharmacy
   - Deny → Requires appointment
   - Modify → Adjust dosage/quantity
5. Patient notified of decision

### Billing & Payments Flow

#### Creating an Invoice
1. User on **BillingPage**
2. Clicks "New Invoice"
3. **NewInvoiceModal** opens
4. User fills form:
   - Select patient
   - Select service type (Consultation, Procedure, etc.)
   - Service description
   - Amount (auto-populated or manual)
   - Due date
   - Payment method accepted
   - Notes/terms
5. Clicks "Create Invoice"
6. Modal closes
7. Invoice generated with unique ID
8. Patient receives invoice (email/portal)
9. Invoice appears in "Recent Invoices" table

#### Processing Payments
1. User on **BillingPage**
2. Views invoices table
3. Pending invoices highlighted
4. Click "View" on invoice
5. Invoice details dialog opens
6. Options:
   - Record payment (enter amount, method, date)
   - Send reminder to patient
   - Mark as paid
   - Void invoice
7. Record payment → Status changes to "Paid"
8. Outstanding balance updates

#### Managing Overdue Invoices
1. Overdue invoices show in red
2. "Outstanding Balance" KPI shows total overdue
3. Automated reminders sent (configurable in settings)
4. Click invoice → Send manual reminder
5. Options for payment plans (future feature)

### Patient Intake Flow (AI-Powered)

#### Starting an Intake Session
1. Patient calls/messages clinic
2. Provider initiates intake session:
   - From **OverviewPage**: Click "Start New Intake"
   - From **ConversationsPage**: Auto-started by AI
3. **PatientIntakeModal** opens
4. AI greeting appears in chat

#### Conversation Flow
**Phase 1: Greeting & Identification**
5. AI: "Hello! I'm here to help. May I have your name?"
6. Patient responds (types or voice-to-text)
7. AI: "Thank you, [Name]. What brings you in today?"

**Phase 2: Chief Complaint**
8. Patient describes reason (e.g., "I have a headache")
9. AI confirms understanding
10. AI: "How long have you been experiencing this?"

**Phase 3: Symptom Details**
11. Patient describes duration and severity
12. AI asks follow-up questions:
    - "Any other symptoms?"
    - "On a scale of 1-10, how severe?"
    - "Does anything make it better or worse?"

**Phase 4: Medical History**
13. AI: "Do you have any allergies?"
14. AI: "Are you currently taking any medications?"
15. AI: "Any previous similar episodes?"

**Phase 5: Summary & Confirmation**
16. AI summarizes all information
17. AI: "Is this information correct?"
18. Patient confirms or corrects

**Phase 6: Next Steps**
19. AI: "Would you like to schedule an appointment?"
20. AI offers available time slots
21. Patient selects slot
22. AI: "Your appointment is confirmed for [Date/Time]"

#### Data Extraction & EHR Integration
23. In background, AI extracts:
    - Chief complaint
    - Symptoms list
    - Duration/severity
    - Allergies
    - Current medications
    - Medical history notes
24. Data auto-populates in EHR
25. Provider receives notification
26. Provider reviews and approves data
27. Appointment created automatically
28. Patient receives confirmation

#### Viewing Intake History
1. User on **ConversationsPage** → Activity tab
2. Sees list of recent intake sessions
3. Click session → Full transcript
4. Extracted data highlighted
5. Confidence scores shown
6. Option to edit/correct data

### Voice Call Flow

#### Receiving an AI Call
1. Patient calls clinic phone number
2. AI answers: "Thank you for calling [Clinic Name]"
3. AI: "How can I help you today?"
4. Patient responds (speech-to-text)
5. AI routes based on intent:
   - Appointment scheduling → Booking flow
   - Prescription refill → Refill process
   - Billing question → Transfer to billing
   - Medical question → Transfer to nurse/provider
   - General inquiry → AI handles directly

#### Monitoring Live Calls
1. Provider on **VoicePage** or **ConversationsPage**
2. Sees "Total Calls Today" metric
3. "Recent Calls" table shows:
   - Patient name
   - Call type
   - Duration
   - Status (Active, Completed, Transferred)
   - Timestamp
4. Active calls highlighted
5. Click "Listen" → Join call or listen to recording
6. Click "Transcript" → View text transcript

#### Call Transfer Flow
1. AI determines transfer needed
2. AI: "Let me connect you with [Department]"
3. Call placed on hold (music)
4. Provider receives notification
5. Provider clicks "Accept Call"
6. AI provides context summary
7. Provider takes over conversation
8. Call logged in system

#### Call Analytics
1. User on **VoicePage**
2. Views call activity chart (24-hour)
3. Sees peak call times
4. "AI Resolution Rate" shows % handled by AI
5. "Average Call Duration" metric
6. Heatmap shows call patterns by day/hour
7. Common topics analyzed
8. Improvement suggestions generated

### Settings & Configuration Flow

#### Updating Profile
1. User on **SettingsPage** → Profile tab
2. Click avatar → Upload new photo
3. Edit fields (name, email, phone, specialty, license, bio)
4. Click "Save Changes"
5. Toast: "Profile updated successfully"
6. Changes reflected in header

#### Managing Notifications
1. User on **SettingsPage** → Notifications tab
2. Toggle preferences:
   - Email notifications
   - Push notifications
   - SMS alerts
   - Appointment reminders
   - Prescription alerts
   - Billing updates
3. Set frequency (Immediate, Daily digest, Weekly)
4. Click "Save Preferences"
5. Settings applied immediately

#### Security Settings
1. User on **SettingsPage** → Security tab
2. **Change Password**:
   - Enter current password
   - Enter new password
   - Confirm new password
   - Click "Update Password"
3. **Two-Factor Authentication**:
   - Enable toggle
   - Choose method (SMS, Authenticator app)
   - Verify setup
4. **Session Management**:
   - View active sessions
   - Revoke sessions
   - Set auto-logout time
5. **Login History**:
   - View past logins
   - IP addresses
   - Device information

---

## Integration Systems

### EHR/EMR Integration

#### Supported Systems
1. **Epic**
   - API: Epic FHIR R4
   - Data sync: Bidirectional
   - Real-time updates: Yes
   - Supported modules: Patients, Appointments, Clinical Notes, Lab Results

2. **Cerner**
   - API: Cerner FHIR R4
   - Data sync: Bidirectional
   - Real-time updates: Yes
   - Supported modules: Patients, Orders, Medications, Encounters

3. **Athena Health**
   - API: AthenaNet API v1
   - Data sync: Bidirectional
   - Real-time updates: Polling (15 min)
   - Supported modules: Patients, Appointments, Documents, Billing

4. **Allscripts**
   - API: Allscripts FHIR
   - Data sync: Bidirectional
   - Real-time updates: Polling (30 min)
   - Supported modules: Patients, Medications, Allergies, Vitals

#### Data Synchronization
**Sync Modes**:
- **Real-time**: Immediate sync on changes (Epic, Cerner)
- **Polling**: Periodic checks (Athena: 15min, Allscripts: 30min)
- **Manual**: User-triggered sync
- **Scheduled**: Nightly batch sync for bulk data

**Synced Data Types**:
- Patient demographics
- Appointment schedules
- Clinical notes and documentation
- Prescriptions and medications
- Lab results and reports
- Billing codes and charges
- Allergies and medical history
- Vital signs
- Immunization records

**Sync Status Indicators**:
- 🟢 Active: Currently syncing
- 🟡 Pending: Queued for sync
- 🔴 Error: Sync failed
- ⚪ Inactive: Connection paused

#### Authorization & Security
**OAuth 2.0 Flow**:
1. User initiates connection
2. Redirect to EHR provider login
3. User authorizes MantraAssist
4. EHR returns authorization code
5. MantraAssist exchanges code for access token
6. Token stored securely (encrypted)
7. Refresh token used for long-term access

**Permissions Requested**:
- Read patient data
- Write clinical notes
- Schedule appointments
- Create prescriptions
- Read lab results
- Write billing codes

**Security Measures**:
- HIPAA-compliant encryption (AES-256)
- TLS 1.3 for data in transit
- Token rotation every 24 hours
- Audit logs for all access
- IP whitelisting (optional)
- Session timeout (15 minutes inactivity)

### Pharmacy Integration

#### Connection Process
See "Pharmacy Integration Flow" above for detailed steps.

#### Supported Pharmacies
- **Major Chains**: CVS, Walgreens, Rite Aid, Walmart, Target
- **Independent Pharmacies**: Via SureScripts network
- **Mail-Order**: Express Scripts, Optum Rx
- **Specialty**: Specialty pharmacy networks

#### E-Prescribing (EPCS)
**Features**:
- Electronic transmission to pharmacy
- Controlled substance support (EPCS certified)
- Real-time formulary checks
- Insurance verification
- Generic substitution suggestions
- Drug interaction alerts
- Dosage validation

**NCPDP SCRIPT Standard**:
- SCRIPT 2017071 compliant
- NewRx, RefillRequest, RxFill messages
- Status notifications
- Error handling

**Prescription Lifecycle**:
1. **Created**: Provider creates prescription
2. **Sent**: Transmitted to pharmacy
3. **Received**: Pharmacy acknowledges
4. **In Progress**: Being filled
5. **Ready**: Available for pickup
6. **Picked Up**: Patient collected
7. **Delivered**: Shipped to patient (mail-order)

#### Pharmacy Benefits
- **Refill Reminders**: Automated notifications
- **Low Stock Alerts**: Proactive refill suggestions
- **Price Comparison**: Find lowest cost pharmacy
- **Coupon Integration**: GoodRx, SingleCare
- **Delivery Tracking**: Real-time package tracking

### AI Integration

#### Natural Language Processing (NLP)
**Engine**: Proprietary AI model
**Capabilities**:
- Intent classification
- Entity extraction
- Sentiment analysis
- Medical terminology understanding
- Multi-language support (10+ languages)

**Use Cases**:
- Patient intake conversations
- Call routing and triage
- Documentation auto-generation
- Prescription parsing
- Billing code suggestions

#### Speech-to-Text
**Provider**: Google Cloud Speech-to-Text
**Features**:
- Real-time transcription
- Medical vocabulary
- Speaker diarization
- Noise cancellation
- Multiple accents supported

#### Text-to-Speech
**Provider**: Amazon Polly
**Features**:
- Natural-sounding voices
- SSML support for emphasis
- Multiple voice options
- Consistent pronunciation of medical terms

#### AI Confidence Scoring
**Scoring System** (0-100%):
- **90-100%**: High confidence, auto-approve
- **70-89%**: Medium confidence, flag for review
- **Below 70%**: Low confidence, requires human review

**Factors Affecting Score**:
- Audio quality
- Speech clarity
- Medical term complexity
- Context completeness
- Historical accuracy

---

## AI Features

### Patient Intake Automation

#### How It Works
1. **Greeting**: AI initiates conversation
2. **Triage**: Determines urgency and type
3. **Data Collection**: Gathers relevant information
4. **Validation**: Confirms data accuracy
5. **EHR Integration**: Populates patient record
6. **Scheduling**: Books appropriate appointment
7. **Notification**: Alerts provider

#### Extracted Information
- **Demographics**: Name, DOB, contact info
- **Chief Complaint**: Primary reason for visit
- **Symptoms**: List of symptoms with severity
- **Duration**: How long symptoms have persisted
- **Medical History**: Relevant past conditions
- **Allergies**: Drug and environmental allergies
- **Current Medications**: Active prescriptions
- **Insurance**: Coverage information
- **Preferred Appointment**: Date/time preferences

#### Intelligence Features
- **Context Awareness**: Remembers conversation history
- **Empathy**: Appropriate emotional responses
- **Clarification**: Asks follow-up questions
- **Summarization**: Concise summary of visit
- **Multi-turn Dialogue**: Handles complex conversations
- **Interruption Handling**: Gracefully manages topic changes

### Voice Call Analytics

#### Call Metrics Tracked
- **Volume**: Total calls per hour/day/week/month
- **Duration**: Average, min, max call length
- **Resolution Rate**: % calls handled by AI
- **Transfer Rate**: % calls transferred to human
- **Abandonment Rate**: % calls dropped
- **Wait Time**: Average hold time
- **Satisfaction**: Post-call ratings

#### Call Topics Analysis
**Auto-categorized Topics**:
- Appointment scheduling (35%)
- Prescription refills (25%)
- Billing inquiries (15%)
- Medical questions (12%)
- General information (8%)
- Other (5%)

**Trend Identification**:
- Seasonal patterns
- Peak call times
- Common pain points
- Frequent questions

#### Performance Insights
- **Peak Hours**: Identifies busiest times
- **Staffing Recommendations**: Suggests optimal coverage
- **Script Improvements**: AI suggests better responses
- **Training Opportunities**: Highlights knowledge gaps

### Documentation Automation

#### Auto-generated Documents
1. **SOAP Notes**: Subjective, Objective, Assessment, Plan
2. **Encounter Summaries**: Brief visit overview
3. **Referral Letters**: Specialist referral templates
4. **Patient Instructions**: Discharge and care instructions
5. **Prior Authorizations**: Insurance pre-approval forms

#### AI-Assisted Charting
- **Real-time Transcription**: Doctor-patient conversation
- **Key Point Extraction**: Important clinical details
- **ICD-10 Coding**: Automated diagnosis codes
- **CPT Coding**: Procedure code suggestions
- **Template Population**: Auto-fills templates
- **Review & Approve**: Provider final review

#### Quality Assurance
- **Completeness Check**: Ensures all sections filled
- **Accuracy Validation**: Cross-references with EHR
- **Compliance Review**: Checks HIPAA and regulations
- **Coding Validation**: Verifies code appropriateness

### Predictive Analytics

#### Patient Risk Scoring
- **No-show Prediction**: Likelihood to miss appointment
- **Readmission Risk**: 30-day readmission probability
- **Medication Adherence**: Compliance prediction
- **Health Deterioration**: Early warning signs

#### Practice Optimization
- **Revenue Forecasting**: Predicted monthly revenue
- **Appointment Optimization**: Ideal scheduling patterns
- **Resource Allocation**: Staff and equipment needs
- **Patient Volume Trends**: Upcoming busy periods

---

## Data Models

### Patient Model
```typescript
interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  gender: 'Male' | 'Female' | 'Other';
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  insurance: {
    provider: string;
    policyNumber: string;
    groupNumber: string;
  };
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  medicalHistory: {
    allergies: string[];
    chronicConditions: string[];
    surgeries: string[];
    familyHistory: string[];
  };
  currentMedications: Medication[];
  status: 'Active' | 'Inactive';
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}
```

### Appointment Model
```typescript
interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  providerId: string;
  providerName: string;
  date: Date;
  time: string;
  duration: number; // minutes
  type: 'Consultation' | 'Follow-up' | 'Procedure' | 'Check-up' | 'Urgent';
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled' | 'No-show';
  reason: string;
  notes: string;
  location: string;
  isVirtual: boolean;
  virtualLink?: string;
  reminders: {
    sent: boolean;
    sentAt?: Date;
  }[];
  createdAt: Date;
  updatedAt: Date;
}
```

### Prescription Model
```typescript
interface Prescription {
  id: string;
  patientId: string;
  patientName: string;
  providerId: string;
  providerName: string;
  medication: {
    name: string;
    genericName: string;
    ndc: string; // National Drug Code
  };
  dosage: string;
  frequency: string;
  duration: string;
  quantity: number;
  refills: number;
  refillsRemaining: number;
  instructions: string;
  pharmacyId: string;
  pharmacyName: string;
  status: 'Active' | 'Pending' | 'Completed' | 'Discontinued';
  isPriorAuthRequired: boolean;
  prescribedDate: Date;
  expirationDate: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

### Invoice Model
```typescript
interface Invoice {
  id: string;
  invoiceNumber: string;
  patientId: string;
  patientName: string;
  serviceDate: Date;
  serviceType: string;
  description: string;
  items: {
    description: string;
    code: string; // CPT code
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
  subtotal: number;
  tax: number;
  total: number;
  amountPaid: number;
  amountDue: number;
  status: 'Paid' | 'Pending' | 'Overdue' | 'Cancelled';
  dueDate: Date;
  paymentMethod?: 'Card' | 'Insurance' | 'Cash' | 'Check';
  paymentDate?: Date;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Conversation Model
```typescript
interface Conversation {
  id: string;
  patientId: string;
  patientName: string;
  type: 'Intake' | 'Support' | 'Scheduling' | 'Billing';
  channel: 'Voice' | 'Chat' | 'SMS';
  status: 'Active' | 'Waiting' | 'In Progress' | 'Completed' | 'Transferred';
  messages: {
    id: string;
    sender: 'Patient' | 'AI' | 'Provider';
    content: string;
    timestamp: Date;
    metadata?: any;
  }[];
  extractedData: {
    chiefComplaint?: string;
    symptoms?: string[];
    duration?: string;
    severity?: number;
    allergies?: string[];
    medications?: string[];
    [key: string]: any;
  };
  aiConfidence: number; // 0-100
  duration: number; // seconds
  wasTransferred: boolean;
  transferredTo?: string;
  startedAt: Date;
  endedAt?: Date;
}
```

### EHR Connection Model
```typescript
interface EHRConnection {
  id: string;
  system: 'Epic' | 'Cerner' | 'Athena' | 'Allscripts' | 'Other';
  organizationId: string;
  organizationName: string;
  status: 'Active' | 'Inactive' | 'Error';
  lastSync: Date;
  syncFrequency: 'Real-time' | '15min' | '30min' | 'Hourly' | 'Daily';
  permissions: {
    readPatients: boolean;
    writePatients: boolean;
    readAppointments: boolean;
    writeAppointments: boolean;
    readClinicalNotes: boolean;
    writeClinicalNotes: boolean;
    readPrescriptions: boolean;
    writePrescriptions: boolean;
  };
  credentials: {
    accessToken: string; // encrypted
    refreshToken: string; // encrypted
    expiresAt: Date;
  };
  errorLog: {
    timestamp: Date;
    error: string;
  }[];
  createdAt: Date;
  updatedAt: Date;
}
```

### Pharmacy Connection Model
```typescript
interface PharmacyConnection {
  id: string;
  pharmacyId: string;
  name: string;
  chain?: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  phone: string;
  fax: string;
  hours: {
    [day: string]: {
      open: string;
      close: string;
    };
  };
  isPrimary: boolean;
  status: 'Active' | 'Inactive';
  preferences: {
    refillNotifications: boolean;
    lowStockAlerts: boolean;
    autoRefill: boolean;
    preferredCommunication: 'Phone' | 'Fax' | 'Electronic';
  };
  connectedAt: Date;
  lastOrder?: Date;
}
```

### Provider Model
```typescript
interface Provider {
  id: string;
  firstName: string;
  lastName: string;
  title: string; // MD, DO, NP, PA, etc.
  specialty: string;
  licenseNumber: string;
  npi: string; // National Provider Identifier
  email: string;
  phone: string;
  avatar?: string;
  bio: string;
  credentials: string[];
  languages: string[];
  acceptingNewPatients: boolean;
  schedule: {
    [day: string]: {
      available: boolean;
      start: string;
      end: string;
      breaks: {
        start: string;
        end: string;
      }[];
    };
  };
  settings: {
    notifications: {
      email: boolean;
      push: boolean;
      sms: boolean;
    };
    autoConfirmAppointments: boolean;
    bufferTimeBetweenAppointments: number; // minutes
  };
  createdAt: Date;
  updatedAt: Date;
}
```

---

## Design Patterns

### State Management Pattern
**Current Implementation**: Local component state with React Hooks

```typescript
// Typical state pattern in components
const [isModalOpen, setIsModalOpen] = useState(false);
const [selectedItem, setSelectedItem] = useState(null);
const [data, setData] = useState([]);

// Effect for data fetching
useEffect(() => {
  // Simulate API call
  const fetchData = async () => {
    // In production, would fetch from API
    setData(mockData);
  };
  fetchData();
}, []);
```

**For Scaling**:
- Consider Context API for global state (user, auth)
- Redux Toolkit for complex state management
- React Query for server state caching

### Component Composition Pattern

**Container/Presentational Pattern**:
```typescript
// Page (Container) - Logic
export function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const handleNewAppointment = () => { /* logic */ };
  
  return (
    <AppointmentCalendar 
      appointments={appointments}
      onNewAppointment={handleNewAppointment}
    />
  );
}

// Component (Presentational) - UI
export function AppointmentCalendar({ appointments, onNewAppointment }) {
  return (
    // Render UI
  );
}
```

### Modal Management Pattern

**Centralized in App.tsx**:
```typescript
const [modals, setModals] = useState({
  sandboxAuth: false,
  addEHR: false,
  patientIntake: false,
  // etc.
});

const openModal = (modalName) => {
  setModals(prev => ({ ...prev, [modalName]: true }));
};

const closeModal = (modalName) => {
  setModals(prev => ({ ...prev, [modalName]: false }));
};
```

**Benefits**:
- Single source of truth
- Prevent multiple modals
- Easy z-index management
- Consistent animations

### Data Fetching Pattern

**Mock Data Strategy**:
```typescript
// For demo/development
const mockAppointments = [
  { id: 1, patient: "John Doe", ... },
  // ...
];

// In production, replace with:
const fetchAppointments = async () => {
  const response = await fetch('/api/appointments');
  return response.json();
};
```

**Loading States**:
```typescript
const [isLoading, setIsLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  const loadData = async () => {
    try {
      setIsLoading(true);
      const data = await fetchData();
      setData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };
  loadData();
}, []);

if (isLoading) return <Skeleton />;
if (error) return <Alert variant="destructive">{error}</Alert>;
```

### Form Handling Pattern

**React Hook Form Integration**:
```typescript
import { useForm } from 'react-hook-form@7.55.0';

function NewAppointmentForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const onSubmit = (data) => {
    console.log(data);
    // API call
  };
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input {...register("patientName", { required: true })} />
      {errors.patientName && <span>Required</span>}
      {/* ... */}
    </form>
  );
}
```

### Notification Pattern

**Toast Notifications**:
```typescript
import { toast } from 'sonner@2.0.3';

const handleSave = () => {
  try {
    // Save logic
    toast.success('Saved successfully!');
  } catch (error) {
    toast.error('Failed to save');
  }
};
```

**Placement**: Toaster component in App.tsx

### Responsive Design Pattern

**Tailwind Breakpoints**:
```typescript
// Mobile-first approach
<div className="
  flex flex-col          // Mobile: stack
  md:flex-row           // Tablet+: side-by-side
  gap-4                 // Consistent gap
  p-4 md:p-6           // Larger padding on desktop
">
```

**Conditional Rendering**:
```typescript
const isMobile = window.innerWidth < 768;

return (
  <>
    {isMobile ? <MobileNav /> : <DesktopSidebar />}
  </>
);
```

### Error Boundary Pattern

**Recommended Implementation**:
```typescript
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, info) {
    console.error('Error:', error, info);
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}
```

### Accessibility Pattern

**ARIA Labels and Roles**:
```typescript
<button 
  aria-label="Close modal"
  onClick={onClose}
>
  <X className="w-4 h-4" />
</button>

<nav aria-label="Main navigation">
  {/* navigation items */}
</nav>

<div role="alert" aria-live="assertive">
  {errorMessage}
</div>
```

**Keyboard Navigation**:
```typescript
const handleKeyDown = (e) => {
  if (e.key === 'Escape') {
    onClose();
  }
  if (e.key === 'Enter') {
    onSubmit();
  }
};

<div onKeyDown={handleKeyDown} tabIndex={0}>
```

---

## Technical Details

### Performance Optimizations

#### 100% Zoom Optimization
- **Sidebar**: Reduced from 256px to 240px
- **Padding**: Reduced from 16-24px to 12-16px
- **Header Height**: Reduced to compact size
- **Card Spacing**: Reduced gaps to 12-16px
- **Font Sizes**: Optimized via globals.css
- **Result**: No horizontal scroll at 100% zoom on 1920x1080

#### Component Optimization
```typescript
// Memoization for expensive components
const MemoizedChart = React.memo(PatientEngagementChart);

// useMemo for expensive calculations
const sortedAppointments = useMemo(() => {
  return appointments.sort((a, b) => 
    new Date(a.date) - new Date(b.date)
  );
}, [appointments]);

// useCallback for event handlers
const handleClick = useCallback(() => {
  // handler logic
}, [dependencies]);
```

#### Code Splitting
```typescript
// Lazy load pages
const AppointmentsPage = React.lazy(() => 
  import('./pages/AppointmentsPage')
);

// Suspense wrapper
<Suspense fallback={<PageSkeleton />}>
  <AppointmentsPage />
</Suspense>
```

### Browser Compatibility
- **Chrome**: 100% (primary target)
- **Firefox**: 95%
- **Safari**: 95%
- **Edge**: 100%

**Known Issues**:
- Safari: CSS backdrop-filter may have performance issues
- Firefox: Date picker appearance slightly different

### Mobile Responsiveness
**Breakpoints**:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

**Mobile Adjustments**:
- Sidebar: Hidden, hamburger menu
- Tables: Horizontal scroll or card layout
- Charts: Reduced size, touch-friendly
- Modals: Full-screen on mobile

### Security Considerations

#### Authentication
- Session-based auth (in demo)
- JWT tokens (in production)
- Secure cookie storage
- HTTPS only
- CSRF protection

#### Data Protection
- HIPAA compliance requirements
- PHI encryption at rest and in transit
- Audit logging for all data access
- Role-based access control (RBAC)
- Data retention policies

#### API Security
- API key rotation
- Rate limiting
- Input validation
- SQL injection prevention
- XSS protection

### Testing Strategy

**Unit Tests**:
```typescript
// Example with Jest and React Testing Library
import { render, screen } from '@testing-library/react';
import { KPICard } from './KPICard';

test('renders KPI card with correct data', () => {
  render(
    <KPICard 
      title="Total Patients" 
      value="1,234" 
      change="+12.5%" 
      trend="up"
    />
  );
  expect(screen.getByText('Total Patients')).toBeInTheDocument();
  expect(screen.getByText('1,234')).toBeInTheDocument();
});
```

**Integration Tests**:
- Page navigation flows
- Form submissions
- Modal interactions
- API integrations

**E2E Tests** (Playwright/Cypress):
- Complete user journeys
- Critical paths (login, booking appointment)
- Cross-browser testing

---

## Deployment & Environment

### Environment Variables
```bash
# API Configuration
VITE_API_BASE_URL=https://api.mantraassist.com
VITE_API_KEY=your_api_key_here

# EHR Integration
VITE_EPIC_CLIENT_ID=epic_client_id
VITE_CERNER_CLIENT_ID=cerner_client_id

# Feature Flags
VITE_ENABLE_AI_INTAKE=true
VITE_ENABLE_VOICE_CALLS=true

# Analytics
VITE_ANALYTICS_ID=ga_tracking_id
```

### Build Configuration
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "jest",
    "lint": "eslint . --ext ts,tsx"
  }
}
```

### Deployment Platforms
- **Recommended**: Vercel, Netlify (for frontend)
- **Backend**: AWS, Google Cloud, Azure
- **Database**: PostgreSQL (recommended for production)
- **File Storage**: AWS S3, Google Cloud Storage

---

## Future Enhancements

### Planned Features
1. **Mobile App**: React Native version
2. **Telemedicine**: Video consultations
3. **Lab Integration**: Lab results import
4. **Imaging**: DICOM viewer integration
5. **Patient Portal**: Self-service patient access
6. **Multi-language**: Full i18n support
7. **Advanced Analytics**: ML-powered insights
8. **Wearable Integration**: Apple Health, Fitbit
9. **Care Plans**: Automated care plan generation
10. **Population Health**: Cohort management

### Technical Debt
- Migrate to Context API/Redux for state management
- Implement proper error boundaries
- Add comprehensive test coverage
- Optimize bundle size
- Implement proper API error handling
- Add offline support (PWA)

---

## Support & Documentation

### Additional Resources
- **AI Patient Intake Guide**: `/AI_PATIENT_INTAKE_GUIDE.md`
- **Patient Intake Flow**: `/PATIENT_INTAKE_FLOW.md`
- **Guidelines**: `/guidelines/Guidelines.md`
- **Attributions**: `/Attributions.md`

### Key Contacts
- **Technical Support**: support@mantracare.com
- **Integration Help**: integrations@mantracare.com
- **Security Issues**: security@mantracare.com

### Version History
- **v1.0.0**: Initial release with core features
- **v1.1.0**: Added pharmacy integration
- **v1.2.0**: Calendar redesign and 100% zoom optimization
- **Current**: v1.2.0

---

## Conclusion

MantraAssist is a comprehensive healthcare dashboard that combines modern UI/UX with powerful AI capabilities to streamline clinical workflows. This documentation provides a complete reference for understanding, maintaining, and extending the application.

For specific implementation details, refer to the individual component files and the additional documentation resources listed above.

**Last Updated**: November 4, 2025  
**Documentation Version**: 1.0  
**Application Version**: 1.2.0
