import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Clock, ShieldAlert, HeartPulse, Check, User, Calendar, Syringe, Plus, X, Search, Bookmark, CheckCircle, Smartphone } from 'lucide-react';
import { medicalTestsData, healthPackagesData } from '../data/medicalData';
import { AppointmentData } from '../types';

interface ContactSectionProps {
  selectedTests: string[];
  selectedPackages: string[];
  onToggleTest: (testName: string) => void;
  onTogglePackage: (packageName: string) => void;
  onClearBookingCart: () => void;
}

export default function ContactSection({
  selectedTests,
  selectedPackages,
  onToggleTest,
  onTogglePackage,
  onClearBookingCart
}: ContactSectionProps) {
  // Form input states
  const [formData, setFormData] = useState<AppointmentData>({
    fullName: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    selectedTests: [],
    selectedPackages: [],
    homeSampleCollection: false,
    address: '',
    additionalNotes: ''
  });

  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<boolean>(false);
  const [testSearch, setTestSearch] = useState('');
  const [showTestDropdown, setShowTestDropdown] = useState(false);

  // Filtered tests for inside-the-form search dropdown
  const searchedTests = useMemo(() => {
    if (testSearch.trim() === '') return medicalTestsData.slice(0, 5);
    return medicalTestsData.filter(t => 
      t.name.toLowerCase().includes(testSearch.toLowerCase()) || 
      t.code.toLowerCase().includes(testSearch.toLowerCase())
    );
  }, [testSearch]);

  // Calculate real-time dynamic total price
  const totalPricing = useMemo(() => {
    const testSum = medicalTestsData
      .filter(t => selectedTests.includes(t.name))
      .reduce((sum, t) => sum + t.price, 0);

    const pkgSum = healthPackagesData
      .filter(p => selectedPackages.includes(p.name))
      .reduce((sum, p) => sum + p.price, 0);

    const homeCharge = formData.homeSampleCollection ? 150 : 0; // standard cold-chain phlebotomy fee

    return testSum + pkgSum + homeCharge;
  }, [selectedTests, selectedPackages, formData.homeSampleCollection]);

  // Handle submit action
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Basic validation
    if (!formData.fullName.trim()) return setFormError('Please provide your full legal name.');
    if (!formData.email.trim() || !formData.email.includes('@')) return setFormError('Please enter a valid electronic mail address.');
    if (!formData.phone.trim() || formData.phone.length < 8) return setFormError('Please enter a valid contact phone number.');
    if (!formData.preferredDate) return setFormError('Please select your preferred diagnostic appointment date.');
    if (!formData.preferredTime) return setFormError('Please select a preferred sample collection hour.');
    
    if (selectedTests.length === 0 && selectedPackages.length === 0) {
      return setFormError('Please select at least one clinical assay or health screening package.');
    }

    if (formData.homeSampleCollection && !formData.address?.trim()) {
      return setFormError('Please provide your physical residence address for sterile home phlebotomy collection.');
    }

    // Success flow trigger
    setFormSuccess(true);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      preferredDate: '',
      preferredTime: '',
      selectedTests: [],
      selectedPackages: [],
      homeSampleCollection: false,
      address: '',
      additionalNotes: ''
    });
    onClearBookingCart();
    setFormSuccess(false);
    setFormError(null);
  };

  return (
    <section id="contact-booking" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Dynamic light gradient sphere */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-50 rounded-full filter blur-[150px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full inline-block mb-3">
            SECURE SCHEDULING PORTAL
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-slate-900 mb-4">
            Schedule Your <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">Diagnostic Session</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base">
            Complete your health registry details below to instantly secure your diagnostic booking. Fully customizable for sterile in-clinic tests or cold-chain home sample collections.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Interactive Appointment Booking Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-3xl p-6 md:p-10 shadow-xl">
            <AnimatePresence mode="wait">
              {!formSuccess ? (
                <motion.form 
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-display font-bold text-slate-900 mb-6 pb-3 border-b border-slate-100 flex items-center gap-2">
                    <HeartPulse className="w-5 h-5 text-brand-600" />
                    Clinical Appointment Details
                  </h3>

                  {formError && (
                    <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3 text-rose-800 text-xs font-mono leading-relaxed">
                      <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* Form fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div>
                      <label className="text-xs font-mono font-bold text-slate-600 uppercase tracking-wider block mb-2">
                        Full Legal Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4.5 h-4.5" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. Johnathan Doe"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 text-sm"
                        />
                      </div>
                    </div>

                    {/* Email address */}
                    <div>
                      <label className="text-xs font-mono font-bold text-slate-600 uppercase tracking-wider block mb-2">
                        Electronic Mail
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4.5 h-4.5" />
                        <input
                          type="email"
                          required
                          placeholder="e.g. john@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 text-sm"
                        />
                      </div>
                    </div>

                    {/* Phone number */}
                    <div>
                      <label className="text-xs font-mono font-bold text-slate-600 uppercase tracking-wider block mb-2">
                        Mobile Number
                      </label>
                      <div className="relative">
                        <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4.5 h-4.5" />
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +1 555-019-2834"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 text-sm"
                        />
                      </div>
                    </div>

                    {/* Preferred Date */}
                    <div>
                      <label className="text-xs font-mono font-bold text-slate-600 uppercase tracking-wider block mb-2">
                        Preferred Date
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4.5 h-4.5" />
                        <input
                          type="date"
                          required
                          value={formData.preferredDate}
                          onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                          className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 text-sm"
                        />
                      </div>
                    </div>

                    {/* Preferred Time Hour */}
                    <div>
                      <label className="text-xs font-mono font-bold text-slate-600 uppercase tracking-wider block mb-2">
                        Preferred Hour
                      </label>
                      <select
                        required
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 text-sm cursor-pointer"
                      >
                        <option value="">Select hour slot</option>
                        <option value="07:00 AM - 09:00 AM">07:00 AM - 09:00 AM (Fasting Preferred)</option>
                        <option value="09:00 AM - 11:00 AM">09:00 AM - 11:00 AM (Routine Panels)</option>
                        <option value="11:00 AM - 01:00 PM">11:00 AM - 01:00 PM</option>
                        <option value="02:00 PM - 04:00 PM">02:00 PM - 04:00 PM</option>
                        <option value="04:00 PM - 06:00 PM">04:00 PM - 06:00 PM (Emergency scans only)</option>
                      </select>
                    </div>

                    {/* Home collection checkmark */}
                    <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                      <input
                        type="checkbox"
                        id="homePhlebCheck"
                        checked={formData.homeSampleCollection}
                        onChange={(e) => setFormData({ ...formData, homeSampleCollection: e.target.checked })}
                        className="w-5 h-5 rounded accent-brand-600 border-slate-300 focus:ring-brand-500 cursor-pointer"
                      />
                      <label htmlFor="homePhlebCheck" className="text-xs font-mono text-slate-700 cursor-pointer">
                        Request Home Sample Collection <span className="text-emerald-600 font-bold">+$150 Fee</span>
                      </label>
                    </div>
                  </div>

                  {/* Conditionally Rendered Residential Address */}
                  <AnimatePresence>
                    {formData.homeSampleCollection && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <label className="text-xs font-mono font-bold text-slate-600 uppercase tracking-wider block mb-2">
                          Sterile Phlebotomy Collection Address
                        </label>
                        <textarea
                          rows={3}
                          placeholder="Please provide your full apartment, building, street, and postal coordinates for safe cold-chain transit."
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 text-sm"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Dynamic selection tray display */}
                  <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl">
                    <h4 className="text-xs font-mono font-bold text-slate-600 uppercase tracking-wider mb-3">
                      Active Booking Selection Summary
                    </h4>

                    {selectedTests.length === 0 && selectedPackages.length === 0 ? (
                      <div className="text-xs text-slate-500 italic py-2">
                        No assays selected yet. Use the Search Dropdown below or select assays in the Pricing Index section above.
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-32 overflow-y-auto mb-4 scrollbar-thin">
                        {/* Display packages */}
                        {selectedPackages.map((pkg, i) => (
                          <div key={i} className="flex justify-between items-center bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-xs">
                            <span className="font-medium text-slate-800">📦 {pkg} (Wellness Suite)</span>
                            <button 
                              type="button" 
                              onClick={() => onTogglePackage(pkg)}
                              className="text-slate-400 hover:text-rose-500 p-0.5 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                        {/* Display tests */}
                        {selectedTests.map((test, i) => (
                          <div key={i} className="flex justify-between items-center bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-xs">
                            <span className="font-medium text-slate-800">🔬 {test}</span>
                            <button 
                              type="button" 
                              onClick={() => onToggleTest(test)}
                              className="text-slate-400 hover:text-rose-500 p-0.5 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Inline Quick-Add Search Dropdown */}
                    <div className="relative mt-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                          type="text"
                          placeholder="Quick add more clinical tests..."
                          value={testSearch}
                          onFocus={() => setShowTestDropdown(true)}
                          onChange={(e) => setTestSearch(e.target.value)}
                          className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs placeholder-slate-400 focus:outline-none"
                        />
                      </div>

                      {/* Dropdown items */}
                      <AnimatePresence>
                        {showTestDropdown && (
                          <>
                            {/* Backdrop click closer */}
                            <div className="fixed inset-0 z-10" onClick={() => setShowTestDropdown(false)} />
                            <motion.div 
                              className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl max-h-48 overflow-y-auto z-20 divide-y divide-slate-100"
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 5 }}
                            >
                              {searchedTests.map((test) => {
                                const isSel = selectedTests.includes(test.name);
                                return (
                                  <button
                                    key={test.id}
                                    type="button"
                                    onClick={() => {
                                      onToggleTest(test.name);
                                      setTestSearch('');
                                      setShowTestDropdown(false);
                                    }}
                                    className="w-full text-left px-4 py-2.5 hover:bg-slate-50 text-xs flex justify-between items-center cursor-pointer"
                                  >
                                    <div>
                                      <span className="font-semibold text-slate-900 block">{test.name}</span>
                                      <span className="text-[10px] text-slate-400 font-mono">{test.code} • ${test.price}</span>
                                    </div>
                                    <span className="font-mono font-bold text-brand-600">
                                      {isSel ? '✓ Added' : '+ Add'}
                                    </span>
                                  </button>
                                );
                              })}
                            </motion.div>
                          </>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Total pricing calculation block */}
                  <div className="bg-slate-900 text-white rounded-2xl p-6 flex justify-between items-center border border-slate-800">
                    <div>
                      <span className="text-slate-400 text-[10px] font-mono block uppercase">
                        Dynamic Cart Calculation
                      </span>
                      <span className="text-xs text-slate-300 font-mono">
                        Includes testing, pathologist signature & digital dispatch
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block font-mono">ESTIMATED SUMMARY</span>
                      <span className="text-2xl font-mono font-bold text-cyan-400">${totalPricing}</span>
                    </div>
                  </div>

                  {/* Submission note & Button */}
                  <div className="pt-4 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <span className="text-[11px] text-slate-400 leading-relaxed font-mono text-center md:text-left max-w-sm">
                      🔒 Teztzone maintains HIPAA and GDPR guidelines. Your clinical assays and medical records remain fully encrypted.
                    </span>
                    <button
                      type="submit"
                      className="px-8 py-4 bg-brand-600 hover:bg-slate-900 text-white font-mono text-xs font-bold rounded-2xl transition-all duration-300 shadow-lg shadow-brand-500/20 cursor-pointer hover:-translate-y-0.5 whitespace-nowrap"
                    >
                      Process Diagnostic Booking
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                    <CheckCircle className="w-10 h-10 stroke-[2.5]" />
                  </div>

                  <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">
                    Booking Successfully Registered
                  </h3>
                  <p className="text-slate-500 text-sm max-w-md mx-auto mb-8 leading-relaxed">
                    Thank you, {formData.fullName}. Your diagnostic appointment has been secured on our main CAP-verified medical server. A cold-chain coordinator will contact you via WhatsApp or Email shortly.
                  </p>

                  {/* Detailed receipt card */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left max-w-md mx-auto mb-8 font-mono text-xs space-y-3">
                    <div className="flex justify-between border-b border-slate-200 pb-2 text-slate-400">
                      <span>PARAMETER</span>
                      <span>RECORD VALUE</span>
                    </div>
                    <div className="flex justify-between text-slate-800">
                      <span>PATIENT NAME:</span>
                      <span className="font-bold">{formData.fullName}</span>
                    </div>
                    <div className="flex justify-between text-slate-800">
                      <span>REGISTRY ID:</span>
                      <span className="font-bold text-brand-600">TZ-{Math.floor(Math.random()*90000+10000)}</span>
                    </div>
                    <div className="flex justify-between text-slate-800">
                      <span>PREFERRED DATE:</span>
                      <span className="font-bold">{formData.preferredDate}</span>
                    </div>
                    <div className="flex justify-between text-slate-800">
                      <span>SESSION HOUR:</span>
                      <span className="font-bold">{formData.preferredTime.split(' ')[0]} {formData.preferredTime.split(' ')[1]}</span>
                    </div>
                    <div className="flex justify-between text-slate-800">
                      <span>SAMPLE MODE:</span>
                      <span className="font-bold text-emerald-600">
                        {formData.homeSampleCollection ? '🏠 Sterile Home Phleb' : '🏢 In-Clinic Core'}
                      </span>
                    </div>
                    <div className="border-t border-slate-200 pt-2 flex justify-between text-base font-bold text-slate-900">
                      <span>TOTAL CHARGED:</span>
                      <span>${totalPricing}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="px-6 py-3 bg-slate-900 hover:bg-brand-600 text-white font-mono text-xs font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    Schedule Another Test
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Contact details & Google map placeholder */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            {/* Contact details card */}
            <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-brand-500/10 rounded-full filter blur-[50px] pointer-events-none" />

              <h3 className="text-lg font-display font-bold text-white mb-6 flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-cyan-400" />
                Teztzone Clinical Core
              </h3>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center shrink-0 border border-slate-700">
                    <Phone className="w-4.5 h-4.5 text-cyan-400" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono block">COMMUNICATIONS CENTRE</span>
                    <a href="tel:+15558932832" className="text-slate-200 font-mono font-bold text-sm hover:text-cyan-400 transition-colors">
                      +1 (555) 893-2832
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center shrink-0 border border-slate-700">
                    <Mail className="w-4.5 h-4.5 text-cyan-400" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono block">ELECTRONIC ASSISTANCE</span>
                    <a href="mailto:support@teztzone.com" className="text-slate-200 font-mono font-bold text-sm hover:text-cyan-400 transition-colors">
                      support@teztzone.com
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center shrink-0 border border-slate-700">
                    <MapPin className="w-4.5 h-4.5 text-cyan-400" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono block">PHYSICAL LABORATORY HEADQUARTERS</span>
                    <p className="text-slate-300 text-xs font-mono leading-relaxed">
                      Suite 400, Biotech Innovation Park, San Francisco, CA 94107
                    </p>
                  </div>
                </div>

                {/* Working hours */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center shrink-0 border border-slate-700">
                    <Clock className="w-4.5 h-4.5 text-cyan-400" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono block">REGULAR WORKING HOURS</span>
                    <p className="text-slate-300 text-xs font-mono">
                      Monday - Saturday: 06:30 AM - 09:30 PM
                    </p>
                    <p className="text-slate-300 text-xs font-mono">
                      Sunday: 07:00 AM - 01:00 PM (Home Phleb only)
                    </p>
                  </div>
                </div>

                {/* Emergency contact */}
                <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                  <div>
                    <span className="text-[9px] text-rose-400 font-mono font-bold block uppercase tracking-wider">
                      🚨 EMERGENCY TRAUMA CONTACT
                    </span>
                    <span className="text-slate-300 text-xs font-mono font-bold block">
                      Rapid dispatch response available 24/7
                    </span>
                  </div>
                  <a href="tel:911" className="px-3.5 py-1.5 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs font-mono font-bold hover:bg-rose-500 hover:text-white transition-all">
                    CALL 911
                  </a>
                </div>
              </div>
            </div>

            {/* Google map placeholder */}
            <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-md flex-1 min-h-[220px] flex flex-col justify-between p-1">
              {/* Fake aesthetic scientific map representation */}
              <div className="relative w-full h-full bg-slate-100 flex-1 flex items-center justify-center overflow-hidden rounded-2xl group">
                {/* Background blueprint layout */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(14,165,233,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(14,165,233,0.06)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-70" />
                
                {/* Circular scanner rings for the fake biotech coordinates */}
                <div className="absolute w-40 h-40 border border-dashed border-brand-500/20 rounded-full animate-ping pointer-events-none" style={{ animationDuration: '4s' }} />
                <div className="absolute w-24 h-24 border border-dashed border-brand-500/30 rounded-full pointer-events-none" />

                {/* Center marker */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-brand-600 border-4 border-white text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <span className="mt-2.5 px-3 py-1 bg-slate-900 text-white rounded-full text-[10px] font-mono tracking-wide font-bold shadow-lg">
                    TEZTZONE CLINICAL HQ
                  </span>
                  <span className="text-[8px] text-slate-400 font-mono mt-1">37.7749° N, 122.4194° W</span>
                </div>

                <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-white/80 backdrop-blur-sm rounded border text-[8px] font-mono text-slate-500">
                  Google Map Core Integrated
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
