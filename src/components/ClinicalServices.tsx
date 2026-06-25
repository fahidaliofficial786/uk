import React from 'react';
import { motion } from 'motion/react';
import { 
  Droplet, Activity, Compass, TrendingUp, Heart, Cpu, Zap, Layers, 
  Sparkles, Shield, AlertCircle, Eye, Radio, Maximize, Grid, Home, 
  ArrowUpRight, HeartPulse, Waves, Eye as Microscope, HelpCircle
} from 'lucide-react';
import { servicesData } from '../data/medicalData';
import { MedicalService } from '../types';

interface ClinicalServicesProps {
  onSelectService?: (serviceName: string) => void;
  onNavigateToBooking?: () => void;
}

export default function ClinicalServices({
  onSelectService,
  onNavigateToBooking
}: ClinicalServicesProps) {

  // Dynamically map a string name to its respective Lucide icon
  const renderServiceIcon = (iconName: string) => {
    const props = { className: "w-6 h-6 text-cyan-500 group-hover:text-white transition-colors duration-300" };
    switch (iconName) {
      case 'Droplet': return <Droplet {...props} />;
      case 'Activity': return <Activity {...props} />;
      case 'Compass': return <Compass {...props} />;
      case 'TrendingUp': return <TrendingUp {...props} />;
      case 'HeartPulse': return <HeartPulse {...props} />;
      case 'Cpu': return <Cpu {...props} />;
      case 'Zap': return <Zap {...props} />;
      case 'Layers': return <Layers {...props} />;
      case 'Sparkles': return <Sparkles {...props} />;
      case 'Shield': return <Shield {...props} />;
      case 'Heart': return <Heart {...props} />;
      case 'Virus': return <AlertCircle {...props} />; // Mapped for virus representation
      case 'ActivitySquare': return <Activity {...props} />;
      case 'Waves': return <Waves {...props} />;
      case 'Orbit': return <Radio {...props} />;
      case 'Maximize': return <Maximize {...props} />;
      case 'Grid': return <Grid {...props} />;
      case 'Home': return <Home {...props} />;
      default: return <Microscope {...props} />;
    }
  };

  const handleServiceClick = (serviceName: string) => {
    if (onSelectService) {
      onSelectService(serviceName);
    }
    if (onNavigateToBooking) {
      onNavigateToBooking();
    }
  };

  return (
    <section id="clinical-services" className="py-24 bg-slate-950 text-white relative overflow-hidden">
      {/* Visual neon circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 bg-cyan-950/80 border border-cyan-800/50 rounded-full inline-block mb-3">
            CAP-ACCREDITED CORE PROCEDURES
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4 text-white">
            Eighteen Clinical <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Diagnostic Services</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Meticulously processed medical investigations covering standard cellular biochemistry, ultra-sensitive hormonal immunometric assays, and high-definition radiological scans.
          </p>
        </div>

        {/* Services grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, idx) => (
            <motion.div
              key={service.id}
              id={`service-card-${service.id}`}
              className="relative bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/30 rounded-3xl p-6 transition-all duration-300 group hover:bg-slate-900 flex flex-col justify-between backdrop-blur-sm cursor-pointer"
              whileHover={{ y: -5, scale: 1.01 }}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.02 }}
              onClick={() => handleServiceClick(service.name)}
            >
              <div>
                {/* Header of card with icon */}
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-slate-950 rounded-2xl flex items-center justify-center border border-slate-800 group-hover:bg-cyan-500 transition-colors duration-300">
                    {renderServiceIcon(service.iconName)}
                  </div>
                  {service.isPopular && (
                    <span className="px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[9px] font-mono font-bold rounded">
                      CORE SPECIALTY
                    </span>
                  )}
                </div>

                {/* Service Metadata & Description */}
                <h3 className="text-lg font-display font-bold text-slate-100 group-hover:text-cyan-400 transition-colors duration-300 mb-2">
                  {service.name}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Bottom tag / Action trigger */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800/80 text-[10px] font-mono text-slate-500 group-hover:text-cyan-400">
                <span className="uppercase">
                  MODALITY: {service.category}
                </span>
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-300">
                  Select Assay <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
