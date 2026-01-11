import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Default animation settings
 */
export const defaults = {
  duration: 1,
  ease: 'power3.out',
};

/**
 * Fade in animation
 */
export function fadeIn(
  element: gsap.TweenTarget,
  options: gsap.TweenVars = {}
): gsap.core.Tween {
  return gsap.fromTo(
    element,
    { opacity: 0 },
    {
      opacity: 1,
      duration: defaults.duration,
      ease: defaults.ease,
      ...options,
    }
  );
}

/**
 * Fade in from bottom
 */
export function fadeInUp(
  element: gsap.TweenTarget,
  options: gsap.TweenVars = {}
): gsap.core.Tween {
  return gsap.fromTo(
    element,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: defaults.duration,
      ease: defaults.ease,
      ...options,
    }
  );
}

/**
 * Stagger animation for multiple elements
 */
export function staggerFadeInUp(
  elements: gsap.TweenTarget,
  options: gsap.TweenVars = {}
): gsap.core.Tween {
  return gsap.fromTo(
    elements,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
      stagger: 0.1,
      ...options,
    }
  );
}

/**
 * Split text reveal animation
 */
export function revealText(
  element: HTMLElement,
  options: gsap.TweenVars = {}
): gsap.core.Timeline {
  const tl = gsap.timeline();
  
  // Split into words (simplified - use SplitType for production)
  const text = element.textContent || '';
  const words = text.split(' ');
  
  element.innerHTML = words
    .map(
      (word) =>
        `<span class="split-parent"><span class="split-child">${word}</span></span>`
    )
    .join(' ');
  
  const chars = element.querySelectorAll('.split-child');
  
  tl.fromTo(
    chars,
    { y: '100%', opacity: 0 },
    {
      y: '0%',
      opacity: 1,
      duration: 0.6,
      ease: 'power2.out',
      stagger: 0.02,
      ...options,
    }
  );
  
  return tl;
}

/**
 * Create scroll-triggered animation
 */
export function createScrollAnimation(
  trigger: string | Element,
  animation: () => gsap.core.Timeline | gsap.core.Tween,
  scrollTriggerOptions: ScrollTrigger.Vars = {}
): gsap.core.Timeline | gsap.core.Tween {
  const anim = animation();
  
  ScrollTrigger.create({
    trigger,
    start: 'top 80%',
    end: 'bottom 20%',
    animation: anim,
    toggleActions: 'play none none reverse',
    ...scrollTriggerOptions,
  });
  
  return anim;
}

/**
 * Parallax effect
 */
export function createParallax(
  element: gsap.TweenTarget,
  speed: number = 0.5,
  trigger?: string | Element
): gsap.core.Tween {
  return gsap.to(element, {
    yPercent: -100 * speed,
    ease: 'none',
    scrollTrigger: {
      trigger: trigger || element as Element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });
}

/**
 * Pin section during scroll
 */
export function pinSection(
  trigger: string | Element,
  duration: string | number = '100%',
  options: ScrollTrigger.Vars = {}
): ScrollTrigger {
  return ScrollTrigger.create({
    trigger,
    start: 'top top',
    end: `+=${duration}`,
    pin: true,
    ...options,
  });
}

/**
 * Horizontal scroll section
 */
export function createHorizontalScroll(
  container: string | Element,
  panels: string | Element
): gsap.core.Tween {
  const panelElements = gsap.utils.toArray(panels);
  
  return gsap.to(panelElements, {
    xPercent: -100 * (panelElements.length - 1),
    ease: 'none',
    scrollTrigger: {
      trigger: container,
      pin: true,
      scrub: 1,
      snap: 1 / (panelElements.length - 1),
      end: () => `+=${(container as HTMLElement).offsetWidth}`,
    },
  });
}

/**
 * Magnetic button effect
 */
export function createMagneticEffect(
  button: HTMLElement,
  strength: number = 0.3
): () => void {
  const handleMouseMove = (e: MouseEvent) => {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(button, {
      x: x * strength,
      y: y * strength,
      duration: 0.3,
      ease: 'power2.out',
    });
  };
  
  const handleMouseLeave = () => {
    gsap.to(button, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.3)',
    });
  };
  
  button.addEventListener('mousemove', handleMouseMove);
  button.addEventListener('mouseleave', handleMouseLeave);
  
  // Return cleanup function
  return () => {
    button.removeEventListener('mousemove', handleMouseMove);
    button.removeEventListener('mouseleave', handleMouseLeave);
  };
}

export { gsap, ScrollTrigger };
