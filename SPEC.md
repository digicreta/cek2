# SPEC.md - PUBLIC SPEAKING & DIGITAL CREATIVE FOR STUDENT

## 1. Concept & Vision

A vibrant, energetic landing page targeting Indonesian students and parents. The design embodies youthful creativity meets professional learning — bright gradient accents with clean structure that appeals to both students and parents making enrollment decisions. The feel is "premium bootcamp for the digital generation" — modern, trustworthy, and exciting.

## 2. Design Language

### Aesthetic Direction
Gradient-forward design with floating geometric shapes, inspired by modern EdTech platforms like Skillshare and Domestika — professional yet approachable for youth.

### Color Palette
- Primary: `#6366F1` (Indigo)
- Secondary: `#EC4899` (Pink)
- Accent: `#F59E0B` (Amber/Gold for CTAs)
- Gradient: `linear-gradient(135deg, #6366F1 0%, #EC4899 100%)`
- Background: `#F8FAFC` (Light slate)
- Card Background: `#FFFFFF`
- Text Primary: `#1E293B`
- Text Secondary: `#64748B`
- Success: `#10B981`

### Typography
- Headings: `Poppins` (600, 700) — modern, friendly
- Body: `Inter` (400, 500) — highly readable
- Accent/Price: `Poppins` (700)

### Spatial System
- Base unit: 8px
- Section padding: 80px vertical (desktop), 48px (mobile)
- Card padding: 24px
- Border radius: 16px (cards), 12px (buttons), 9999px (pills)

### Motion Philosophy
- Scroll-triggered fade-in-up animations (staggered 100ms)
- Hover: scale(1.02) with subtle shadow lift
- Button hover: gradient shift + lift
- Floating shapes: slow infinite drift animation

### Visual Assets
- Lucide React icons for features
- Gradient blob backgrounds
- Decorative floating shapes (circles, squares with blur)

## 3. Layout & Structure

### Page Flow
1. **Hero** — Bold headline, subtext, dual CTA (Daftar & WhatsApp), floating decorative elements
2. **Problem/Solution** — Why this program matters (3 cards)
3. **Objectives** — 4 key goals with icons
4. **Program Details** — Time, date, location with visual card
5. **What You'll Learn/Output** — 3 output cards (Video, Twibbon, Portfolio)
6. **What to Prepare** — Checklist items
7. **Facilities** — What's included
8. **Pricing** — Prominent pricing card
9. **Target Participants** — Who can join (SD, SMP, SMA/SMK)
10. **Contact/Registration** — WhatsApp CTA + contact info

### Responsive Strategy
- Single column on mobile (<768px)
- Two columns for cards on tablet (768px+)
- Full layout with side margins on desktop (1024px+)
- Max content width: 1200px

## 4. Features & Interactions

### Core Features
- Smooth scroll navigation
- Sticky header with blur background on scroll
- WhatsApp direct link with pre-filled message
- Animated statistics counter (participants, outputs)
- FAQ accordion

### Interaction Details
- **CTA Buttons**: Gradient background, white text, scale + shadow on hover
- **Cards**: White bg, subtle shadow, lift on hover
- **FAQ Items**: Click to expand/collapse with smooth height transition
- **Registration**: WhatsApp link opens chat with pre-filled "Halo, saya ingin mendaftar program Public Speaking & Digital Creative"

### Edge Cases
- Mobile: Hamburger menu collapses to simple nav
- All external links open in new tab

## 5. Component Inventory

### Hero Section
- Gradient background with floating shapes
- Large heading with gradient text accent
- Subheading
- Two CTA buttons (primary gradient, secondary outline)

### Info Cards (Objectives, Outputs, etc.)
- Icon (gradient circle background)
- Title
- Description
- Hover: translateY(-4px) + shadow increase

### Timeline/Detail Card
- Date/time/location with icons
- Map placeholder or location description

### Pricing Card
- Prominent price display
- Feature checklist
- CTA button

### Contact Section
- WhatsApp button (green)
- Phone number display
- Social proof text

## 6. Technical Approach

- **Framework**: Next.js with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: CSS animations + Intersection Observer for scroll triggers
- **No backend required** — static landing page with WhatsApp integration

### Key Implementation Notes
- Use `next/font` for Google Fonts
- Use Tailwind arbitrary values for precise gradient stops
- WhatsApp link: `https://wa.me/6289603251981?text=...`
- Responsive breakpoints: sm(640px), md(768px), lg(1024px), xl(1280px)