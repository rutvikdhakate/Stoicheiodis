'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function TransitionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;

    if (!section || !text) return;

    // Text reveal animation
    gsap.fromTo(
      text,
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top center',
          end: 'bottom center',
          scrub: 1,
        },
      }
    );

    // Fade out as we leave
    gsap.to(text, {
      opacity: 0,
      y: -50,
      scrollTrigger: {
        trigger: section,
        start: 'center center',
        end: 'bottom top',
        scrub: 1,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section) st.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="transition"
      className="content-section min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-steel-950 via-teal-950/30 to-steel-950 pointer-events-none" />

      {/* Content */}
      <div ref={textRef} className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h2 className="text-responsive-2xl font-display font-bold mb-8">
          <span className="text-steel-400">The same precision that</span>
          <br />
          <span className="text-white">perfects surfaces</span>
          <br />
          <span className="gradient-text">restores movement</span>
        </h2>

        <p className="text-responsive-base text-steel-300 max-w-2xl mx-auto">
          Our expertise in molecular-level engineering extends beyond manufacturing.
          We apply the same precision principles to develop breakthrough
          rehabilitation technologies.
        </p>

        {/* Visual bridge element */}
        <div className="mt-12 flex justify-center">
          <div className="w-px h-32 bg-gradient-to-b from-steel-500 via-teal-500 to-transparent" />
        </div>
      </div>
    </section>
  );
}
