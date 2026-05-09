# MSME✦ Growth Platform - Complete Feature Documentation

## 📋 Table of Contents
1. [Overview](#overview)
2. [Core Features](#core-features)
3. [Page Breakdown](#page-breakdown)
4. [Component Architecture](#component-architecture)
5. [Design System](#design-system)
6. [Data Models](#data-models)
7. [User Flows](#user-flows)
8. [Customization Guide](#customization-guide)

---

## 🎯 Overview

**MSME✦** is a premium, modern, startup-level frontend platform built with React, Tailwind CSS, and Framer Motion. It helps Micro, Small, and Medium Enterprises (MSMEs) grow by:

- 🎁 Discovering government schemes and subsidies
- 👥 Connecting with verified experts (CAs, consultants, advisors)
- 📊 Managing business details and tracking opportunities
- 🗺️ Finding local experts near them
- 💬 Real-time chat with professionals

### Design Philosophy

The platform follows a **premium SaaS aesthetic** inspired by Stripe, Notion, Linear, and modern startups:
- Clean, minimalist interface
- Glassmorphism with subtle blur effects
- Smooth, delightful animations
- Dark mode as default (light mode supported)
- Professional typography and spacing
- Responsive across all devices

---

## ✨ Core Features

### 1. **Authentication System**
- Multi-role signup (Individual, Business Owner, CA/Expert)
- Email/Password login
- Role-based onboarding
- Forgot password flow (UI ready)
- Session management (mock)

### 2. **Business Onboarding**
- 4-step guided setup process
- Multi-form validation
- Progress indicators
- Dynamic field rendering
- Auto-save ready (backend integration)

### 3. **Smart Dashboard**
- Personalized statistics cards
- Application/approval tracking chart
- Quick action links
- Collapsible sidebar navigation
- Real-time notification bell

### 4. **Government Schemes Discovery**
- Comprehensive scheme database (5 sample schemes)
- Advanced search functionality
- Multi-filter system (category, subsidy %, state)
- Detailed scheme cards
- Direct apply links

### 5. **Expert Marketplace**
- Verified expert profiles (5 samples)
- Star ratings and reviews
- License number verification
- Location-based search
- Price comparison
- Message and book consultation

### 6. **Messaging System**
- Chat interface with expert/CA
- Message bubbles (sent/received)
- Typing indicators
- File attachment UI
- Online/offline status
- Emoji picker support

### 7. **Theme System**
- Dark mode (default) & Light mode
- Persistent theme preference
- Smooth theme transitions
- Full page coverage

---

## 📄 Page Breakdown

### Landing Page (`/`)

#### Hero Section
```
┌─────────────────────────────────────────────────────┐
│                                                       │
│  Animated Hero with Gradient Background              │
│  Headline: "Grow Your MSME with Smart Guidance"     │
│  Subheading: "Discover subsidies, connect with       │
│               verified experts, and unlock growth"   │
│                                                       │
│  [Get Started Button] [Explore Experts Button]      │
│                                                       │
│           ↓ Scroll Indicator Animation ↓             │
│                                                       │
└─────────────────────────────────────────────────────┘
```

**Features:**
- Animated background gradients (emerald & cyan blobs)
- Staggered text animations
- Smooth CTA button hover effects
- Scroll indicator with pulse animation

#### Features Section
```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  🎯 Smart    │  │  👥 Verified │  │  📈 Growth   │
│  Scheme      │  │  Experts     │  │  Tools       │
│  Discovery   │  │  Marketplace │  │  Dashboard   │
│              │  │              │  │              │
│ AI-powered   │  │ Certified    │  │ Manage all   │
│ scheme       │  │ professionals│  │ business     │
│ matching     │  │ near you     │  │ details      │
└──────────────┘  └──────────────┘  └──────────────┘
```

**Features:**
- 3-column grid layout
- Glassmorphic cards
- Icon + title + description
- Hover scale animation
- Smooth entrance animation

#### How It Works Section
```
┌───┐       ┌───┐       ┌───┐       ┌───┐
│ 1 │─────→ │ 2 │─────→ │ 3 │─────→ │ 4 │
└───┘       └───┘       └───┘       └───┘
Sign Up  Complete   Get Matches  Start Growing
         Profile
```

**Features:**
- 4-step process visualization
- Numbered badges
- Connected flow design
- Staggered animations

#### Testimonials Section
```
┌──────────────────────────────┐
│  ⭐⭐⭐⭐⭐                     │
│  "Found 5 schemes worth ₹20L│
│   in 15 minutes!"           │
│                              │
│  - Rahul Singh               │
│    Food Business Owner       │
└──────────────────────────────┘
```

**Features:**
- 3 sample testimonials
- Star rating display
- User name and role
- Quote formatting
- Scroll-triggered animations

#### Footer
- Copyright information
- Simple, clean design
- Links ready (backend integration)

---

### Authentication Pages

#### Login Page (`/login`)
```
┌─────────────────────────────┐
│   Welcome Back              │
│   Sign in to your account   │
│                             │
│   [Email Input]             │
│   [Password Input] [👁]     │
│                             │
│   [Remember Me] [Forgot?]   │
│   [Sign In Button]          │
│                             │
│   Don't have account?       │
│   [Sign up link]            │
└─────────────────────────────┘
```

**Features:**
- Email input with validation
- Password toggle visibility
- Remember me checkbox
- Forgot password link
- Sign up redirect
- Mock authentication

#### Signup Page (`/signup`)
```
┌─────────────────────────────┐
│   Create Account            │
│                             │
│   I am a:                   │
│   [Individual] [Business] [Expert]
│                             │
│   [Email Input]             │
│   [Password Input] [👁]     │
│                             │
│   [Create Account Button]   │
│                             │
│   Already have account?     │
│   [Sign in link]            │
└─────────────────────────────┘
```

**Features:**
- 3-role selector (Individual/Business/Expert)
- Dynamic role selection
- Email & password inputs
- Password strength indicator (ready)
- Form validation (ready)
- Role-based redirects:
  - Business → Onboarding
  - Expert → Dashboard
  - Individual → Dashboard

---

### Onboarding Page (`/onboarding`)

#### Step 1: Basic Details
```
[■━━━━━━━] Step 1 of 4
Business Name
Business Type     | Industry Category
Location          | State
City
```

Fields:
- Business Name (text)
- Business Type (dropdown)
- Industry Category (dropdown)
- Location (text)
- State (dropdown)
- City (dropdown)

#### Step 2: Business Information
```
[■■━━━━━] Step 2 of 4
GST Number (Optional)
Annual Turnover   | Number of Employees
Years in Business
```

Fields:
- GST Number (text, optional)
- Annual Turnover (currency)
- Number of Employees (number)
- Years in Business (number)

#### Step 3: Growth Goals
```
[■■■━━] Step 3 of 4
Select your growth priorities
[Checkbox] Need Funding
[Checkbox] Need Tax Help
[Checkbox] Need Subsidy Guidance
[Checkbox] Need Compliance Help
[Checkbox] Need Marketing Help
```

Features:
- Multiple selection checkboxes
- Visual feedback on selection
- All goals are optional

#### Step 4: Review & Confirm
```
[■■■■━] Step 4 of 4
Review Details
✓ All information correct
✓ I accept terms & conditions
[Complete Setup Button]
```

Features:
- Summary of entered data
- Terms & conditions checkbox
- Complete setup button
- Success redirect to dashboard

**Onboarding Features:**
- Progress bar (visual + numeric)
- Step indicators
- Form field animations
- Previous/Next navigation
- Auto-disable previous when at step 1
- Smooth transitions between steps
- Data persistence ready (backend)

---

### Dashboard (`/dashboard`)

#### Layout
```
┌──────────────────────────────────────────────────┐
│ MSME✦  [Dashboard] [Schemes] [Experts] ... [🔔] │
├─────────┬──────────────────────────────────────┤
│         │                                        │
│Sidebar  │  Welcome Back! 👋                     │
│         │                                        │
│ Home    │  ┌──────────┐ ┌──────────┐ ...      │
│ Schemes │  │ Eligible │ │ Expert   │          │
│ Experts │  │ Schemes  │ │ Matches  │          │
│Messages │  └──────────┘ └──────────┘          │
│ Saved   │                                        │
│Profile  │  ┌────────────────────────────────┐  │
│Settings │  │ Applications & Approvals Chart  │  │
│         │  │ (Line Chart)                    │  │
│         │  └────────────────────────────────┘  │
│         │                                        │
│         │  ┌──────────┐ ┌──────────┐ ┌────┐   │
│         │  │ Explore  │ │ Find     │ │View│   │
│         │  │ Schemes  │ │ Experts  │ │...│   │
│         │  └──────────┘ └──────────┘ └────┘   │
│         │                                        │
└─────────┴──────────────────────────────────────┘
```

#### Stat Cards
```
Card 1: Eligible Schemes
Icon: 🎯 Target
Value: 12
Trend: +3 new
Color: Emerald gradient

Card 2: Expert Matches
Icon: 👥 Users
Value: 8
Trend: Top rated
Color: Blue gradient

Card 3: Funding Available
Icon: 📈 TrendingUp
Value: ₹25L
Trend: +₹5L eligible
Color: Amber gradient

Card 4: Profile Strength
Icon: ⚡ Zap
Value: 85%
Trend: Complete profile
Color: Purple gradient
```

#### Chart
- Type: Line Chart (Recharts)
- X-axis: Months (Jan-Jun)
- Y-axis: Count (0-150)
- Lines: Applications (emerald), Approvals (cyan)
- Interactive tooltips
- Smooth animations

#### Quick Links
- Explore Schemes (red button)
- Find Experts (cyan button)
- View Opportunities (yellow button)

#### Sidebar
**Expandable/Collapsible:**
- Animated width transition (280px → 80px)
- Logo visibility toggle
- Items:
  - Dashboard (Home icon)
  - Government Schemes (Target icon)
  - Experts Near You (Briefcase icon)
  - Messages (Mail icon)
  - Saved Opportunities (Heart icon)
  - Profile (Users icon)
  - Settings (Settings icon)

**Features:**
- Hover animations
- Active state highlighting
- Smooth icon-only mode
- Mobile responsiveness (hidden on small screens)

---

### Government Schemes Page (`/schemes`)

#### Header
```
Title: Government Schemes & Subsidies
Subtitle: Discover schemes tailored to your business needs
```

#### Search & Filter Section
```
┌─────────────────────────────────────────┐
│ 🔍 Search schemes...                    │
└─────────────────────────────────────────┘

[Funding] [Subsidy] [Tax Relief] [Technology] [Women...]
```

Features:
- Search input with icon
- Category filter buttons
- Multi-select filters
- Instant results update

#### Scheme Cards (Grid Layout)
```
┌──────────────────────────────────────────┐
│  PM Mudra Loan                 [Funding] │
│  Ministry of Finance                     │
│                                          │
│  ELIGIBILITY                             │
│  Startups & MSMEs                        │
│                                          │
│  BENEFITS                                │
│  Loan up to ₹10L                         │
│                                          │
│  SUBSIDY                                 │
│  5-8%                                    │
│                                          │
│  [Apply Now →]                           │
└──────────────────────────────────────────┘
```

**Card Features:**
- Scheme name & category badge
- Ministry info
- Eligibility criteria
- Benefits summary
- Subsidy percentage
- Apply button with external link icon
- Hover animations

#### Sample Schemes (5 Total)
1. **PM Mudra Loan** - Funding, Ministry of Finance, 5-8% subsidy
2. **Stand-up India Scheme** - Women Empowerment, SIDBI, 0% subsidy
3. **PMEGP** - Subsidy, KVIC, 25-35% subsidy
4. **Production Linked Incentive** - Incentive, Department of Industry, 4-6% subsidy
5. **RoC Scheme** - Technology, Ministry of MSME, 50% subsidy

---

### Expert Marketplace Page (`/experts`)

#### Header & Filters
```
Title: Verified Experts
Subtitle: Connect with certified professionals

[Tax & Compliance] [Loan & Funding] [Business Strategy] [MSME Subsidy]
```

#### Expert Cards (3-Column Grid)
```
┌────────────────────────────────────────┐
│  👨‍💼 Rajesh Kumar          [Online 🟢]  │
│  Tax & Compliance                      │
│  ⭐⭐⭐⭐⭐ (245 reviews)                │
│                                        │
│  🏆 12 years experience                │
│  🛡️ CA-2024-001 (Verified)            │
│  📍 2 km away                          │
│                                        │
│  ₹1500/hour                            │
│  Hindi, English                        │
│                                        │
│  [💬 Message] [📅 Book]                │
└────────────────────────────────────────┘
```

**Card Features:**
- Profile emoji avatar
- Online status indicator (green dot)
- Name & expertise
- 5-star rating with review count
- Experience duration
- License number with badge
- Distance from user
- Hourly price
- Languages spoken
- Message & Book CTA buttons
- Hover scale animation

#### Sample Experts (5 Total)
1. **Rajesh Kumar** - Tax & Compliance, CA-2024-001, ₹1500/hr, 4.9★
2. **Priya Singh** - Loan & Funding, CF-2023-045, ₹1200/hr, 4.8★
3. **Amit Patel** - Business Strategy, BS-2022-089, ₹2000/hr, 4.7★
4. **Neha Sharma** - MSME Subsidy, MS-2023-112, ₹1500/hr, 4.9★
5. **Vikram Nath** - Export Promotion, EP-2023-067, ₹1800/hr, 4.6★

---

### Messaging Page (`/messages`)

#### Layout
```
┌──────────────────────────────────────────────────┐
│ Messages                        [Name] [Online]   │
├──────────────┬──────────────────────────────────┤
│ Rajesh Kumar │                                   │
│ Tax & ...    │  👨‍💼 Rajesh Kumar       [Verified] │
│              │  Online                          │
│ Priya Singh  │                                   │
│ Loan & ...   │  ┌────────────────────────────┐ │
│              │  │ I can help with GST        │ │
│ Amit Patel   │  │ compliance                 │ │
│ Business...  │  │ 2 min ago                  │ │
│              │  └────────────────────────────┘ │
│ Neha Sharma  │                                   │
│ MSME...      │  ┌─────────────────┐            │ │
│              │  │ Great! When are │            │ │
│              │  │ you available?  │            │ │
│              │  │ You - 1 min ago │            │ │
│              │  └─────────────────┘            │ │
│              │                                   │
│              │  ┌────────────────────────────┐ │
│              │  │ I am available right now   │ │
│              │  │ Just now                   │ │
│              │  └────────────────────────────┘ │
│              │                                   │
│              │  ┌────────────────────────────┐ │
│              │  │ 📎 [Typing...] 😊 [Send]  │ │
│              │  └────────────────────────────┘ │
│              │                                   │
└──────────────┴──────────────────────────────────┘
```

#### Chat List Section
- Expert avatars with emoji
- Name and expertise
- Online status indicator
- Click to select conversation
- Hover animation

#### Message Thread
- Scrollable message area
- Sent messages (right-aligned, cyan gradient)
- Received messages (left-aligned, semi-transparent)
- Timestamps for each message
- Smooth message animation

#### Message Input
- File attachment button (📎)
- Typing animation
- Emoji picker button (😊)
- Send button with animation
- Glassmorphic design

---

## 🏗️ Component Architecture

### Folder Structure (Recommended)
```
src/
├── App.jsx                 (Main app with routing)
├── App.css               (Global styles)
├── components/
│   ├── Layout/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── Footer.jsx
│   ├── Pages/
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   ├── OnboardingPage.jsx
│   │   ├── Dashboard.jsx
│   │   ├── SchemesPage.jsx
│   │   ├── ExpertsPage.jsx
│   │   └── MessagesPage.jsx
│   ├── Cards/
│   │   ├── SchemeCard.jsx
│   │   ├── ExpertCard.jsx
│   │   ├── StatCard.jsx
│   │   └── FeatureCard.jsx
│   ├── Common/
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   └── LoadingSpinner.jsx
│   └── Forms/
│       ├── LoginForm.jsx
│       ├── SignupForm.jsx
│       └── OnboardingForm.jsx
├── hooks/
│   ├── useTheme.js
│   └── useAuth.js
├── context/
│   ├── ThemeContext.jsx
│   └── AuthContext.jsx
├── data/
│   ├── schemes.json
│   ├── experts.json
│   └── mockData.js
├── utils/
│   ├── animations.js
│   └── helpers.js
├── styles/
│   ├── tailwind.css
│   └── globals.css
└── index.css
```

### Component Hierarchy
```
App
├── ThemeProvider
│   ├── Navbar
│   └── AppContent
│       ├── LandingPage
│       │   ├── HeroSection
│       │   ├── FeaturesSection
│       │   ├── HowItWorks
│       │   ├── Testimonials
│       │   └── Footer
│       ├── AuthPages
│       │   ├── LoginPage
│       │   └── SignupPage
│       ├── OnboardingPage
│       │   └── MultiStepForm
│       ├── Dashboard
│       │   ├── Sidebar
│       │   ├── StatCards
│       │   └── Charts
│       ├── SchemesPage
│       │   ├── SearchBar
│       │   ├── Filters
│       │   └── SchemeCards
│       ├── ExpertsPage
│       │   ├── Filters
│       │   └── ExpertCards
│       └── MessagesPage
│           ├── ChatList
│           └── MessageThread
```

---

## 🎨 Design System

### Color Palette

#### Primary Colors
| Color | Hex | Usage | RGB |
|-------|-----|-------|-----|
| Emerald | #10b981 | Primary CTA, Success | 16, 185, 129 |
| Cyan | #06b6d4 | Secondary, Links | 6, 182, 212 |
| Amber | #f59e0b | Warnings, Highlights | 245, 158, 11 |
| Purple | #a855f7 | Accents, Gradients | 168, 85, 247 |

#### Neutral Colors (Dark Mode)
| Color | Opacity | Usage |
|-------|---------|-------|
| Black | #000000 | Background |
| White | 0.05 | Card surface |
| White | 0.10 | Border |
| White | 0.50 | Secondary text |
| White | 1.00 | Primary text |

#### Neutral Colors (Light Mode)
| Color | Opacity | Usage |
|-------|---------|-------|
| White | #ffffff | Background |
| Black | 0.05 | Card surface |
| Black | 0.10 | Border |
| Black | 0.50 | Secondary text |
| Black | 1.00 | Primary text |

### Typography

#### Fonts
```css
Display Font: System font stack (SF Pro, Helvetica Neue, Arial)
  - Font Weight: 900 (Black headings)
  - Font Weight: 700 (Bold)
  - Font Weight: 600 (Semibold)

Body Font: System font stack
  - Font Weight: 400 (Regular)
  - Font Weight: 500 (Medium)
```

#### Text Scales
```
H1: 3.75rem (60px) - Main headings
H2: 2.25rem (36px) - Section headings
H3: 1.875rem (30px) - Subsections
Body: 1rem (16px) - Body text
Small: 0.875rem (14px) - Secondary
Tiny: 0.75rem (12px) - Badges
```

### Spacing
```
xs: 0.25rem (4px)
sm: 0.5rem (8px)
md: 1rem (16px)
lg: 1.5rem (24px)
xl: 2rem (32px)
2xl: 3rem (48px)
```

### Border Radius
```
sm: 0.375rem (6px) - Small elements
md: 0.5rem (8px) - Inputs, buttons
lg: 1rem (16px) - Cards
xl: 1.5rem (24px) - Large cards
2xl: 2rem (32px) - Hero sections
```

### Shadows
```
Subtle: 0 1px 2px rgba(0,0,0,0.05)
Small: 0 1px 3px rgba(0,0,0,0.1)
Medium: 0 4px 6px rgba(0,0,0,0.1)
Large: 0 10px 25px rgba(0,0,0,0.15)
XL: 0 20px 40px rgba(0,0,0,0.25)
Glow: shadow with gradient color
```

### Effects
```
Backdrop Blur: 16px (xl)
Opacity: 0.05, 0.10, 0.20, 0.50, 0.70
Gradient Directions: to-r, to-b, to-br
Transitions: all 0.3s ease
```

---

## 📊 Data Models

### Scheme Model
```javascript
{
  id: number,                    // Unique identifier
  name: string,                  // Scheme name
  ministry: string,              // Ministry/Department
  eligibility: string,           // Who can apply
  benefits: string,              // What you get
  category: string,              // Type: Funding, Subsidy, etc.
  state: string,                 // Applicable states
  subsidy: string                // Subsidy percentage/amount
}
```

### Expert Model
```javascript
{
  id: number,                    // Unique identifier
  name: string,                  // Full name
  expertise: string,             // Area of specialization
  experience: string,            // Years of experience
  license: string,               // License number
  rating: number,                // Star rating (1-5)
  reviews: number,               // Total reviews
  price: number,                 // Price per hour (₹)
  location: string,              // City/area
  distance: string,              // Distance from user
  image: string,                 // Avatar emoji/URL
  languages: array,              // Languages spoken
  online: boolean                // Online status
}
```

### User Model
```javascript
{
  id: number,                    // Unique identifier
  email: string,                 // Email address
  password: string,              // (Hashed in production)
  role: enum,                    // 'individual' | 'business' | 'expert'
  profile: {
    name: string,
    avatar: string,
    location: string,
    preferences: {
      theme: 'light' | 'dark',
      notifications: boolean,
      language: string
    }
  },
  business?: {                   // Only for business owners
    name: string,
    type: string,
    industry: string,
    gst: string,
    turnover: number,
    employees: number,
    yearsInBusiness: number
  }
}
```

### Message Model
```javascript
{
  id: number,                    // Unique identifier
  senderId: number,              // Who sent it
  recipientId: number,           // Who receives it
  content: string,               // Message text
  timestamp: Date,               // When sent
  attachments?: array,           // Files attached
  read: boolean                  // Read status
}
```

### Dashboard Stats Model
```javascript
{
  label: string,                 // "Eligible Schemes"
  value: string,                 // "12"
  icon: Component,               // Lucide icon
  color: string,                 // Gradient class
  trend: string                  // "+3 new"
}
```

---

## 🎯 User Flows

### New User Journey
```
Landing Page (Hero + Features + CTA)
    ↓
[Click "Get Started"]
    ↓
Signup Page (Role Selection)
    ↓
[Select "Business Owner"]
    ↓
Signup Form (Email + Password)
    ↓
[Create Account]
    ↓
Onboarding (4 Steps)
    Step 1: Basic Details
    Step 2: Business Info
    Step 3: Growth Goals
    Step 4: Review & Confirm
    ↓
[Complete Setup]
    ↓
Dashboard
    ├─ Stats Cards
    ├─ Chart
    └─ Quick Links
```

### Expert Discovery Flow
```
Dashboard
    ↓
[Click "Find Experts" or navigate to /experts]
    ↓
Experts Marketplace
    ├─ Search & filter by expertise
    ├─ View expert cards
    └─ Apply filters (rating, price, location)
    ↓
[Click Expert Card]
    ↓
Expert Profile (full details)
    ├─ Bio & credentials
    ├─ Ratings & reviews
    ├─ Availability
    └─ Pricing
    ↓
[Message Expert] or [Book Consultation]
```

### Scheme Discovery Flow
```
Dashboard
    ↓
[Click "Explore Schemes" or navigate to /schemes]
    ↓
Schemes Page
    ├─ Search by keyword
    ├─ Filter by category
    └─ View scheme cards
    ↓
[Select Scheme]
    ↓
Scheme Details
    ├─ Full description
    ├─ Eligibility criteria
    ├─ Benefits
    └─ Application steps
    ↓
[Apply Now]
    ↓
Application Portal (external)
```

### Messaging Flow
```
Expert Card
    ↓
[Click "Message"]
    ↓
Messages Page (/messages)
    ├─ Chat list (selected expert highlighted)
    └─ Message thread
    ↓
[Type message]
    ↓
[Click Send or Paperclip for attachment]
    ↓
Message sent (right-aligned, cyan)
    ↓
[Wait for response]
    ↓
Expert message arrives (left-aligned, semi-transparent)
```

---

## 🎨 Customization Guide

### Change Brand Colors

1. **Update emerald to your primary color:**
```jsx
// Replace all instances of:
from-emerald-500 to-cyan-500
// With your gradient:
from-your-color-500 to-your-secondary-500
```

2. **Update text color:**
```jsx
// Replace:
text-emerald-400
// With:
text-your-accent-400
```

3. **Update gradient overlays:**
```jsx
from-emerald-500/20 to-teal-500/20
from-emerald-400/10 to-teal-400/10
```

### Change Typography

1. **Custom font in tailwind.config.js:**
```javascript
theme: {
  fontFamily: {
    display: ['Your Display Font', 'sans-serif'],
    body: ['Your Body Font', 'sans-serif'],
  }
}
```

2. **Import custom fonts:**
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont');
```

3. **Update font sizes:**
```javascript
theme: {
  fontSize: {
    xs: ['0.75rem', '1rem'],
    sm: ['0.875rem', '1.25rem'],
    base: ['1rem', '1.5rem'],
    lg: ['1.125rem', '1.75rem'],
    xl: ['1.25rem', '1.75rem'],
    '2xl': ['1.5rem', '2rem'],
    '3xl': ['1.875rem', '2.25rem'],
    '4xl': ['2.25rem', '2.5rem'],
    '5xl': ['3rem', '3.5rem'],
    '6xl': ['3.75rem', '1'],
    '7xl': ['4.5rem', '1'],
  }
}
```

### Add New Pages

1. **Create component:**
```jsx
export const NewPage = ({ isDark }) => {
  return (
    <div className={`min-h-screen ${isDark ? 'bg-black' : 'bg-white'}`}>
      {/* Content here */}
    </div>
  );
};
```

2. **Add to routing:**
```jsx
{currentPage === '/new-page' && <NewPage key="new" isDark={isDark} />}
```

3. **Add to navigation:**
```jsx
<button onClick={() => setCurrentPage('/new-page')}>
  New Page
</button>
```

### Integrate Backend API

```javascript
// Replace mock data with API call
useEffect(() => {
  fetch('/api/schemes')
    .then(res => res.json())
    .then(data => setSchemes(data))
    .catch(err => console.error(err));
}, []);
```

### Add Authentication

```javascript
// Replace mock auth with real backend
const handleLogin = async (email, password) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  const { token, user } = await response.json();
  localStorage.setItem('token', token);
  setIsAuthenticated(true);
};
```

---

## 🚀 Performance Tips

1. **Code Splitting**
   - Use React.lazy() for pages
   - Dynamic imports for heavy components

2. **Image Optimization**
   - Use WebP format with fallbacks
   - Lazy load images below fold
   - Use placeholder blurs

3. **State Management**
   - Consider Redux for complex state
   - Use Context API for simple state

4. **Animations**
   - Use GPU-accelerated properties (transform, opacity)
   - Avoid layout-triggering animations (width, height)
   - Use will-change sparingly

5. **Bundle Size**
   - Tree-shake unused Lucide icons
   - Use dynamic imports for heavy libraries
   - Analyze bundle with webpack-bundle-analyzer

---

## 🔒 Security Considerations

1. **Never store sensitive data** in localStorage
2. **Sanitize user input** before rendering
3. **Use HTTPS** for all API calls
4. **Validate on backend** (never trust frontend)
5. **Use environment variables** for API keys
6. **Implement CSRF protection** for forms
7. **Use secure HTTP-only cookies** for tokens

---

## 📱 Mobile Optimization

All pages are responsive using Tailwind breakpoints:
- **sm (640px):** Mobile optimized
- **md (768px):** Tablet layout
- **lg (1024px):** Desktop layout

Key mobile considerations:
- Touch-friendly buttons (min 44px)
- Readable font sizes (16px+ for inputs)
- Adequate spacing between elements
- Simplified navigation
- Optimized images for mobile

---

## 🎓 Learning Resources

- **React:** https://react.dev/
- **Tailwind CSS:** https://tailwindcss.com/
- **Framer Motion:** https://www.framer.com/motion/
- **Lucide Icons:** https://lucide.dev/
- **Recharts:** https://recharts.org/

---

**That's it! You have a complete, modern, production-ready MSME platform. Happy building! 🚀**
