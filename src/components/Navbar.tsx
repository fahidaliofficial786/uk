import React, { useState, useEffect } from 'react';
import { ShieldCheck, HeartPulse, Menu, X, ArrowRight, Activity } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'About Us', href: '#about-us' },
    { label: 'Clinical Services', href: '#clinical-services' },
    { label: '3D Machinery', href: '#laboratory-machines' },
    { label: 'Test Pricing', href: '#test-pricing' },
    { label: 'Health Packages', href: '#health-packages' },
    { label: 'FAQ', href: '#frequently-asked-questions' }
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'py-4 bg-slate-950/75 backdrop-blur-md border-b border-slate-900/80 shadow-lg' 
        : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo block */}
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/10 group-hover:rotate-12 transition-transform duration-300">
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

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 text-xs font-mono">
          {menuItems.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              onClick={(e) => handleScrollTo(e, item.href)}
              className="text-slate-300 hover:text-cyan-400 font-semibold tracking-wide transition-colors duration-300"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Action Button CTA */}
        <div className="hidden lg:block">
          <a
            href="#contact-booking"
            onClick={(e) => handleScrollTo(e, '#contact-booking')}
            className="px-5 py-2.5 bg-cyan-500 hover:bg-white text-slate-950 font-mono text-xs font-bold rounded-xl transition-all duration-300 shadow-md shadow-cyan-500/10 flex items-center gap-1.5 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Book Appointment</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white p-1.5 bg-slate-900 rounded-lg border border-slate-800 focus:outline-none cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
        </button>
      </div>

      {/* Mobile Drawer menu */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-slate-950/95 backdrop-blur-lg border-b border-slate-900/80 p-6 flex flex-col gap-5 text-center shadow-2xl animate-fade-in text-xs font-mono">
          {menuItems.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              onClick={(e) => handleScrollTo(e, item.href)}
              className="text-slate-200 hover:text-cyan-400 py-2.5 block border-b border-slate-900 font-semibold"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact-booking"
            onClick={(e) => handleScrollTo(e, '#contact-booking')}
            className="w-full py-3 bg-cyan-500 text-slate-950 font-bold rounded-xl block shadow-lg shadow-cyan-500/10"
          >
            Schedule Assessment
          </a>
        </div>
      )}
    </nav>
  );
}
