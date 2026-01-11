import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Manufacturing Solutions | Precision Heals',
  description:
    'Advanced deburring, nanofinishing, polishing and precision machining solutions for aerospace, medical, and semiconductor industries.',
};

import { AerospaceIcon, DefenseIcon, AutomotiveIcon, MedicalIcon, EnergyIcon, SemiconductorIcon, OpticalIcon, PrecisionIcon } from '@/components/icons/IndustryIcons';

export default function ManufacturingPage() {
  return (
    <main className="min-h-screen bg-steel-950">
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center pt-24">
        <div className="absolute inset-0 bg-gradient-to-b from-steel-900/50 to-steel-950" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <span className="text-steel-400 text-sm uppercase tracking-widest mb-4 block">
            Manufacturing Division
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Precision at the
            <span className="text-steel-400"> Nano Scale</span>
          </h1>
          <p className="text-lg text-steel-300 max-w-2xl mx-auto">
            Our advanced chemical engineering processes deliver surface finishes
            that meet the most demanding specifications in aerospace, medical,
            and semiconductor industries.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-white text-center mb-16">
            Our Services
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Deburring',
                description:
                  'Precision removal of unwanted material edges and protrusions. Our chemical deburring processes reach areas impossible for mechanical methods, ensuring complete edge finishing on complex geometries.',
                features: [
                  'Chemical deburring for complex parts',
                  'Thermal energy method (TEM)',
                  'Electrochemical deburring',
                  'Micro-deburring for precision components',
                ],
              },
              {
                title: 'Nanofinishing',
                description:
                  'Achieve surface roughness at the nanometer level. Our proprietary processes create mirror-like finishes essential for optical, medical, and high-performance applications.',
                features: [
                  'Sub-nanometer Ra values',
                  'Optical-grade surfaces',
                  'Biocompatible finishes',
                  'Contamination-free processing',
                ],
              },
              {
                title: 'Polishing',
                description:
                  'Advanced polishing solutions for complex geometries. From chemical-mechanical polishing to electropolishing, we deliver consistent, repeatable results.',
                features: [
                  'Electropolishing',
                  'Chemical-mechanical polishing (CMP)',
                  'Mass finishing',
                  'Selective area polishing',
                ],
              },
              {
                title: 'Precision Machining Support',
                description:
                  'Complete surface engineering solutions that complement your precision machining operations. We help you achieve specifications that machining alone cannot reach.',
                features: [
                  'Post-machining finishing',
                  'Stress relief treatments',
                  'Surface hardening',
                  'Corrosion protection',
                ],
              },
            ].map((service) => (
              <div
                key={service.title}
                className="glass rounded-2xl p-8 hover:bg-white/10 transition-all duration-500"
              >
                <h3 className="text-2xl font-display font-semibold text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-steel-300 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-steel-400">
                      <svg
                        className="w-5 h-5 text-steel-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24 px-4 bg-steel-900/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-white text-center mb-16">
            Industries We Serve
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Aerospace', Icon: AerospaceIcon },
              { name: 'Medical Devices', Icon: MedicalIcon },
              { name: 'Semiconductor', Icon: SemiconductorIcon },
              { name: 'Automotive', Icon: AutomotiveIcon },
              { name: 'Defense', Icon: DefenseIcon },
              { name: 'Energy', Icon: EnergyIcon },
              { name: 'Optical', Icon: OpticalIcon },
              { name: 'Precision Engineering', Icon: PrecisionIcon },
            ].map((industry) => {
              const Icon = industry.Icon;
              return (
                <div
                  key={industry.name}
                  className="glass rounded-xl p-6 text-center hover:bg-white/10 transition-all"
                >
                  <div className="flex justify-center mb-3 text-steel-400">
                    <Icon />
                  </div>
                  <div className="text-white font-medium">{industry.name}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-6">
            Ready to Achieve Precision?
          </h2>
          <p className="text-steel-300 mb-8">
            Let's discuss your surface finishing requirements and find the optimal
            solution for your application.
          </p>
          <a
            href="mailto:manufacturing@precisionheals.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-steel-600 hover:bg-steel-500 rounded-full font-medium text-white transition-all duration-300"
          >
            Contact Manufacturing Team
          </a>
        </div>
      </section>
    </main>
  );
}
