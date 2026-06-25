import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, Clock, Check, Plus, ShoppingCart, ShieldCheck, HelpCircle } from 'lucide-react';
import { medicalTestsData } from '../data/medicalData';
import { MedicalTest } from '../types';

interface TestPricingTableProps {
  selectedTests?: string[];
  onToggleTest?: (testName: string) => void;
  onNavigateToBooking?: () => void;
}

export default function TestPricingTable({
  selectedTests = [],
  onToggleTest,
  onNavigateToBooking
}: TestPricingTableProps) {
  // Local state as fallback if not bound to parent state
  const [localSelected, setLocalSelected] = useState<string[]>([]);
  const isBound = !!onToggleTest;

  const activeSelected = isBound ? selectedTests : localSelected;

  const handleToggle = (testName: string) => {
    if (isBound && onToggleTest) {
      onToggleTest(testName);
    } else {
      setLocalSelected(prev =>
        prev.includes(testName)
          ? prev.filter(name => name !== testName)
          : [...prev, testName]
      );
    }
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'name' | 'price-asc' | 'price-desc' | 'time'>('name');

  // Extract all categories dynamically for filter tabs
  const categories = useMemo(() => {
    const cats = new Set(medicalTestsData.map(t => t.category));
    return ['All', ...Array.from(cats)];
  }, []);

  // Filter & Search & Sort logic
  const filteredAndSortedTests = useMemo(() => {
    let result = [...medicalTestsData];

    // Search filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        t => t.name.toLowerCase().includes(q) || t.code.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(t => t.category === selectedCategory);
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'time':
          // approximate parse turnaround time
          const hoursA = parseInt(a.turnaroundTime) || 24;
          const hoursB = parseInt(b.turnaroundTime) || 24;
          return hoursA - hoursB;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return result;
  }, [searchQuery, selectedCategory, sortBy]);

  // Total cost calculation for selected tests
  const selectedTotal = useMemo(() => {
    return medicalTestsData
      .filter(t => activeSelected.includes(t.name))
      .reduce((sum, t) => sum + t.price, 0);
  }, [activeSelected]);

  return (
    <section id="test-pricing" className="py-24 bg-white relative">
      <div className="absolute inset-0 bg-radial-gradient(at_top_right,rgba(224,242,254,0.3),transparent_60%) pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest text-brand-600 bg-brand-50 border border-brand-100 rounded-full inline-block mb-3">
            ACCURATE & TRANSPARENT PRICING
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4 text-slate-900">
            Interactive <span className="bg-gradient-to-r from-brand-600 to-accent-cyan bg-clip-text text-transparent">Diagnostic Pricing</span> Index
          </h2>
          <p className="text-slate-600 text-sm md:text-base">
            Select, filter, and search through our CAP-certified diagnostic assays. Build your custom panel and schedule instantly with clear, upfront turnaround estimates.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-3xl p-6 mb-8 shadow-sm flex flex-col lg:flex-row gap-4 items-center justify-between">
          {/* Search Box */}
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by test name, code, or organ category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm transition-all shadow-inner"
            />
          </div>

          {/* Sorter Selector */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-end">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
              <ArrowUpDown className="w-4 h-4 text-brand-500" />
              <span>SORT BY:</span>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-mono text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500/10 cursor-pointer"
            >
              <option value="name">Alphabetical (A-Z)</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="time">Turnaround Time: Fastest First</option>
            </select>
          </div>
        </div>

        {/* Category horizontal scrolling filters */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-thin scrollbar-thumb-slate-200">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/20'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              {cat === 'All' ? '📂 All Assay Categories' : cat}
            </button>
          ))}
        </div>

        {/* Core Pricing Table container */}
        <div className="bg-white border border-slate-100 rounded-3xl shadow-xl overflow-hidden mb-12">
          {/* Scrollable container with sticky header */}
          <div className="overflow-x-auto max-h-[500px]">
            <table className="w-full text-left border-collapse">
              {/* Sticky Table Header */}
              <thead className="sticky top-0 bg-slate-900 text-white z-20 font-mono text-xs tracking-wider uppercase">
                <tr>
                  <th className="py-4.5 px-6 font-semibold">Test Name & Code</th>
                  <th className="py-4.5 px-6 font-semibold hidden md:table-cell">Category</th>
                  <th className="py-4.5 px-6 font-semibold">Turnaround</th>
                  <th className="py-4.5 px-6 font-semibold text-right">Price</th>
                  <th className="py-4.5 px-6 font-semibold text-center">Action</th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-slate-100 text-slate-700 text-sm">
                {filteredAndSortedTests.length > 0 ? (
                  filteredAndSortedTests.map((test) => {
                    const isSelected = activeSelected.includes(test.name);
                    return (
                      <tr
                        key={test.id}
                        className={`hover:bg-slate-50/75 transition-colors duration-200 ${
                          isSelected ? 'bg-brand-50/40' : ''
                        }`}
                      >
                        {/* Test Name & Code */}
                        <td className="py-5 px-6">
                          <div className="flex flex-col gap-1 max-w-sm">
                            <div className="flex items-center gap-2">
                              <span className="font-display font-semibold text-slate-950 text-base">
                                {test.name}
                              </span>
                              {test.isPopular && (
                                <span className="px-2 py-0.5 text-[9px] font-mono font-bold text-cyan-700 bg-cyan-100 rounded">
                                  POPULAR
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] font-mono text-slate-400">
                              {test.code} • {test.category}
                            </span>
                          </div>
                        </td>

                        {/* Category (Hidden on mobile) */}
                        <td className="py-5 px-6 hidden md:table-cell">
                          <span className="px-2.5 py-1 bg-slate-100 rounded-lg text-xs text-slate-600 font-medium">
                            {test.category}
                          </span>
                        </td>

                        {/* Turnaround Time */}
                        <td className="py-5 px-6">
                          <div className="flex items-center gap-1.5 text-xs text-slate-600 font-mono">
                            <Clock className="w-3.5 h-3.5 text-brand-500" />
                            <span>{test.turnaroundTime}</span>
                          </div>
                        </td>

                        {/* Price */}
                        <td className="py-5 px-6 text-right">
                          <span className="font-mono font-bold text-slate-900 text-base">
                            ${test.price}
                          </span>
                        </td>

                        {/* Action Add/Remove Button */}
                        <td className="py-5 px-6 text-center">
                          <button
                            onClick={() => handleToggle(test.name)}
                            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-semibold cursor-pointer transition-all duration-300 flex items-center gap-1 mx-auto ${
                              isSelected
                                ? 'bg-brand-600 text-white shadow shadow-brand-500/20'
                                : 'bg-slate-100 hover:bg-brand-50 hover:text-brand-600 text-slate-600 border border-transparent hover:border-brand-200'
                            }`}
                          >
                            {isSelected ? (
                              <>
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                                Selected
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                Select
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-400 font-mono">
                      No matching diagnostic assays found. Try adjusting your query keywords.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Assay Checkout Drawer Float panel */}
        {activeSelected.length > 0 && (
          <div className="glass shadow-2xl rounded-3xl p-6 border border-brand-100 flex flex-col md:flex-row justify-between items-center gap-6 relative z-30 animate-fade-in">
            {/* Left side cart summary */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-600 flex items-center justify-center text-white shadow-lg shadow-brand-500/30">
                <ShoppingCart className="w-5 h-5 animate-bounce" />
              </div>
              <div>
                <h4 className="font-display font-bold text-slate-900">
                  Custom Panel Builder ({activeSelected.length} {activeSelected.length === 1 ? 'Test' : 'Tests'})
                </h4>
                <div className="flex flex-wrap gap-2 mt-1.5 max-w-xl">
                  {activeSelected.slice(0, 4).map((test, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-brand-50 border border-brand-100 rounded-md text-[10px] font-medium text-brand-700">
                      {test}
                    </span>
                  ))}
                  {activeSelected.length > 4 && (
                    <span className="px-2 py-0.5 bg-slate-100 rounded-md text-[10px] font-mono text-slate-500">
                      +{activeSelected.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Right side checkout button */}
            <div className="flex items-center gap-6 w-full md:w-auto justify-end">
              <div className="text-right">
                <span className="text-xs text-slate-500 font-mono block">ESTIMATED TOTAL</span>
                <span className="text-2xl font-mono font-bold text-slate-900">${selectedTotal}</span>
              </div>

              <button
                onClick={onNavigateToBooking}
                className="px-6 py-3 bg-slate-900 hover:bg-brand-600 text-white font-mono text-xs font-bold rounded-2xl transition-all duration-300 shadow-lg shadow-slate-950/20 cursor-pointer flex items-center gap-2 hover:-translate-y-0.5"
              >
                Book Selected Assay ({activeSelected.length})
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
