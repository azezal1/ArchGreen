# ArchGreen Premium Design System

## 🎨 Vision

A world-class, climate-tech SaaS experience that blends:
- Apple-level minimalism
- Stripe-level clarity  
- Linear-level smoothness
- Notion-level structure
- Vercel-level modern aesthetics
- Climate-tech eco elegance

---

## 🌿 Design Philosophy

### Core Principles
1. **Nature + Technology Fusion** - Organic meets digital
2. **Eco-Luxury Aesthetic** - Premium sustainability
3. **Dark Mode First** - Optimized for extended use
4. **Data-Driven Intelligence** - Smart, contextual, AI-assisted
5. **Effortless Interaction** - Minimal cognitive load

### Emotional Target
When users open ArchGreen, they should think:
> "This is the future of green building certification."

---

## 🎨 Color System

### Primary Palette (Nature-Inspired)

#### Forest Green
```css
forest-50:  #F0FDF4
forest-500: #22C55E
forest-900: #14532D
```
Use for: Growth, nature, primary actions

#### Emerald (Brand Primary)
```css
emerald-50:  #ECFDF5
emerald-500: #10B981
emerald-900: #064E3B
```
Use for: Primary CTAs, success states, highlights

#### Ocean Blue
```css
ocean-50:  #F0F9FF
ocean-500: #0EA5E9
ocean-900: #0C4A6E
```
Use for: Information, water conservation, secondary actions

#### Solar Gold
```css
solar-50:  #FFFBEB
solar-500: #F59E0B
solar-900: #78350F
```
Use for: Energy, warnings, highlights

### Neutral System (Dark Mode Optimized)

```css
neutral-0:   #FFFFFF (Pure white)
neutral-50:  #FAFAFA (Light backgrounds)
neutral-900: #171717 (Dark text)
neutral-950: #0A0A0A (Darkest backgrounds)
```

### Semantic Colors

```css
success: emerald-500 (#10B981)
warning: solar-500 (#F59E0B)
error:   red-500 (#EF4444)
info:    ocean-500 (#0EA5E9)
```

---

## 📐 Typography

### Font Stack
```css
Primary: 'Inter var', Inter, system-ui
Display: 'Inter var', Inter, system-ui
Mono: 'JetBrains Mono', 'Fira Code', monospace
```

### Type Scale (Fluid & Responsive)

| Size | Rem | Line Height | Letter Spacing | Usage |
|------|-----|-------------|----------------|-------|
| xs | 0.75rem | 1rem | 0.02em | Labels, badges |
| sm | 0.875rem | 1.25rem | 0.01em | Body small, captions |
| base | 1rem | 1.5rem | 0 | Body text |
| lg | 1.125rem | 1.75rem | -0.01em | Subheadings |
| xl | 1.25rem | 1.875rem | -0.01em | Card titles |
| 2xl | 1.5rem | 2rem | -0.02em | Section headers |
| 3xl | 1.875rem | 2.25rem | -0.02em | Page titles |
| 4xl | 2.25rem | 2.5rem | -0.03em | Hero text |
| 5xl+ | 3rem+ | 1 | -0.03em | Display text |

### Font Weights
- Regular: 400 (body text)
- Medium: 500 (emphasis)
- Semibold: 600 (headings, buttons)
- Bold: 700 (major headings)

---

## 🏗️ Spacing System (8pt Grid)

```css
0.5 = 2px   (0.125rem)
1   = 4px   (0.25rem)
2   = 8px   (0.5rem)
3   = 12px  (0.75rem)
4   = 16px  (1rem)
6   = 24px  (1.5rem)
8   = 32px  (2rem)
12  = 48px  (3rem)
16  = 64px  (4rem)
```

---

## 🎭 Glassmorphism System

### Glass Variants

#### Subtle Glass
```css
.glass-subtle
bg-white/40 dark:bg-neutral-900/40
backdrop-blur-md
border border-white/10
```
Use for: Overlays, floating elements

#### Standard Glass
```css
.glass
bg-white/60 dark:bg-neutral-900/60
backdrop-blur-xl
border border-white/20
```
Use for: Cards, panels, modals

#### Strong Glass
```css
.glass-strong
bg-white/80 dark:bg-neutral-900/80
backdrop-blur-2xl
border border-white/30
```
Use for: Primary surfaces, navigation

---

## 🌊 Elevation System (4 Tiers)

### Shadow Levels

```css
elevation-1: Subtle lift (buttons, inputs)
elevation-2: Card hover states
elevation-3: Modals, dropdowns
elevation-4: Command palette, critical overlays
```

### Glow Effects

```css
glow-emerald: Success states, primary actions
glow-ocean: Information, secondary actions
glow-solar: Warnings, energy metrics
```

---

## 🎬 Motion System

### Duration Standards
- Micro: 120-150ms (hover, focus)
- Standard: 200-250ms (transitions)
- Complex: 300-400ms (page transitions)
- Slow: 600ms+ (entrance animations)

### Easing Curves

```css
smooth: cubic-bezier(0.16, 1, 0.3, 1)  /* Primary easing */
bounce-in: cubic-bezier(0.68, -0.55, 0.265, 1.55)
```

### Animation Principles
1. **60fps Performance** - Hardware accelerated
2. **Purposeful Motion** - Every animation has meaning
3. **Staggered Entrance** - Lists animate sequentially
4. **Respect Reduced Motion** - Accessibility first

### Key Animations

