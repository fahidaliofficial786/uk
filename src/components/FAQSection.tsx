import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, FileQuestion } from 'lucide-react';
import { faqData } from '../data/medicalData';

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>('q1'); // First one open by default

  const toggleFAQ = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <section id="frequently-asked-questions" className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full inline-block mb-3">
            TECHNICAL DOCUMENTATION
          </span>
          <h2 className="text-4xl font-display font-bold text-slate-900 tracking-tight">
            Frequently Asked <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-slate-500 text-sm mt-3">
            Search answers regarding diagnostic fasting, report delivery schedules, home sample collections, and quality accreditors.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqData.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-brand-500 bg-brand-50/20 shadow-lg shadow-brand-500/5'
                    : 'border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                {/* Header */}
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full text-left p-6 flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      isOpen ? 'bg-brand-600 text-white' : 'bg-white border text-slate-400'
                    }`}>
                      <HelpCircle className="w-4.5 h-4.5" />
                    </div>
                    <span className="font-display font-semibold text-slate-900 text-sm md:text-base">
                      {item.question}
                    </span>
                  </div>

                  <div className="shrink-0 text-slate-400">
                    {isOpen ? <ChevronUp className="w-5 h-5 text-brand-600" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                {/* Animated Body */}
                <div
                  className={`transition-all duration-500 ease-in-out ${
                    isOpen ? 'max-h-80 border-t border-slate-200/50' : 'max-h-0'
                  }`}
                >
                  <div className="p-6 text-slate-600 text-xs md:text-sm leading-relaxed bg-white">
                    <p className="mb-4">{item.answer}</p>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-mono text-slate-500">
                        Category: {item.category}
                      </span>
                      <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-mono text-slate-500">
                        DocID: FAQ-{item.id.toUpperCase()}
                      </span>
                    </div>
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
