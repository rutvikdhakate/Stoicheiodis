'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const cta = ctaRef.current;
    const tagline = taglineRef.current;

    if (!section || !title || !subtitle || !cta || !tagline) return;

    // Initial state
    gsap.set([tagline, title, subtitle, cta], { opacity: 0, y: 60 });

    // Animate in on load
    const tl = gsap.timeline({ delay: 1.5 });

    tl.to(tagline, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    })
      .to(title, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
      }, '-=0.5')
      .to(
        subtitle,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
        },
        '-=0.6'
      )
      .to(
        cta,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
        },
        '-=0.4'
      );

    // Parallax on scroll
    gsap.to([tagline, title, subtitle], {
      yPercent: -50,
      opacity: 0,
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '80% top',
        scrub: 1.5,
      },
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="content-section min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-steel-950/80 pointer-events-none z-10" />
      
      <div className="max-w-6xl mx-auto text-center px-4 relative z-20">
        {/* Company tagline */}
        <div ref={taglineRef} className="mb-6">
          <span className="inline-block px-4 py-2 rounded-full glass text-teal-400 text-sm font-medium tracking-wide">
            Pioneering Chemical Engineering Solutions
          </span>
        </div>

        {/* Main title */}
        <h1
          ref={titleRef}
          className="text-responsive-3xl font-display font-bold mb-8 leading-tight tracking-tight"
        >
          <span className="block text-white">Stoicheiodis</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-300">
            Scientia
          </span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-responsive-lg text-steel-300 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Advanced <span className="text-teal-400 font-medium">Abrasive Flow Machining</span> solutions 
          delivering precision surface finishing for aerospace, defense, automotive, and medical industries.
          <br className="hidden md:block" />
          Transforming healthcare through innovative rehabilitation technology.
        </p>

        {/* CTA buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#manufacturing"
            className="group relative px-8 py-4 bg-gradient-to-r from-steel-700 to-steel-600 hover:from-steel-600 hover:to-steel-500 rounded-full font-medium transition-all duration-500 overflow-hidden border border-steel-500/30"
          >
            <span className="relative z-10 flex items-center gap-2">
              <span>Manufacturing Solutions</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>
          <a
            href="#healthcare"
            className="group relative px-8 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 rounded-full font-medium transition-all duration-500 overflow-hidden shadow-lg shadow-teal-500/20"
          >
            <span className="relative z-10 flex items-center gap-2">
              <span>Healthcare Solutions</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-steel-500 z-20">
        <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
        <div className="w-5 h-8 border border-steel-600 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-teal-500 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