```css
fade-in-up: Entrance animation
scale-in: Modal/dialog appearance
shimmer: Loading states
pulse-glow: Active/live indicators
gradient-shift: Background ambience
float: Subtle continuous motion
```

---

## 🧩 Component Library

### Buttons

#### Primary Button
```jsx
<button className="btn-primary">
  Create Project
</button>
```
- Gradient background (emerald-600 to emerald-500)
- Elevation shadow
- Hover: scale(1.02) + shadow increase
- Active: scale(0.98)

#### Secondary Button
```jsx
<button className="btn-secondary">
  Cancel
</button>
```
- Glass background
- Subtle border
- Hover: scale(1.02)

#### Ghost Button
```jsx
<button className="btn-ghost">
  Learn More
</button>
```
- Transparent background
- Hover: background fill

### Cards

#### Standard Card
```jsx
<div className="card">
  Content
</div>
```

#### Interactive Card
```jsx
<div className="card-interactive">
  Clickable content
</div>
```
- Hover: lift + shadow
- Cursor: pointer

#### Premium Card
```jsx
<div className="card-premium">
  Premium content
</div>
```
- Gradient background
- Enhanced shadows
- Border glow

### Badges

```jsx
<span className="badge-success">Active</span>
<span className="badge-warning">Pending</span>
<span className="badge-error">Failed</span>
<span className="badge-info">Info</span>
```

### Inputs

```jsx
<input className="input" placeholder="Enter text..." />
```
- Glass background
- Focus: ring + border highlight
- Smooth transitions

### Progress Bars

```jsx
<div className="progress-bar">
  <div className="progress-fill" style={{width: '75%'}} />
</div>
```
- Gradient fill (emerald to ocean)
- Smooth width transitions

---

## 🎨 Gradient System

### Preset Gradients

```css
gradient-emerald-ocean: emerald-500 → ocean-500
gradient-forest-emerald: forest-500 → emerald-500
gradient-eco-premium: emerald-500 → emerald-600 → ocean-500
```

### Mesh Gradients

```css
gradient-mesh-light: Multi-point radial gradients (light mode)
gradient-mesh-dark: Multi-point radial gradients (dark mode)
```

Use for: Page backgrounds, hero sections

---

## 🌐 Layout Architecture

### Grid System
- Max width: 1280px (7xl)
- Responsive breakpoints: sm, md, lg, xl, 2xl
- Gap system: 4, 6, 8 (16px, 24px, 32px)

### Sidebar
- Collapsible (280px → 80px)
- Glass background
- Smooth transitions
- Active state indicators

### Header
- Sticky positioning
- Glass background
- Search integration
- Notification center
- User profile

### Main Content
- Full-width layouts
- Modular card systems
- Generous whitespace
- Contextual toolbars

---

## ♿ Accessibility

### WCAG AAA Compliance
- Contrast ratios: 7:1 minimum
- Focus indicators: 3px solid outline
- Keyboard navigation: Full support
- Screen reader: Semantic HTML + ARIA

### Focus States
```css
focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-emerald-500
focus-visible:ring-offset-2
```

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 🎯 Usage Guidelines

### Do's ✅
- Use glassmorphism for layered UI
- Maintain 8pt spacing grid
- Apply smooth easing curves
- Stagger list animations
- Use semantic colors
- Respect dark mode
- Optimize for 60fps

### Don'ts ❌
- Don't overuse animations
- Don't ignore accessibility
- Don't break the spacing grid
- Don't use harsh transitions
- Don't compromise performance
- Don't forget loading states
- Don't skip empty states

---

## 🚀 Performance

### Optimization Checklist
- [ ] Hardware-accelerated animations (transform, opacity)
- [ ] Lazy load images
- [ ] Code splitting
- [ ] Debounced inputs
- [ ] Virtualized long lists
- [ ] Optimized re-renders
- [ ] Compressed assets

---

## 📱 Responsive Strategy

### Mobile (< 768px)
- Bottom navigation
- Simplified dashboard
- Swipe gestures
- Collapsible sections
- Touch-optimized (44px minimum)

### Tablet (768px - 1024px)
- Adaptive layouts
- Optimized spacing
- Hybrid navigation

### Desktop (> 1024px)
- Full sidebar
- Multi-column layouts
- Hover interactions
- Keyboard shortcuts

---

## 🎨 Brand Voice

### Tone
- Optimistic
- Intelligent
- Responsible
- Professional yet approachable

### Microcopy Examples
- "Let's build something sustainable"
- "Your climate impact dashboard"
- "AI-powered sustainability insights"
- "Mission control for green architecture"

---

## 🔧 Implementation

### Tech Stack
- React 18+
- Tailwind CSS (custom config)
- Framer Motion
- Lucide React (icons)
- Radix UI / Headless UI

### File Structure
```
src/
├── components/
│   ├── premium/
│   │   ├── CommandPalette.jsx
│   │   ├── PremiumSidebar.jsx
│   │   ├── PremiumHeader.jsx
│   │   └── PremiumDashboard.jsx
│   └── ...
├── styles/
│   └── index.css (design system utilities)
└── ...
```

---

## 📚 Resources

### Inspiration
- Linear (motion & polish)
- Stripe (clarity & structure)
- Vercel (modern SaaS)
- Apple (minimalism)
- Notion (organization)

### Tools
- Figma (design)
- Tailwind CSS (styling)
- Framer Motion (animation)
- React (framework)

---

**Version:** 1.0.0  
**Last Updated:** 2026  
**Maintained by:** ArchGreen Design Team
