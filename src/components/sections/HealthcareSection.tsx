'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStaggerReveal } from '@/hooks/useScrollAnimation';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const conditions = {
  neurological: [
    {
      name: 'Stroke Recovery',
      description: 'Advanced rehabilitation technology for restoring motor function and neural pathway regeneration after cerebrovascular events.',
      stat: '85%',
      statLabel: 'Motor improvement',
    },
    {
      name: "Parkinson's Disease",
      description: 'Precision-engineered solutions for managing tremors, rigidity, and improving motor control through targeted therapeutic intervention.',
      stat: '60%',
      statLabel: 'Tremor reduction',
    },
    {
      name: 'Carpal Tunnel Syndrome',
      description: 'Non-invasive treatment protocols for nerve decompression and complete restoration of hand and wrist functionality.',
      stat: '3 mo',
      statLabel: 'Avg recovery',
    },
    {
      name: 'Dementia Care',
      description: 'Cognitive support systems and motor skill maintenance programs designed for progressive neurological conditions.',
      stat: '40%',
      statLabel: 'Function retention',
    },
  ],
  musculoskeletal: [
    {
      name: 'Arthritis Management',
      description: 'Innovative approaches to reduce inflammation, preserve cartilage, and restore natural joint mobility and comfort.',
      stat: '70%',
      statLabel: 'Pain reduction',
    },
    {
      name: 'Fracture Rehabilitation',
      description: 'Accelerated bone healing protocols combined with precision therapy to restore full range of motion faster.',
      stat: '2x',
      statLabel: 'Faster healing',
    },
    {
      name: 'Sarcopenia Treatment',
      description: 'Targeted interventions combating age-related muscle loss, restoring strength and preventing falls in elderly patients.',
      stat: '45%',
      statLabel: 'Muscle gain',
    },
    {
      name: 'Post-Surgical Recovery',
      description: 'Comprehensive rehabilitation programs optimized for joint replacements, spinal procedures, and orthopedic surgeries.',
      stat: '30%',
      statLabel: 'Faster recovery',
    },
  ],
};

