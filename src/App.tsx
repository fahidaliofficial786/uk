import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Activity, ArrowRight, HeartPulse, Sparkles, ShieldCheck, Microscope, Database, HelpCircle, ChevronRight, Check } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroCanvas from './components/HeroCanvas';
import AboutSection from './components/AboutSection';
import ClinicalServices from './components/ClinicalServices';
import InteractiveMachines from './components/InteractiveMachines';
import TestPricingTable from './components/TestPricingTable';
import PackagesShowcase from './components/PackagesShowcase';
import WhyChooseUs from './components/WhyChooseUs';
import TimelineProcess from './components/TimelineProcess';
import Testimonials from './components/Testimonials';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  // Loading screen states
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingTicker, setLoadingTicker] = useState('CALIBRATING OPTICAL CORE...');

  // State for active booking cart items (fully shared across packages and test prices)
  const [selectedTests, setSelectedTests] = useState<string[]>([]);
  const [selectedPackages, setSelectedPackages] = useState<string[]>([]);

  // Simulation parameters for loading screen
  useEffect(() => {
    const tickers = [
      'CALIBRATING OPTICAL SPECTROMETERS...',
      'SECURE COLD-CHAIN SYSTEM: -4.0°C [OK]...',
      'INITIALIZING CAP-ACCREDITATION CALIBRATIONS...',
      'LOADING HOLOGRAPHIC BIOMETRIC MAPS...',
      'VERIFYING PATHOLOGIST COMPLIANCE PROTOCOLS...',
      'BOOTING COGNITIVE TEZTZONE INTERFACE...'
    ];

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 15 + 8);
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => setLoading(false), 600);
      }
      setLoadingProgress(currentProgress);
      // Select appropriate ticker index based on progress
      const tickerIdx = Math.floor((currentProgress / 100) * tickers.length);
      if (tickers[tickerIdx]) {
        setLoadingTicker(tickers[tickerIdx]);
      }
    }, 120);

    return () => clearInterval(interval);
  }, []);

  // Shared booking handlers
  const handleToggleTest = (testName: string) => {
    setSelectedTests((prev) =>
      prev.includes(testName)
        ? prev.filter((name) => name !== testName)
        : [...prev, testName]
    );
  };

  const handleTogglePackage = (packageName: string) => {
    setSelectedPackages((prev) =>
      prev.includes(packageName)
        ? prev.filter((name) => name !== packageName)
        : [...prev, packageName]
    );
  };

  const handleClearBookingCart = () => {
    setSelectedTests([]);
    setSelectedPackages([]);
  };

  const handleScrollToElement = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 relative">
      {/* 1. Futuristic Biometric Loading Screen Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center p-6 text-white"
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
          >
            {/* Pulsing neon rings */}
            <div className="relative w-40 h-40 mb-12 flex items-center justify-center">
              <div className="absolute inset-0 border border-cyan-500/25 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
              <div className="absolute w-28 h-28 border-2 border-dashed border-cyan-400/40 rounded-full animate-spin" style={{ animationDuration: '12s' }} />
              <div className="absolute w-20 h-20 border border-dotted border-indigo-400/60 rounded-full animate-spin" style={{ animationDuration: '6s', animationDirection: 'reverse' }} />
              
              <div className="relative z-10 w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <Activity className="w-6 h-6 text-white animate-pulse" />
              </div>
            </div>

            {/* Core telemetry printout */}
            <div className="text-center max-w-sm space-y-3.5">
              <h1 className="font-display font-bold tracking-widest text-lg">
                TEZTZONE DIAGNOSTIC CORE
              </h1>
              
              {/* Progress percentage */}
              <div className="font-mono text-cyan-400 text-3xl font-bold tracking-widest">
                {loadingProgress}%
              </div>

              {/* Progress bar */}
              <div className="w-48 h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800 mx-auto">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${loadingProgress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>

              {/* Changing diagnostic micro logs */}
              <div className="font-mono text-[9px] text-slate-500 tracking-widest uppercase">
                {loadingTicker}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Core Content */}
      {!loading && (
        <>
          <Navbar />

          {/* 2. Premium Cinematic Hero Section */}
          <section className="relative pt-32 pb-24 bg-slate-950 text-white overflow-hidden min-h-[92vh] flex items-center">
            {/* Visual background textures */}
            <div className="absolute inset-0 bg-radial-gradient(at_top_left,rgba(6,182,212,0.08),transparent_50%) pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent opacity-10 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
              
              {/* Left Column: Brand headers, key bullet metrics, dynamic actions */}
              <div className="lg:col-span-6 space-y-8 text-left">
                <span className="px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 bg-cyan-950/80 border border-cyan-800/60 rounded-full inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  CAP-Accredited Core Diagnostic Center
                </span>

                <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight leading-[1.1]">
                  Automated Diagnostics <br />
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                    With Molecular Truth
                  </span>
                </h1>

                <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-xl">
                  Welcome to Teztzone, an international-standard clinical pathology and medical imaging center. Merging robotic biochem analyzers with advanced 3D diagnostics, we deliver ultra-accurate results in under 4 hours.
                </p>

                {/* Micro checklist metrics */}
                <div className="grid grid-cols-2 gap-4 font-mono text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>NABL & ISO-15189 Certified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Sterile Cold-Chain Transport</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Pathologist Signed Reports</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Safe Home Sample Phlebotomy</span>
                  </div>
                </div>

                {/* Primary Button Triggers */}
                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    onClick={() => handleScrollToElement('#contact-booking')}
                    className="px-6 py-4 bg-cyan-500 hover:bg-white text-slate-950 font-mono text-xs font-bold rounded-2xl transition-all duration-300 shadow-lg shadow-cyan-500/20 cursor-pointer hover:-translate-y-0.5 flex items-center gap-2"
                  >
                    <span>Secure Booking</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleScrollToElement('#health-packages')}
                    className="px-6 py-4 bg-slate-900 hover:bg-slate-800 text-slate-200 font-mono text-xs font-bold rounded-2xl border border-slate-800 transition-all duration-300 cursor-pointer hover:-translate-y-0.5"
                  >
                    View Packages
                  </button>
                </div>
              </div>

              {/* Right Column: Stunning Interactive 3D Canvas Visualizer */}
              <div className="lg:col-span-6 h-[480px] md:h-[550px] w-full relative">
                {/* Floating particle text decoration */}
                <div className="absolute -top-4 left-6 px-3 py-1 bg-slate-900/80 border border-slate-800 rounded-lg text-[9px] font-mono text-slate-400 pointer-events-none uppercase z-20">
                  ★ BIO-SENSORS: ON
                </div>
                <HeroCanvas />
              </div>

            </div>
          </section>

          {/* 3. About Section (including animated counters) */}
          <AboutSection />

          {/* 4. Clinical Services Section */}
          <ClinicalServices 
            onSelectService={(srv) => {
              // Add selected service to tests selection pool
              if (!selectedTests.includes(srv)) {
                setSelectedTests((prev) => [...prev, srv]);
              }
            }}
            onNavigateToBooking={() => handleScrollToElement('#contact-booking')}
          />

          {/* 5. Laboratory Machines core interactive showcase */}
          <InteractiveMachines />

          {/* 6. Test Pricing Table Index */}
          <TestPricingTable 
            selectedTests={selectedTests}
            onToggleTest={handleToggleTest}
            onNavigateToBooking={() => handleScrollToElement('#contact-booking')}
          />

          {/* 7. Health Packages Suites */}
          <PackagesShowcase 
            onSelectPackage={(pkg) => {
              if (!selectedPackages.includes(pkg)) {
                setSelectedPackages((prev) => [...prev, pkg]);
              }
            }}
            onNavigateToBooking={() => handleScrollToElement('#contact-booking')}
          />

          {/* 8. Why Choose Us Advantages */}
          <WhyChooseUs />

          {/* 9. Core Sterile Process Timeline */}
          <TimelineProcess />

          {/* 10. Patient Experience Testimonials */}
          <Testimonials />

          {/* 11. FAQ Accordion */}
          <FAQSection />

          {/* 12. Dynamic Appointment Booking & Contact coordinates */}
          <ContactSection 
            selectedTests={selectedTests}
            selectedPackages={selectedPackages}
            onToggleTest={handleToggleTest}
            onTogglePackage={handleTogglePackage}
            onClearBookingCart={handleClearBookingCart}
          />

          {/* 13. Footnotes & Disclaimers */}
          <Footer />
        </>
      )}
    </div>
  );
}
