import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Healthcare Solutions | Precision Heals',
  description:
    'Innovative rehabilitation solutions for neurological and musculoskeletal conditions including stroke, Parkinson\'s, arthritis, and more.',
};

export default function HealthcarePage() {
  return (
    <main className="min-h-screen bg-steel-950">
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center pt-24">
        <div className="absolute inset-0 bg-gradient-to-b from-teal-900/30 to-steel-950" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <span className="text-teal-400 text-sm uppercase tracking-widest mb-4 block">
            Healthcare Division
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Precision
            <span className="text-teal-400"> Heals</span>
          </h1>
          <p className="text-lg text-steel-300 max-w-2xl mx-auto">
            We're developing breakthrough solutions for patients suffering from
            neurological and musculoskeletal conditions, restoring quality of life
            through precision engineering.
          </p>
        </div>
      </section>

      {/* Neurological */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-white mb-4">
              Neurological Conditions
            </h2>
            <p className="text-steel-300 max-w-2xl mx-auto">
              Our precision-engineered solutions help restore neural pathways and
              improve motor function for patients with neurological disorders.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Stroke Recovery',
                description:
                  'Our rehabilitation technology helps stroke survivors regain motor function through targeted neural stimulation and precision-guided therapy programs.',
                stats: '70% of patients show improved mobility within 12 weeks',
              },
              {
                title: "Parkinson's Disease",
                description:
                  'Advanced tremor management and motor control solutions that adapt to each patient\'s unique movement patterns.',
                stats: 'Reduces tremor severity by up to 60%',
              },
              {
                title: 'Carpal Tunnel Syndrome',
                description:
                  'Non-invasive treatment protocols that relieve nerve compression and restore hand function without surgery.',
                stats: '85% of patients avoid surgical intervention',
              },
              {
                title: 'Dementia Care',
                description:
                  'Cognitive support systems and motor skill maintenance programs designed to slow progression and maintain quality of life.',
                stats: 'Improves daily living activities scores by 40%',
              },
            ].map((condition) => (
              <div
                key={condition.title}
                className="glass rounded-2xl p-8 border-l-4 border-teal-500 hover:bg-teal-900/20 transition-all duration-500"
              >
                <h3 className="text-2xl font-display font-semibold text-teal-300 mb-4">
                  {condition.title}
                </h3>
                <p className="text-steel-300 mb-4">{condition.description}</p>
                <div className="text-teal-400 text-sm font-medium">
                  📊 {condition.stats}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Musculoskeletal */}
      <section className="py-24 px-4 bg-steel-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-white mb-4">
              Musculoskeletal Conditions
            </h2>
            <p className="text-steel-300 max-w-2xl mx-auto">
              Precision-engineered solutions for joint, bone, and muscle conditions
              that restore mobility and reduce pain.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Arthritis',
                description:
                  'Advanced joint treatment protocols that reduce inflammation and improve mobility without heavy reliance on medication.',
                stats: '65% reduction in daily pain scores',
              },
              {
                title: 'Fracture Rehabilitation',
                description:
                  'Accelerated healing protocols using precision-targeted therapies that promote bone regeneration and restore range of motion.',
                stats: '30% faster recovery times',
              },
              {
                title: 'Sarcopenia',
                description:
                  'Targeted muscle stimulation and strengthening programs designed to combat age-related muscle loss.',
                stats: 'Average 25% increase in muscle strength',
              },
              {
                title: 'Post-Surgery Recovery',
                description:
                  'Comprehensive rehabilitation programs optimized for surgical outcomes, from joint replacements to spinal procedures.',
                stats: '40% faster return to daily activities',
              },
            ].map((condition) => (
              <div
                key={condition.title}
                className="glass rounded-2xl p-8 border-l-4 border-coral-500 hover:bg-coral-900/20 transition-all duration-500"
              >
                <h3 className="text-2xl font-display font-semibold text-coral-300 mb-4">
                  {condition.title}
                </h3>
                <p className="text-steel-300 mb-4">{condition.description}</p>
                <div className="text-coral-400 text-sm font-medium">
                  📊 {condition.stats}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-3xl font-display font-bold text-white mb-6">
              Research & Development
            </h2>
            <p className="text-steel-300 mb-8 max-w-2xl mx-auto">
              Our team of chemical engineers and healthcare researchers are
              continuously developing new solutions. We collaborate with leading
              medical institutions and research universities worldwide.
            </p>
            <div className="grid grid-cols-3 gap-8 mb-8">
              <div>
                <div className="text-3xl font-display font-bold text-teal-400">15+</div>
                <div className="text-steel-400 text-sm">Patents Filed</div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-teal-400">8</div>
                <div className="text-steel-400 text-sm">Clinical Trials</div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-teal-400">12</div>
                <div className="text-steel-400 text-sm">Research Partners</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-6">
            Partner With Us
          </h2>
          <p className="text-steel-300 mb-8">
            Whether you're a healthcare provider, researcher, or patient advocate,
            we'd love to discuss how our solutions can help.
          </p>
          <a
            href="mailto:healthcare@precisionheals.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-teal-600 hover:bg-teal-500 rounded-full font-medium text-white transition-all duration-300"
          >
            Contact Healthcare Team
          </a>
        </div>
      </section>
    </main>
  );
}
