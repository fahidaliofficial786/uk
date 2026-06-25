import React, { useState } from 'react';
import { CalendarRange, Syringe, TestTube, Search, FileDown, CheckCircle } from 'lucide-react';

export default function TimelineProcess() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  const steps = [
    {
      id: 1,
      title: 'Book Test',
      subtitle: 'Digital scheduling',
      desc: 'Select individual assays or wellness packages online and schedule your collection window.',
      icon: CalendarRange,
      color: 'from-cyan-400 to-cyan-500',
      shadowColor: 'rgba(6,182,212,0.3)',
      metric: 'Online // 2 Mins'
    },
    {
      id: 2,
      title: 'Sample Collection',
      subtitle: 'Sterile extraction',
      desc: 'Our certified phlebotomist visits you or you visit our facility. Safe, pain-free phlebotomy.',
      icon: Syringe,
      color: 'from-blue-500 to-blue-600',
      shadowColor: 'rgba(59,130,246,0.3)',
      metric: 'Sterile Phlebotomy'
    },
    {
      id: 3,
      title: 'Laboratory Analysis',
      subtitle: 'Robotic sequencing',
      desc: 'Samples run through our automated Sysmex or Roche chemistry platforms with full temperature log.',
      icon: TestTube,
      color: 'from-indigo-500 to-indigo-600',
      shadowColor: 'rgba(99,102,241,0.3)',
      metric: 'CAP-Calibrated Core'
    },
    {
      id: 4,
      title: 'Quality Verification',
      subtitle: 'Dual witness signoff',
      desc: 'Certified pathologists scrutinize chemical results, cross-checking critical ranges immediately.',
      icon: Search,
      color: 'from-teal-500 to-teal-600',
      shadowColor: 'rgba(20,184,166,0.3)',
      metric: 'Pathologist Approved'
    },
    {
      id: 5,
      title: 'Digital Delivery',
      subtitle: 'Encrypted discharge',
      desc: 'Receive secure links via Email & WhatsApp with full visual comparison indicators.',
      icon: FileDown,
      color: 'from-emerald-500 to-emerald-600',
      shadowColor: 'rgba(16,185,129,0.3)',
      metric: 'AES-256 PDF Link'
    }
  ];

  return (
    <section id="our-process" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Dynamic star grid backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_10%,#0f172a_0%,#020617_100%)] opacity-80" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 bg-cyan-950/80 border border-cyan-800/50 rounded-full inline-block mb-3">
            STERILE WORKFLOW PROCESS
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4 text-white">
            Our Secure <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Diagnostic Journey</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            From your immediate booking to the final secure electronic verification, learn how we maintain clinical integrity, sterile chains, and rapid processing.
          </p>
        </div>

        {/* Timeline Path Line Indicator */}
        <div className="relative">
          {/* Horizontal connecting line on desktop */}
          <div className="hidden lg:block absolute top-[68px] left-[10%] right-[10%] h-[3px] bg-slate-800" />
          
          {/* Active progress tracking color bar on hover */}
          <div 
            className="hidden lg:block absolute top-[68px] left-[10%] h-[3px] bg-gradient-to-r from-cyan-400 to-emerald-500 transition-all duration-700 ease-out" 
            style={{ 
              width: hoveredStep !== null ? `${(hoveredStep - 1) * 20}%` : '0%' 
            }}
          />

          {/* Timeline Nodes Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, idx) => {
              const IconComp = step.icon;
              const isHovered = hoveredStep === step.id;
              
              return (
                <div 
                  key={step.id}
                  className="relative flex flex-col items-center text-center group"
                  onMouseEnter={() => setHoveredStep(step.id)}
                  onMouseLeave={() => setHoveredStep(null)}
                >
                  {/* Step ID Bubble */}
                  <span className="absolute -top-4 font-mono font-bold text-xs text-slate-500 group-hover:text-cyan-400 transition-colors">
                    0{step.id} // PHASE
                  </span>

                  {/* Icon Hex Container */}
                  <div 
                    className={`w-[100px] h-[100px] rounded-[32px] bg-slate-950 border transition-all duration-500 flex items-center justify-center mb-6 relative z-10 cursor-pointer ${
                      isHovered 
                        ? 'border-cyan-400 scale-110 shadow-lg' 
                        : 'border-slate-800 group-hover:border-slate-700'
                    }`}
                    style={{
                      boxShadow: isHovered ? `0 0 30px ${step.shadowColor}` : 'none'
                    }}
                  >
                    {/* Glowing gradient back */}
                    <div className={`absolute inset-0.5 rounded-[30px] bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                    <IconComp className={`w-8 h-8 transition-colors duration-500 ${isHovered ? 'text-cyan-400' : 'text-slate-400 group-hover:text-white'}`} />
                  </div>

                  {/* Step details card */}
                  <div className={`glass-dark p-6 rounded-2xl border transition-all duration-500 w-full max-w-[260px] ${
                    isHovered ? 'border-cyan-500/40 bg-slate-950/80' : 'border-slate-800/80'
                  }`}>
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block mb-1">
                      {step.subtitle}
                    </span>
                    <h3 className="font-display font-bold text-slate-100 text-sm mb-2 group-hover:text-cyan-300 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-slate-400 text-[11px] leading-relaxed mb-4">
                      {step.desc}
                    </p>
                    <div className="pt-2 border-t border-slate-800/60 flex items-center justify-center gap-1.5 text-[9px] font-mono text-slate-400 group-hover:text-slate-300">
                      <CheckCircle className="w-3 h-3 text-emerald-400" />
                      <span>{step.metric}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
