# Precision Heals

An immersive, Active Theory-inspired website for a Chemical Engineering startup focused on precision manufacturing and healthcare rehabilitation.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **3D Graphics**: Three.js + React Three Fiber
- **Animation**: GSAP + ScrollTrigger
- **Smooth Scroll**: Lenis
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Post-processing**: @react-three/postprocessing

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout with providers
│   ├── page.tsx                  # Main immersive experience
│   ├── globals.css               # Global styles
│   ├── manufacturing/            # Manufacturing division page
│   └── healthcare/               # Healthcare division page
│
├── components/
│   ├── canvas/                   # WebGL/Three.js components
│   │   ├── Scene.tsx             # Main 3D scene
│   │   ├── ParticleSystem.tsx    # Custom particle system with GLSL
│   │   ├── CameraController.tsx  # Scroll-reactive camera
│   │   └── Effects.tsx           # Post-processing effects
│   │
│   ├── sections/                 # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── ManufacturingSection.tsx
│   │   ├── TransitionSection.tsx
│   │   ├── HealthcareSection.tsx
│   │   └── CTASection.tsx
│   │
│   ├── ui/                       # UI components
│   │   ├── Navigation.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── Footer.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── ...
│   │
│   └── providers/                # Context providers
│       ├── SmoothScrollProvider.tsx
│       └── SceneProvider.tsx
│
├── hooks/                        # Custom React hooks
│   └── useScrollAnimation.ts
│
├── lib/                          # Utilities
│   ├── store.ts                  # Zustand store
│   ├── animations.ts             # GSAP utilities
│   └── three-utils.ts            # Three.js helpers
│
└── shaders/                      # GLSL shaders
    ├── particles.vert
    ├── particles.frag
    ├── surface.vert
    ├── surface.frag
    ├── neural.vert
    └── neural.frag
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Development

The site will be available at `http://localhost:3000`

## ✨ Features

### Immersive 3D Experience
- Custom particle system that transforms based on scroll position
- Particles transition from chaotic → organized (manufacturing) → organic (healthcare)
- Mouse-reactive particles and camera
- Custom GLSL shaders for unique visual effects

### Scroll-Driven Storytelling
- Smooth scrolling with Lenis
- Section-based animations triggered by scroll
- Parallax effects and staggered reveals
- Camera movements synchronized to scroll

### Performance Optimized
- Automatic GPU detection and quality adjustment
- Reduced particle count for mobile/low-end devices
- Lazy loading and progressive enhancement
- Optimized bundle size

### Dual-Division Structure
- Manufacturing: Steel/chrome color palette, precise/mechanical aesthetics
- Healthcare: Teal/coral palette, organic/flowing aesthetics
- Smooth visual transition between divisions

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to customize the color palette:
- `steel-*`: Manufacturing division colors
- `teal-*`: Healthcare primary colors  
- `coral-*`: Healthcare accent colors

### Particle System
Modify `src/components/canvas/ParticleSystem.tsx`:
- `count`: Number of particles
- Target formations in the `useMemo` hook
- Colors in the `healthcareColors` array

### Shaders
Custom GLSL shaders in `src/shaders/`:
- `particles.vert/frag`: Main particle effects
- `surface.vert/frag`: Manufacturing surface visualization
- `neural.vert/frag`: Healthcare neural pathway effects

### Animations
GSAP utilities in `src/lib/animations.ts`:
- Pre-built animation functions
- ScrollTrigger configurations
- Magnetic button effects

## 📱 Responsive Design

- Mobile-first approach
- Reduced WebGL complexity on mobile
- Touch-friendly interactions
- Responsive typography with custom utility classes

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
Build the project and deploy the `.next` folder:
```bash
npm run build
```

## 📄 License

MIT License - feel free to use this for your startup!

## 🤝 Contributing

This is a starter template. Customize it for your specific needs:

1. Update company information in components
2. Replace placeholder content with real copy
3. Add actual product/service details
4. Integrate with your backend/CMS
5. Add analytics and tracking

---

Built with ❤️ for precision engineering and healthcare innovation.
