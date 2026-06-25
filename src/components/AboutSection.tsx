import React, { useEffect, useState, useRef } from 'react';
import { ShieldCheck, Award, Zap, Activity, Heart, Eye, CheckCircle2 } from 'lucide-react';

// Single counter component that handles count-up animation
function AnimatedCounter({ end, suffix = '', duration = 1500 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.floor(easeProgress * end);
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [hasStarted, end, duration]);

  return (
    <div ref={elementRef} className="font-mono font-bold text-4xl md:text-5xl text-slate-900 tracking-tight">
      {count.toLocaleString()}{suffix}
    </div>
  );
}

export default function AboutSection() {
  const brandMetrics = [
    { label: 'Years Experience', end: 15, suffix: '+' },
    { label: 'Patients Served', end: 285000, suffix: '+' },
    { label: 'Tests Performed', end: 1240000, suffix: '+' },
    { label: 'Qualified Experts', end: 48, suffix: '+' }
  ];

  const valueHighlights = [
    { title: 'Accurate Diagnosis', desc: 'Dual-pathologist verification protocols with strict CAP error limits.' },
    { title: 'Advanced Technology', desc: 'Robotic liquid-handlers and direct laser cytometers from Switzerland.' },
    { title: 'Certified Experts', desc: 'Board-certified clinical pathologists and highly skilled phlebotomists.' },
    { title: 'Fast Reports', desc: 'Standard serum and bio-panels delivered securely within 4-6 hours.' },
    { title: 'Reliable Testing', desc: 'Consistently high-rank results in National Quality Assessment loops.' },
    { title: 'Affordable Packages', desc: 'Bundled clinical assays structured to optimize medical coverage costs.' },
    { title: 'Modern Equipment', desc: 'Advanced 3-Tesla MRI tunnels, helical CT scanners, and real-time qPCR setups.' }
  ];

  return (
    <section id="about-us" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Left Column: Text intro */}
          <div className="lg:col-span-7">
            <span className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest text-brand-600 bg-brand-50 border border-brand-100 rounded-full inline-block mb-3">
              ABOUT TEZTZONE LABS
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight mb-6">
              Empowering Clinical Clarity with <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">Robotic Precision</span>
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6">
              Teztzone Diagnostic Center is an international-standard molecular diagnostics laboratory and advanced diagnostic imaging provider. Driven by biochemical automation and clinical machine learning, we offer quick, reliable, and capitally accurate diagnostics for patients, health networks, and clinical trial cohorts.
            </p>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              We understand that behind every barcode lies a patient awaiting critical direction. That is why we maintain a dual-witness verification mechanism for critical specimens, and operate a temperature-controlled sterile cold-chain network that safeguards cellular integrity from phlebotomy to automated analyzer ingestion.
            </p>
          </div>

          {/* Right Column: Key credentials list */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200/60 rounded-3xl p-8 shadow-inner">
            <h3 className="font-display font-bold text-slate-900 text-lg mb-6 flex items-center gap-2">
              <Award className="w-5 h-5 text-brand-600" />
              Core Accreditation Metrics
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900 text-sm block">ISO 15189 Certified</span>
                  <span className="text-slate-500 text-xs">Full compliance with international medical laboratory quality guidelines.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900 text-sm block">CAP-Compliant Laboratory Core</span>
                  <span className="text-slate-500 text-xs">Exhaustive daily chemical calibrations mapping raw spectrophotometric sensors.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900 text-sm block">Cold-Chain Sample Telemetry</span>
                  <span className="text-slate-500 text-xs">Automatic tracking of specimen storage temperatures throughout transport.</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Value Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {valueHighlights.map((val, i) => (
            <div
              key={i}
              className="p-6 bg-slate-50/50 border border-slate-200/40 rounded-2xl hover:border-brand-200 hover:bg-white hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-8 h-8 rounded-lg bg-brand-50 border border-brand-100 flex items-center justify-center text-brand-600 font-mono font-bold text-xs mb-4 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                0{i + 1}
              </div>
              <h4 className="font-display font-semibold text-slate-900 text-sm mb-2 group-hover:text-brand-600 transition-colors">
                {val.title}
              </h4>
              <p className="text-slate-500 text-xs leading-relaxed">
                {val.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Metric Counters Panel */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 border border-slate-800 shadow-2xl relative overflow-hidden">
          {/* Radial decorative highlight */}
          <div className="absolute inset-0 bg-radial-gradient(at_top_right,rgba(6,182,212,0.1),transparent_60%) pointer-events-none" />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center relative z-10 divide-y divide-slate-800 lg:divide-y-0 lg:divide-x divide-slate-800">
            {brandMetrics.map((met, i) => (
              <div key={i} className={`pt-6 lg:pt-0 ${i % 2 === 0 ? '' : 'border-t-0'}`}>
                <div className="text-cyan-400 font-mono font-bold text-4xl md:text-5xl mb-2 flex justify-center items-center">
                  <AnimatedCounter end={met.end} suffix={met.suffix} />
                </div>
                <span className="text-slate-400 text-xs uppercase tracking-wider font-mono font-medium">
                  {met.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
