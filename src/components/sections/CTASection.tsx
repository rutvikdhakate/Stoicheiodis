'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;

    if (!section || !content) return;

    gsap.fromTo(
      content,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section) st.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cta"
      className="content-section min-h-[80vh] flex items-center justify-center py-24 relative"
    >
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-steel-500/5 rounded-full blur-3xl" />
      </div>

      <div ref={contentRef} className="max-w-5xl mx-auto px-4 text-center relative z-10">
        <span className="inline-block px-4 py-1.5 rounded-full glass text-teal-300 text-xs uppercase tracking-widest mb-6">
          Get Started
        </span>

        <h2 className="text-responsive-2xl font-display font-bold mb-8">
          <span className="text-white">Ready to </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">Partner</span>
          <span className="text-white">?</span>
        </h2>

        <p className="text-responsive-base text-steel-300 max-w-2xl mx-auto mb-12 leading-relaxed">
          Whether you need precision AFFM surface finishing or innovative healthcare 
          rehabilitation solutions, Stoicheiodis Scientia is ready to engineer your success.
        </p>

        {/* Dual CTA */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Manufacturing CTA */}
          <div className="glass rounded-2xl p-8 group hover:bg-steel-800/50 transition-all duration-500 text-left relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-steel-400 to-steel-600" />
            <div className="w-12 h-12 rounded-xl bg-steel-700/50 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-steel-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
            <h3 className="text-xl font-display font-semibold text-steel-100 mb-3">
              Manufacturing Solutions
            </h3>
            <p className="text-steel-400 text-sm mb-6 leading-relaxed">
              Request a quote for AFFM processing, deburring, nanofinishing, or custom surface finishing projects.
            </p>
            <a
              href="mailto:manufacturing@stoicheiodis.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-steel-600 to-steel-700 hover:from-steel-500 hover:to-steel-600 rounded-full font-medium transition-all duration-300 text-sm"
            >
              <span>Request Quote</span>
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>

          {/* Healthcare CTA */}
          <div className="glass rounded-2xl p-8 group hover:bg-teal-900/30 transition-all duration-500 text-left relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-teal-400 to-cyan-600" />
            <div className="w-12 h-12 rounded-xl bg-teal-700/30 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-teal-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-display font-semibold text-teal-100 mb-3">
              Healthcare Solutions
            </h3>
            <p className="text-steel-400 text-sm mb-6 leading-relaxed">
              Learn about our rehabilitation technology for neurological and musculoskeletal conditions.
            </p>
            <a
              href="mailto:healthcare@stoicheiodis.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 rounded-full font-medium transition-all duration-300 text-sm shadow-lg shadow-teal-500/20"
            >
              <span>Learn More</span>
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Contact info */}
        <div className="mt-16 text-steel-500 text-sm">
          <p className="mb-2">General inquiries</p>
          <a
            href="mailto:info@stoicheiodis.com"
            className="text-teal-400 hover:text-teal-300 transition-colors font-medium"
          >
            info@stoicheiodis.com
          </a>
        </div>
      </div>
    </section>
  );
}
