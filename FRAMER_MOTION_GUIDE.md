## Framer Motion Animation System - Usage Guide

### 🎨 Overview

Advanced animation system for ArchGreen using Framer Motion with:
- Staggered list animations
- Page transitions
- Loading skeletons with shimmer
- Gesture animations (hover, tap, scroll)
- Performance optimized for 60fps
- Respects user's reduced motion preferences

---

## 📦 Installation

Already installed! Framer Motion is now part of your project.

---

## 🚀 Quick Start

### 1. Staggered List Animations

```jsx
import { AnimatedContainer, AnimatedItem } from './components/animations';

function ProjectList() {
  return (
    <AnimatedContainer className="grid grid-cols-3 gap-6">
      {projects.map(project => (
        <AnimatedItem key={project.id}>
          <ProjectCard project={project} />
        </AnimatedItem>
      ))}
    </AnimatedContainer>
  );
}
```

### 2. Animated Cards with Hover

```jsx
import { AnimatedCard } from './components/animations';

function ProjectCard({ project }) {
  return (
    <AnimatedCard className="p-6 bg-white rounded-2xl">
      <h3>{project.name}</h3>
      <p>{project.description}</p>
    </AnimatedCard>
  );
}
```

### 3. Page Transitions

```jsx
import { PageTransition } from './components/animations';
import { useLocation } from 'react-router-dom';

function Dashboard() {
  return (
    <PageTransition type="slide">
      <div className="p-6">
        <h1>Dashboard</h1>
        {/* Your content */}
      </div>
    </PageTransition>
  );
}
```

### 4. Loading Skeletons

```jsx
import { SkeletonLoader, SkeletonCard, SkeletonList } from './components/animations';

function ProjectList() {
  if (loading) {
    return <SkeletonList count={6} />;
  }
  
  return <div>{/* Your content */}</div>;
}
```

### 5. Scroll Reveal

```jsx
import { ScrollReveal } from './components/animations';

function Features() {
  return (
    <div>
      <ScrollReveal delay={0}>
        <Feature1 />
      </ScrollReveal>
      <ScrollReveal delay={0.2}>
        <Feature2 />
      </ScrollReveal>
      <ScrollReveal delay={0.4}>
        <Feature3 />
      </ScrollReveal>
    </div>
  );
}
```

### 6. Animated Buttons

```jsx
import { AnimatedButton } from './components/animations';

function CreateProject() {
  return (
    <AnimatedButton 
      variant="primary"
      onClick={handleCreate}
    >
      Create Project
    </AnimatedButton>
  );
}
```

### 7. Loading Spinners

```jsx
import { LoadingSpinner, DotsLoader, ProgressBar } from './components/animations';

function LoadingState() {
  return (
    <div>
      <LoadingSpinner size={40} color="primary" />
      <DotsLoader />
      <ProgressBar progress={75} showPercentage />
    </div>
  );
}
```

---

## 🎯 Advanced Usage

### Custom Animations with Hooks

```jsx
import { useStaggerAnimation } from './hooks/useAnimations';
import { motion } from 'framer-motion';

function CustomList() {
  const { container, item } = useStaggerAnimation(0.1, 0.2);
  
  return (
    <motion.div variants={container} initial="hidden" animate="visible">
      {items.map(item => (
        <motion.div key={item.id} variants={item}>
          {item.content}
        </motion.div>
      ))}
    </motion.div>
  );
}
```

### Gesture Animations

```jsx
import { motion } from 'framer-motion';

function InteractiveCard() {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -8 }}
      whileTap={{ scale: 0.95 }}
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
    >
      Drag me!
    </motion.div>
  );
}
```

### Modal Animations

```jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useModalAnimation } from './hooks/useAnimations';

function Modal({ isOpen, onClose, children }) {
  const { backdrop, content } = useModalAnimation();
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/50"
            variants={backdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-0 flex items-center justify-center"
            variants={content}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="bg-white rounded-2xl p-8">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
```

---

## 🎨 Animation Variants

### Available Variants

```javascript
import {
  fadeIn,
  fadeInUp,
  fadeInDown,
  scaleIn,
  scaleInSpring,
  slideInLeft,
  slideInRight,
  staggerContainer,
  staggerItem,
  cardHover,
  hoverScale,
  hoverLift,
  tapScale
} from './utils/animations';
```

### Using Variants

```jsx
import { motion } from 'framer-motion';
import { fadeInUp } from './utils/animations';

function Component() {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
    >
      Content
    </motion.div>
  );
}
```

---

## ⚡ Performance Optimization

### 1. Use `will-change` CSS Property

```jsx
<motion.div style={{ willChange: 'transform' }}>
  {/* Animated content */}
</motion.div>
```

### 2. Reduce Motion for Accessibility

All animations automatically respect `prefers-reduced-motion`. Users who prefer reduced motion will see instant transitions.

### 3. Use Layout Animations Sparingly

```jsx
// Good - animates transform (GPU accelerated)
<motion.div animate={{ x: 100 }} />

// Avoid - animates layout (CPU intensive)
<motion.div animate={{ width: 100 }} />
```

### 4. Optimize Stagger Delays

```jsx
// Good - reasonable delay
<AnimatedContainer staggerDelay={0.05} />

// Avoid - too long, feels slow
<AnimatedContainer staggerDelay={0.5} />
```

---

## 🎯 Best Practices

### 1. Keep Animations Short
- Hover/Tap: 100-200ms
- Transitions: 300-500ms
- Page transitions: 400-600ms

### 2. Use Appropriate Easing
- `easeOut` for entrances
- `easeIn` for exits
- `easeInOut` for continuous animations

### 3. Stagger Wisely
- Lists: 50-100ms between items
- Cards: 100ms between items
- Large grids: 50ms between items

### 4. Respect User Preferences
All hooks automatically check for `prefers-reduced-motion`

---

## 📱 Responsive Animations

```jsx
import { motion } from 'framer-motion';

function ResponsiveCard() {
  return (
    <motion.div
      whileHover={{ 
        scale: window.innerWidth > 768 ? 1.05 : 1.02 
      }}
    >
      Content
    </motion.div>
  );
}
```

---

## 🐛 Troubleshooting

### Animations Not Working?

1. **Check Framer Motion is installed:**
   ```bash
   npm list framer-motion
   ```

2. **Verify imports:**
   ```jsx
   import { motion } from 'framer-motion';
   ```

3. **Check for CSS conflicts:**
   - Remove `transition` CSS properties
   - Framer Motion handles transitions

### Performance Issues?

1. **Reduce stagger delays**
2. **Use `layoutId` for shared element transitions**
3. **Avoid animating `width`, `height`, `top`, `left`**
4. **Use `transform` and `opacity` instead**

---

## 📚 Examples in ArchGreen

### Dashboard with Stagger
See: `src/components/Dashboard.jsx`

### Project Cards with Hover
See: `src/components/ProjectList.jsx`

### Multi-step Wizard
See: `src/components/CreateProject.jsx`

### Loading States
See: `src/components/ProjectDetails.jsx`

---

## 🎓 Learn More

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Animation Best Practices](https://web.dev/animations/)
- [Reduced Motion](https://web.dev/prefers-reduced-motion/)

---

**Status:** ✅ Ready to use
**Performance:** 60fps optimized
**Accessibility:** Reduced motion support