export function HealthcareSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<'neurological' | 'musculoskeletal'>('neurological');
  const cardsRef = useStaggerReveal();

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;

    if (!section || !title) return;

    // Title animation
    gsap.fromTo(
      title,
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

  const isNeuro = activeTab === 'neurological';

  return (
    <section
      ref={sectionRef}
      id="healthcare"
      className="content-section min-h-screen py-24 md:py-32 relative"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-teal-950/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section header */}
        <div ref={titleRef} className="text-center mb-16 md:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-teal-300 text-xs uppercase tracking-widest mb-6">
            Healthcare Division
          </span>
          <h2 className="text-responsive-2xl font-display font-bold mb-6">
            <span className="text-white">Precision </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">
              That Heals
            </span>
          </h2>
          <p className="text-responsive-base text-steel-300 max-w-3xl mx-auto leading-relaxed">
            Pioneering rehabilitation technology for patients with 
            <span className="text-teal-400"> neurological</span> and 
            <span className="text-coral-400"> musculoskeletal</span> conditions.
            Restoring mobility, independence, and quality of life through precision engineering.
          </p>
        </div>

        {/* Tab navigation */}
        <div className="flex justify-center mb-12">
          <div className="glass rounded-full p-1.5 flex gap-1">
            <button
              onClick={() => setActiveTab('neurological')}
              className={`relative px-8 py-3 rounded-full text-sm font-medium transition-all duration-500 overflow-hidden ${
                isNeuro
                  ? 'text-white'
                  : 'text-steel-400 hover:text-white'
              }`}
            >
              {isNeuro && (
                <div className="absolute inset-0 bg-gradient-to-r from-teal-600 to-cyan-600 transition-all duration-500" />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2a9 9 0 019 9c0 3.5-2 6.5-5 8a9 9 0 01-8 0c-3-1.5-5-4.5-5-8a9 9 0 019-9z" />
                  <path d="M12 6v4l2 2" />
                </svg>
                Neurological
              </span>
            </button>
            <button
              onClick={() => setActiveTab('musculoskeletal')}
              className={`relative px-8 py-3 rounded-full text-sm font-medium transition-all duration-500 overflow-hidden ${
                !isNeuro
                  ? 'text-white'
                  : 'text-steel-400 hover:text-white'
              }`}
            >
              {!isNeuro && (
                <div className="absolute inset-0 bg-gradient-to-r from-coral-500 to-orange-500 transition-all duration-500" />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 4v16M17 4v16M3 8h4M17 8h4M3 12h18M3 16h4M17 16h4" />
                </svg>
                Musculoskeletal
              </span>
            </button>
          </div>
        </div>

        {/* Conditions grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          key={activeTab}
        >
          {conditions[activeTab].map((condition) => (
            <div
              key={condition.name}
              className={`group relative glass rounded-2xl p-8 transition-all duration-500 cursor-pointer hover:bg-white/[0.08] overflow-hidden ${
                isNeuro
                  ? 'hover:shadow-teal-500/10 hover:shadow-2xl'
                  : 'hover:shadow-coral-500/10 hover:shadow-2xl'
              }`}
            >
              {/* Accent gradient */}
              <div className={`absolute top-0 left-0 w-1 h-full transition-all duration-500 ${
                isNeuro 
                  ? 'bg-gradient-to-b from-teal-400 to-cyan-600' 
                  : 'bg-gradient-to-b from-coral-400 to-orange-600'
              }`} />

              <div className="flex justify-between items-start gap-6">
                <div className="flex-1">
                  {/* Name */}
                  <h3 className={`text-xl font-display font-semibold mb-3 transition-colors ${
                    isNeuro
                      ? 'text-teal-300 group-hover:text-teal-200'
                      : 'text-coral-300 group-hover:text-coral-200'
                  }`}>
                    {condition.name}
                  </h3>

                  {/* Description */}
                  <p className="text-steel-400 text-sm leading-relaxed group-hover:text-steel-300 transition-colors">
                    {condition.description}
                  </p>
                </div>

                {/* Stat badge */}
                <div className={`flex-shrink-0 w-20 h-20 rounded-xl flex flex-col items-center justify-center transition-all duration-300 ${
                  isNeuro 
                    ? 'bg-teal-500/10 group-hover:bg-teal-500/20' 
                    : 'bg-coral-500/10 group-hover:bg-coral-500/20'
                }`}>
                  <span className={`text-2xl font-display font-bold ${
                    isNeuro ? 'text-teal-300' : 'text-coral-300'
                  }`}>
                    {condition.stat}
                  </span>
                  <span className="text-xs text-steel-500 text-center leading-tight">
                    {condition.statLabel}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Technology approach */}
        <div className="mt-16 md:mt-20">
          <div className="glass rounded-2xl p-8 md:p-12 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-gradient-to-br from-teal-500/10 to-transparent rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h3 className="text-xl font-display font-semibold text-white mb-6 text-center">
                Our Approach to Healing
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-teal-500/20 to-cyan-500/20 flex items-center justify-center">
                    <svg className="w-7 h-7 text-teal-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h4 className="text-white font-medium mb-2">Data-Driven Diagnosis</h4>
                  <p className="text-steel-400 text-sm">Advanced sensors and AI-powered analysis for precise condition assessment</p>
                </div>
                <div className="text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-teal-500/20 to-cyan-500/20 flex items-center justify-center">
                    <svg className="w-7 h-7 text-teal-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </div>
                  <h4 className="text-white font-medium mb-2">Personalized Therapy</h4>
                  <p className="text-steel-400 text-sm">Treatment protocols tailored to individual patient needs and recovery goals</p>
                </div>
                <div className="text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-teal-500/20 to-cyan-500/20 flex items-center justify-center">
                    <svg className="w-7 h-7 text-teal-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h4 className="text-white font-medium mb-2">Accelerated Recovery</h4>
                  <p className="text-steel-400 text-sm">Cutting-edge technology to speed healing and maximize functional outcomes</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission statement */}
        <div className="mt-12 text-center">
          <blockquote className="text-responsive-lg text-steel-300 italic max-w-2xl mx-auto">
            "Every patient deserves precision engineering that can transform their mobility
            and restore their independence."
          </blockquote>
          <p className="mt-4 text-teal-400 font-medium">— Our Healthcare Mission</p>
        </div>
      </div>
    </section>
  );
}
