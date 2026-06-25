import React from 'react';
import { Shield, CheckSquare, Laptop, Award, BadgeDollarSign, Truck, FileCheck, Home, PhoneCall, HelpCircle } from 'lucide-react';

export default function WhyChooseUs() {
  const advantages = [
    {
      title: 'Certified Lab',
      desc: 'Accredited by NABL, ISO 15189, and fully aligned with CAP standards, ensuring premium clinical accuracy.',
      icon: Shield,
      color: 'text-cyan-500',
      bg: 'bg-cyan-500/5',
      border: 'hover:border-cyan-500/30'
    },
    {
      title: 'Accurate Reports',
      desc: 'Multi-tiered pathologist review mechanism matching results against strict international safety references.',
      icon: CheckSquare,
      color: 'text-indigo-500',
      bg: 'bg-indigo-500/5',
      border: 'hover:border-indigo-500/30'
    },
    {
      title: 'Latest Technology',
      desc: 'Equipped with top-tier Swiss automation arrays, real-time qPCR, and 3-Tesla digital MRI scanning modules.',
      icon: Laptop,
      color: 'text-teal-500',
      bg: 'bg-teal-500/5',
      border: 'hover:border-teal-500/30'
    },
    {
      title: 'Expert Pathologists',
      desc: 'Directed by certified diagnostic doctors and highly-experienced senior clinical scientists.',
      icon: Award,
      color: 'text-blue-500',
      bg: 'bg-blue-500/5',
      border: 'hover:border-blue-500/30'
    },
    {
      title: 'Affordable Pricing',
      desc: 'Direct laboratory contracts and bundled diagnostic suites maximizing healthcare package affordability.',
      icon: BadgeDollarSign,
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/5',
      border: 'hover:border-emerald-500/30'
    },
    {
      title: 'Fast Delivery',
      desc: 'Over 92% of standard routine panels are fully processed and dispatched within 4 to 6 hours.',
      icon: Truck,
      color: 'text-rose-500',
      bg: 'bg-rose-500/5',
      border: 'hover:border-rose-500/30'
    },
    {
      title: 'Digital Reports',
      desc: 'Encrypted, downloadable high-definition PDF charts highlighting critical ranges and comparison history.',
      icon: FileCheck,
      color: 'text-amber-500',
      bg: 'bg-amber-500/5',
      border: 'hover:border-amber-500/30'
    },
    {
      title: 'Home Sample Collection',
      desc: 'Phlebotomists visit your home or office equipped with state-of-the-art cold-chain temperature cells.',
      icon: Home,
      color: 'text-cyan-600',
      bg: 'bg-cyan-600/5',
      border: 'hover:border-cyan-600/30'
    },
    {
      title: '24/7 Support',
      desc: 'Clinical response coordinators available round the clock to guide test prep or scheduling queries.',
      icon: PhoneCall,
      color: 'text-indigo-600',
      bg: 'bg-indigo-600/5',
      border: 'hover:border-indigo-600/30'
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-slate-50 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-full inline-block mb-3">
            THE TEZTZONE ADVANTAGE
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4 text-slate-900">
            Why Discerning Clinicians <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">Choose Teztzone</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base">
            We merge medical expertise with automated workflows to ensure your diagnostic journey is safe, simple, and absolutely accurate.
          </p>
        </div>

        {/* 3x3 Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((adv, idx) => {
            const IconComponent = adv.icon;
            return (
              <div
                key={idx}
                className={`relative bg-slate-50/50 p-8 rounded-3xl border border-slate-200/50 hover:bg-white hover:shadow-xl transition-all duration-300 group ${adv.border}`}
              >
                {/* Floating icon */}
                <div className={`w-12 h-12 rounded-2xl ${adv.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className={`w-6 h-6 ${adv.color}`} />
                </div>

                <h3 className="font-display font-bold text-slate-900 text-base mb-3 group-hover:text-brand-600 transition-colors">
                  {adv.title}
                </h3>
                <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
                  {adv.desc}
                </p>

                {/* Subtle bottom line */}
                <div className="absolute bottom-0 left-8 right-8 h-0.5 bg-gradient-to-r from-cyan-400 to-indigo-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
