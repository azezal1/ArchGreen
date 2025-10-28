# Framer Motion - Quick Examples for ArchGreen

## 🚀 Ready-to-Use Examples

### Example 1: Enhance ProjectList with Stagger Animation

```jsx
// src/components/ProjectList.jsx
import { AnimatedContainer, AnimatedItem } from './animations';

// Replace your grid div with:
<AnimatedContainer 
  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
  staggerDelay={0.05}
>
  {filteredProjects.map((project, index) => (
    <AnimatedItem key={project._id}>
      <ProjectCard project={project} />
    </AnimatedItem>
  ))}
</AnimatedContainer>
```

### Example 2: Add Hover Effects to Cards

```jsx
// src/components/ProjectList.jsx
import { AnimatedCard } from './animations';
import { Link } from 'react-router-dom';

function ProjectCard({ project }) {
  return (
    <AnimatedCard className="glass-strong rounded-3xl overflow-hidden">
      <Link to={`/projects/${project._id}`}>
        {/* Your card content */}
      </Link>
    </AnimatedCard>
  );
}
```

### Example 3: Replace Loading Spinner

```jsx
// src/components/Dashboard.jsx
import { SkeletonList } from './animations';

function Dashboard() {
  if (loading) {
    return (
      <div className="p-6">
        <SkeletonList count={6} />
      </div>
    );
  }
  
  return (
    // Your dashboard content
  );
}
```

### Example 4: Add Page Transitions

```jsx
// src/components/Dashboard.jsx
import { PageTransition } from './animations';

function Dashboard() {
  return (
    <PageTransition type="slide">
      <div className="min-h-screen bg-gradient-to-br...">
        {/* Your dashboard content */}
      </div>
    </PageTransition>
  );
}
```

### Example 5: Scroll Reveal for Sections

```jsx
// src/components/Dashboard.jsx
import { ScrollReveal } from './animations';

function Dashboard() {
  return (
    <div>
      <ScrollReveal delay={0}>
        <HeroSection />
      </ScrollReveal>
      
      <ScrollReveal delay={0.2}>
        <StatsSection />
      </ScrollReveal>
      
      <ScrollReveal delay={0.4}>
        <ProjectsSection />
      </ScrollReveal>
    </div>
  );
}
```

### Example 6: Animated Buttons

```jsx
// src/components/CreateProject.jsx
import { AnimatedButton } from './animations';

function CreateProject() {
  return (
    <div>
      <AnimatedButton 
        variant="primary"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? 'Creating...' : 'Create Project'}
      </AnimatedButton>
      
      <AnimatedButton 
        variant="secondary"
        onClick={() => navigate('/projects')}
      >
        Cancel
      </AnimatedButton>
    </div>
  );
}
```

### Example 7: Loading Progress Bar

```jsx
// src/components/CreateProject.jsx
import { ProgressBar } from './animations';

function CreateProject() {
  const progress = (currentStep / totalSteps) * 100;
  
  return (
    <div>
      <ProgressBar 
        progress={progress} 
        showPercentage 
        className="mb-8"
      />
      {/* Your wizard steps */}
    </div>
  );
}
```

### Example 8: Custom Stagger with Hook

```jsx
import { motion } from 'framer-motion';
import { useStaggerAnimation } from './hooks/useAnimations';

function CustomList() {
  const { container, item } = useStaggerAnimation(0.1, 0.2);
  
  return (
    <motion.div 
      variants={container} 
      initial="hidden" 
      animate="visible"
      className="space-y-4"
    >
      {items.map(item => (
        <motion.div 
          key={item.id} 
          variants={item}
          className="p-4 bg-white rounded-xl"
        >
          {item.content}
        </motion.div>
      ))}
    </motion.div>
  );
}
```

---

## 🎯 Quick Integration Checklist

### Dashboard.jsx
- [ ] Add `<PageTransition>` wrapper
- [ ] Replace loading with `<SkeletonList>`
- [ ] Add `<ScrollReveal>` to sections
- [ ] Use `<AnimatedContainer>` for stats cards

### ProjectList.jsx
- [ ] Wrap grid with `<AnimatedContainer>`
- [ ] Wrap cards with `<AnimatedItem>`
- [ ] Replace loading with `<SkeletonList>`
- [ ] Add hover effects with `<AnimatedCard>`

### CreateProject.jsx
- [ ] Add `<PageTransition>` wrapper
- [ ] Use `<ProgressBar>` for wizard progress
- [ ] Replace buttons with `<AnimatedButton>`
- [ ] Add step transitions

### ProjectDetails.jsx
- [ ] Add `<PageTransition>` wrapper
- [ ] Replace loading with `<SkeletonCard>`
- [ ] Add tab transitions
- [ ] Use `<AnimatedButton>` for actions

---

## 💡 Pro Tips

### 1. Start Small
Begin with one component, test it, then expand.

### 2. Use Consistent Delays
- Cards: 50-100ms
- Sections: 200-400ms
- Modals: Instant (0ms)

### 3. Test Performance
Open DevTools > Performance tab and record while animating.

### 4. Respect User Preferences
All animations automatically respect `prefers-reduced-motion`.

### 5. Combine with Existing CSS
Framer Motion works alongside your Tailwind animations.

---

## 🔧 Migration Guide

### Before (CSS Animation)
```jsx
<div className="animate-fade-in-up">
  Content
</div>
```

### After (Framer Motion)
```jsx
import { motion } from 'framer-motion';
import { fadeInUp } from './utils/animations';

<motion.div variants={fadeInUp} initial="hidden" animate="visible">
  Content
</motion.div>
```

### Or Use Component
```jsx
import { ScrollReveal } from './animations';

<ScrollReveal>
  Content
</ScrollReveal>
```

---

## 📊 Performance Comparison

### CSS Animations
- ✅ Very fast
- ❌ Limited control
- ❌ No gesture support
- ❌ Hard to coordinate

### Framer Motion
- ✅ Fast (60fps)
- ✅ Full control
- ✅ Gesture support
- ✅ Easy coordination
- ✅ Reduced motion support

---

## 🎨 Animation Combinations

### Hover + Tap
```jsx
<motion.div
  whileHover={{ scale: 1.05, y: -4 }}
  whileTap={{ scale: 0.95 }}
>
  Interactive Card
</motion.div>
```

### Scroll + Stagger
```jsx
<ScrollReveal>
  <AnimatedContainer>
    {items.map(item => (
      <AnimatedItem key={item.id}>
        {item.content}
      </AnimatedItem>
    ))}
  </AnimatedContainer>
</ScrollReveal>
```

### Loading + Progress
```jsx
{loading ? (
  <div>
    <LoadingSpinner />
    <ProgressBar progress={uploadProgress} />
  </div>
) : (
  <Content />
)}
```

---

**Ready to use!** Start with one component and expand from there.
