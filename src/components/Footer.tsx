import React, { useState } from 'react';
import { Mail, Check, ShieldCheck, Activity, Github, Twitter, Linkedin, MessageSquare } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 text-white pt-20 pb-12 border-t border-slate-900 relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-brand-500/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-900">
          {/* Column 1: Brand details */}
          <div className="lg:col-span-4 space-y-6">
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg">
                <Activity className="w-5.5 h-5.5" />
              </div>
              <div>
                <span className="font-display font-bold tracking-tight text-white text-base md:text-lg block">
                  TEZTZONE
                </span>
                <span className="text-[9px] font-mono tracking-widest text-cyan-400 block uppercase">
                  Clinical Laboratory
                </span>
              </div>
            </a>

            <p className="text-slate-400 text-xs md:text-sm leading-relaxed max-w-sm">
              Teztzone Diagnostic Center is an NABL-accredited, CAP-compliant clinical laboratory executing advanced molecular and biochem diagnostics with absolute sterile cold-chain telemetry.
            </p>

            {/* Social handles */}
            <div className="flex gap-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-slate-900 hover:bg-cyan-500 hover:text-slate-950 rounded-lg flex items-center justify-center text-slate-400 transition-colors border border-slate-800">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-slate-900 hover:bg-cyan-500 hover:text-slate-950 rounded-lg flex items-center justify-center text-slate-400 transition-colors border border-slate-800">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-slate-900 hover:bg-cyan-500 hover:text-slate-950 rounded-lg flex items-center justify-center text-slate-400 transition-colors border border-slate-800">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Diagnostic Assays */}
          <div className="lg:col-span-2.5">
            <h4 className="font-display font-semibold text-xs text-slate-200 uppercase tracking-wider mb-6">
              Assay Menu
            </h4>
            <ul className="space-y-3.5 text-xs text-slate-400 font-mono">
              <li><a href="#test-pricing" onClick={(e) => handleScrollTo(e, '#test-pricing')} className="hover:text-cyan-400 transition-colors">Complete Blood Count</a></li>
              <li><a href="#test-pricing" onClick={(e) => handleScrollTo(e, '#test-pricing')} className="hover:text-cyan-400 transition-colors">Lipid Profile Panel</a></li>
              <li><a href="#test-pricing" onClick={(e) => handleScrollTo(e, '#test-pricing')} className="hover:text-cyan-400 transition-colors">Liver Function Test</a></li>
              <li><a href="#test-pricing" onClick={(e) => handleScrollTo(e, '#test-pricing')} className="hover:text-cyan-400 transition-colors">Thyroid Assay Core</a></li>
              <li><a href="#test-pricing" onClick={(e) => handleScrollTo(e, '#test-pricing')} className="hover:text-cyan-400 transition-colors">RT-PCR Covid-19</a></li>
            </ul>
          </div>

          {/* Column 3: Wellness Suites */}
          <div className="lg:col-span-2.5">
            <h4 className="font-display font-semibold text-xs text-slate-200 uppercase tracking-wider mb-6">
              Health Suites
            </h4>
            <ul className="space-y-3.5 text-xs text-slate-400 font-mono">
              <li><a href="#health-packages" onClick={(e) => handleScrollTo(e, '#health-packages')} className="hover:text-cyan-400 transition-colors">Executive Health Panel</a></li>
              <li><a href="#health-packages" onClick={(e) => handleScrollTo(e, '#health-packages')} className="hover:text-cyan-400 transition-colors">Women's Wellness Pack</a></li>
              <li><a href="#health-packages" onClick={(e) => handleScrollTo(e, '#health-packages')} className="hover:text-cyan-400 transition-colors">Men's Diagnostic Suite</a></li>
              <li><a href="#health-packages" onClick={(e) => handleScrollTo(e, '#health-packages')} className="hover:text-cyan-400 transition-colors">Senior Longevity Care</a></li>
              <li><a href="#health-packages" onClick={(e) => handleScrollTo(e, '#health-packages')} className="hover:text-cyan-400 transition-colors">Diabetes Tracker Suite</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter subscribe */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-display font-semibold text-xs text-slate-200 uppercase tracking-wider mb-2">
              Diagnostic Newsletter
            </h4>
            <p className="text-slate-400 text-xs leading-relaxed font-mono">
              Subscribe to secure quarterly research briefs, bio-hacking guidelines, and seasonal health discount campaigns.
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs flex items-center gap-2 font-mono">
                <Check className="w-4 h-4 shrink-0" />
                <span>Registry Subscription Secured!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative">
                <input
                  type="email"
                  required
                  placeholder="name@clinical.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 placeholder-slate-500 font-mono"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1.5 bottom-1.5 px-3 bg-cyan-500 hover:bg-white text-slate-950 font-mono text-[10px] font-bold rounded-lg transition-colors cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Legal credentials disclaimer & copyright */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-slate-500 font-mono">
          <div className="space-y-1.5 text-center md:text-left">
            <span>© 2026 Teztzone Diagnostic Center & Medical Laboratories. All clinical rights reserved.</span>
            <p className="max-w-2xl text-[9px] leading-relaxed text-slate-600">
              Disclaimer: Clinical assays and medical packages listed represent high-tier scientific tracking metrics. Diagnostic parameters are mapped for physiological baseline evaluation and do not represent standalone critical treatments. Consult with certified general practitioners to analyze final report indexes.
            </p>
          </div>

          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
