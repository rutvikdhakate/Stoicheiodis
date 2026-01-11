'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStaggerReveal } from '@/hooks/useScrollAnimation';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const services = [
  {
    title: 'AFFM Processing',
    description:
      'Abrasive Flow Finishing & Machining (AFFM) for complex internal passages and external surfaces with unmatched precision.',
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="20" cy="20" r="15" className="text-steel-400" />
        <path d="M12 20h16M20 12v16" className="text-teal-400" />
        <circle cx="20" cy="20" r="6" className="text-teal-400" />
      </svg>
    ),
  },
  {
    title: 'Deburring',
    description:
      'Complete removal of machining burrs from intricate geometries, ensuring safety and performance in critical applications.',
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 32l8-8m0 0l8-8m-8 8l-8-8m8 8l8 8" className="text-steel-400" />
        <circle cx="28" cy="12" r="6" className="text-teal-400" />
      </svg>
    ),
  },
  {
    title: 'Nanofinishing',
    description:
      'Achieve sub-micron surface roughness (Ra < 0.1μm) for optical, medical implants, and precision hydraulics.',
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="8" y="8" width="24" height="24" rx="2" className="text-steel-400" />
        <path d="M8 20h24M20 8v24" className="text-teal-400" opacity="0.5" />
        <circle cx="20" cy="20" r="3" className="text-teal-400" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'Edge Radiusing',
    description:
      'Controlled edge radius creation for aerospace turbine blades, improving fatigue life and aerodynamic performance.',
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 32V16a8 8 0 018-8h16" className="text-steel-400" />
        <path d="M16 24l8-8 8 8" className="text-teal-400" />
      </svg>
    ),
  },
];

import { AerospaceIcon, DefenseIcon, AutomotiveIcon, MedicalIcon, EnergyIcon, SemiconductorIcon } from '@/components/icons/IndustryIcons';

const industries = [
  { name: 'Aerospace', Icon: AerospaceIcon },
  { name: 'Defense', Icon: DefenseIcon },
  { name: 'Automotive', Icon: AutomotiveIcon },
  { name: 'Medical Devices', Icon: MedicalIcon },
  { name: 'Oil & Gas', Icon: EnergyIcon },
  { name: 'Semiconductors', Icon: SemiconductorIcon },
];

export function ManufacturingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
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

  return (
    <section
      ref={sectionRef}
      id="manufacturing"
      className="content-section min-h-screen py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div ref={titleRef} className="text-center mb-16 md:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-steel-300 text-xs uppercase tracking-widest mb-6">
            Manufacturing Division
          </span>
          <h2 className="text-responsive-2xl font-display font-bold mb-6">
            <span className="text-white">Advanced </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-steel-300 to-steel-500">
              Surface Finishing
            </span>
          </h2>
          <p className="text-responsive-base text-steel-400 max-w-3xl mx-auto leading-relaxed">
            Industry-leading <span className="text-steel-200">Abrasive Flow Finishing & Machining (AFFM)</span> technology 
            delivering precision surface treatments for aerospace, defense, automotive, and medical applications.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20"
        >
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative glass rounded-2xl p-8 hover:bg-white/[0.08] transition-all duration-500 cursor-pointer overflow-hidden"
            >
              {/* Gradient accent */}
              <div className="absolute inset-0 bg-gradient-to-br from-steel-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 flex gap-6">
                {/* Icon */}
                <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-steel-800/50 flex items-center justify-center group-hover:bg-steel-700/50 transition-colors duration-300">
                  {service.icon}
                </div>

                <div>
                  {/* Title */}
                  <h3 className="text-xl font-display font-semibold text-white mb-3 group-hover:text-steel-100 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-steel-400 text-sm leading-relaxed group-hover:text-steel-300 transition-colors">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Industries Served */}
        <div className="mb-20">
          <h3 className="text-center text-steel-500 text-sm uppercase tracking-widest mb-8">Industries We Serve</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {industries.map((industry) => {
              const Icon = industry.Icon;
              return (
                <div
                  key={industry.name}
                  className="px-5 py-3 glass rounded-full flex items-center gap-2 hover:bg-white/10 transition-colors cursor-default"
                >
                  <div className="text-steel-400">
                    <Icon />
                  </div>
                  <span className="text-steel-300 text-sm font-medium">{industry.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Key Differentiators */}
        <div className="glass rounded-2xl p-8 md:p-12">
          <h3 className="text-xl font-display font-semibold text-white mb-8 text-center">
            Why Stoicheiodis AFFM?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-steel-600 to-steel-700 flex items-center justify-center">
                <svg className="w-8 h-8 text-steel-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h4 className="text-white font-medium mb-2">Material Compatibility</h4>
              <p className="text-steel-400 text-sm">Works with all machinable metals, alloys, ceramics, and composites</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-steel-600 to-steel-700 flex items-center justify-center">
                <svg className="w-8 h-8 text-steel-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h4 className="text-white font-medium mb-2">Customization</h4>
              <p className="text-steel-400 text-sm">Tailored media formulations and process parameters for each application</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-steel-600 to-steel-700 flex items-center justify-center">
                <svg className="w-8 h-8 text-steel-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h4 className="text-white font-medium mb-2">Quality Assurance</h4>
              <p className="text-steel-400 text-sm">In-house testing with profilometry, CMM, and visual inspection standards</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '< 0.1μm', label: 'Surface Ra Achievable' },
            { value: '±0.001"', label: 'Dimensional Tolerance' },
            { value: 'AS9100D', label: 'Quality Certified' },
            { value: '100%', label: 'Traceability' },
          ].map((stat) => (
            <div key={stat.label} className="group">
              <div className="text-2xl md:text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-steel-200 to-steel-400 mb-2 group-hover:from-teal-300 group-hover:to-steel-300 transition-all duration-500">
                {stat.value}
              </div>
              <div className="text-sm text-steel-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
