import React, { useState } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import { testimonialsData } from '../data/medicalData';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const current = testimonialsData[activeIndex];

  return (
    <section id="testimonials" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background graphic elements */}
      <div className="absolute top-1/4 left-10 w-48 h-48 bg-brand-100 rounded-full filter blur-[80px]" />
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-cyan-100 rounded-full filter blur-[80px]" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest text-brand-600 bg-brand-50 border border-brand-100 rounded-full inline-block mb-3">
            VERIFIED PATIENT EXPERIENCE
          </span>
          <h2 className="text-4xl font-display font-bold text-slate-900 tracking-tight">
            Client & Clinical <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">Testimonials</span>
          </h2>
        </div>

        {/* Slide Window */}
        <div className="relative">
          {/* Glass Card */}
          <div className="glass p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl flex flex-col md:flex-row gap-8 items-center transition-all duration-500">
            {/* Safe dynamic avatar mockup */}
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center shrink-0 shadow-lg shadow-brand-500/20 text-white font-display text-3xl font-bold uppercase">
              {current.name[4] || current.name[0]}
            </div>

            {/* Content info */}
            <div className="flex-1">
              {/* Quote bubble design icon */}
              <Quote className="w-10 h-10 text-brand-100 mb-4 fill-brand-50 stroke-[1.5]" />

              <p className="text-slate-700 italic text-sm md:text-base leading-relaxed mb-6">
                "{current.feedback}"
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-base">{current.name}</h4>
                  <span className="text-xs text-slate-500 font-mono">{current.role}</span>
                </div>

                {/* Rating & Date */}
                <div className="text-right flex flex-col items-end">
                  <div className="flex items-center gap-0.5 text-amber-500 mb-1">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{current.date}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sliding Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Quick selectors indices */}
            <div className="flex gap-1.5">
              {testimonialsData.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === i ? 'bg-brand-600 w-6' : 'bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Prev/Next buttons */}
            <div className="flex gap-3">
              <button
                onClick={handlePrev}
                className="w-11 h-11 bg-white hover:bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-center text-slate-700 transition-colors shadow-sm cursor-pointer"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-11 h-11 bg-slate-900 hover:bg-brand-600 rounded-xl flex items-center justify-center text-white transition-colors shadow-md cursor-pointer"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
