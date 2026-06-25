import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, Sparkles, HeartPulse, ShieldAlert, Check, Users, Users2 } from 'lucide-react';
import { healthPackagesData } from '../data/medicalData';
import { HealthPackage } from '../types';

interface PackagesShowcaseProps {
  onSelectPackage?: (packageName: string) => void;
  onNavigateToBooking?: () => void;
}

export default function PackagesShowcase({
  onSelectPackage,
  onNavigateToBooking
}: PackagesShowcaseProps) {
  const [activeTab, setActiveTab] = useState<'All' | 'Wellness' | 'Targeted' | 'Specialized'>('All');

  // Filter packages based on activeTab
  const filteredPackages = healthPackagesData.filter((pkg) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Wellness') {
      return pkg.id === 'p1' || pkg.id === 'p2';
    }
    if (activeTab === 'Targeted') {
      return pkg.id === 'p6' || pkg.id === 'p7';
    }
    if (activeTab === 'Specialized') {
      return pkg.id === 'p3' || pkg.id === 'p4' || pkg.id === 'p5';
    }
    return true;
  });

  const handleBook = (pkgName: string) => {
    if (onSelectPackage) {
      onSelectPackage(pkgName);
    }
    if (onNavigateToBooking) {
      onNavigateToBooking();
    }
  };

  return (
    <section id="health-packages" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-100/30 rounded-full filter blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-100/30 rounded-full filter blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full inline-block mb-3">
            COMPREHENSIVE HEALTH SUITES
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4 text-slate-900">
            Engineered <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">Health Packages</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base">
            Select an all-inclusive screening bundle meticulously formulated by clinical pathologists to map cellular health, hormonal state, and chronic metabolic patterns.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center gap-2 mb-12">
          <div className="bg-white p-1.5 rounded-2xl border border-slate-200/60 shadow-sm flex flex-wrap gap-1">
            <button
              onClick={() => setActiveTab('All')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold font-mono cursor-pointer transition-all ${
                activeTab === 'All'
                  ? 'bg-slate-900 text-white shadow'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              All Packages
            </button>
            <button
              onClick={() => setActiveTab('Wellness')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold font-mono cursor-pointer transition-all ${
                activeTab === 'Wellness'
                  ? 'bg-slate-900 text-white shadow'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Annual Wellness
            </button>
            <button
              onClick={() => setActiveTab('Targeted')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold font-mono cursor-pointer transition-all ${
                activeTab === 'Targeted'
                  ? 'bg-slate-900 text-white shadow'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Targeted Panels
            </button>
            <button
              onClick={() => setActiveTab('Specialized')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold font-mono cursor-pointer transition-all ${
                activeTab === 'Specialized'
                  ? 'bg-slate-900 text-white shadow'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Demographic Care
            </button>
          </div>
        </div>

        {/* Package Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPackages.map((pkg) => {
            const savings = pkg.originalPrice - pkg.price;
            const savingsPercent = Math.round((savings / pkg.originalPrice) * 100);

            return (
              <div
                key={pkg.id}
                id={`package-card-${pkg.id}`}
                className={`relative bg-white rounded-3xl p-8 border transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:border-brand-200 group hover:-translate-y-1.5 ${
                  pkg.isPopular
                    ? 'border-brand-500 shadow-xl shadow-brand-500/5 ring-1 ring-brand-500'
                    : 'border-slate-200/80 shadow-sm'
                }`}
              >
                {/* Popular Badge & Discount Floating Label */}
                <div className="absolute top-6 right-6 flex flex-col items-end gap-2">
                  <span className="px-2.5 py-1 text-[10px] font-mono font-bold text-white bg-indigo-600 rounded-full shadow-md">
                    {savingsPercent}% OFF
                  </span>
                  {pkg.isPopular && (
                    <span className="px-2.5 py-0.5 text-[9px] font-mono font-bold text-brand-700 bg-brand-50 rounded-md border border-brand-200">
                      ★ MOST REQUESTED
                    </span>
                  )}
                </div>

                <div>
                  {/* Category Indicator */}
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">
                    {pkg.badge} Suite
                  </span>

                  {/* Title & Description */}
                  <h3 className="text-xl font-display font-bold text-slate-900 group-hover:text-brand-600 transition-colors duration-300 mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed mb-6">
                    {pkg.description}
                  </p>

                  {/* Inclusions count */}
                  <div className="flex items-center gap-1.5 mb-4 pb-4 border-b border-slate-100">
                    <HeartPulse className="w-4 h-4 text-brand-500" />
                    <span className="text-xs font-mono font-semibold text-slate-800">
                      Contains {pkg.testsIncluded.length} Primary Clinical Assays:
                    </span>
                  </div>

                  {/* Included Tests List */}
                  <ul className="space-y-2 mb-8">
                    {pkg.testsIncluded.map((testName, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{testName}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing & Booking Button */}
                <div>
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 mb-6 flex justify-between items-center">
                    <div>
                      <span className="text-slate-400 text-[10px] font-mono line-through block">
                        Original ${pkg.originalPrice}
                      </span>
                      <span className="text-3xl font-mono font-bold text-slate-900">
                        ${pkg.price}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-emerald-600 text-[10px] font-mono font-bold bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-md block w-fit ml-auto">
                        Save ${savings}
                      </span>
                      <span className="text-slate-500 text-[9px] block mt-1 font-mono">
                        Instant Report
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleBook(pkg.name)}
                    className={`w-full py-3.5 rounded-2xl font-mono text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                      pkg.isPopular
                        ? 'bg-brand-600 hover:bg-slate-900 text-white shadow-brand-500/20'
                        : 'bg-slate-900 hover:bg-brand-600 text-white'
                    }`}
                  >
                    <span>Secure Booking</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <div className="text-center mt-3 text-[10px] text-slate-400 font-mono">
                    👥 Ideal for: {pkg.targetAudience}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
