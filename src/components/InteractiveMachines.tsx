import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Cpu, ShieldAlert, Dna, Eye, RotateCw, GlassWater, Radio, Maximize, Activity, Sparkles, Sliders, ChevronRight, X, Info } from 'lucide-react';
import { LabMachine } from '../types';

// Let's define all 12 requested machines with precise diagnostic specs
const machinesList: LabMachine[] = [
  {
    id: 'm1',
    name: 'Automated Hematology Analyzer',
    type: 'Cellular Flow Cytometry',
    throughput: '120 blood profiles/hour',
    accuracy: '99.98%',
    parameters: ['WBC Differential', 'Platelet Count', 'RBC Morphology', 'Hemoglobin (Hb)'],
    description: 'Employs hydrodynamic focusing and fluorescent laser flow cytometry to count and size cell populations with molecular-level precision.',
    iconName: 'Layers',
    glowColor: '#06b6d4', // Cyan
    techSpec: {
      model: 'HemaPulse X-900',
      manufacturer: 'Sysmex Corporation',
      sensorType: 'Argon-Neon Multi-Angle Laser Flow Scatter',
      processingUnit: 'FPGA Biometric Signal Processor'
    }
  },
  {
    id: 'm2',
    name: 'Biochemistry Analyzer',
    type: 'Photometric & Electrolyte Profiler',
    throughput: '800 chemical tests/hour',
    accuracy: '99.99%',
    parameters: ['Liver Function (LFT)', 'Renal Function (KFT)', 'Serum Proteins', 'Electrolytes'],
    description: 'High-velocity liquid-handler utilizing optical grating spectrophotometry to analyze enzymes and metabolites with nanoliter precision.',
    iconName: 'Cpu',
    glowColor: '#3b82f6', // Blue
    techSpec: {
      model: 'BioCore-800 Pro',
      manufacturer: 'Roche Diagnostics',
      sensorType: 'Holographic Concave Grating Spectrophotometer',
      processingUnit: 'Intel Core i9 Medical-Grade SoC'
    }
  },
  {
    id: 'm3',
    name: 'Immunoassay Analyzer',
    type: 'Chemiluminescence (CLIA)',
    throughput: '240 assays/hour',
    accuracy: '99.95%',
    parameters: ['Thyroid Profiles', 'Hormone Assays', 'Oncology Markers', 'Cardiac Troponin'],
    description: 'A magnetic particle-based light emission system designed to detect exceptionally low-concentration hormones, antigens, and antibodies.',
    iconName: 'ShieldAlert',
    glowColor: '#14b8a6', // Teal
    techSpec: {
      model: 'ImmunoScan i25-CLIA',
      manufacturer: 'Abbott Laboratories',
      sensorType: 'Ultra-Sensitive Silicon Photomultiplier',
      processingUnit: 'NVIDIA Jetson AGX Medical Edge AI'
    }
  },
  {
    id: 'm4',
    name: 'PCR Machine (Real-Time qPCR)',
    type: 'Gene Amplification System',
    throughput: '96 specimens / 40 minutes',
    accuracy: '99.99%',
    parameters: ['Covid PCR', 'Hepatitis Viral Load', 'Oncogene Screening', 'Pathogen DNA'],
    description: 'A rapid thermal cycler with real-time fluorescent optics mapping target gene amplification sequences at high cycles.',
    iconName: 'Dna',
    glowColor: '#6366f1', // Indigo
    techSpec: {
      model: 'GeneForge qPCR-96',
      manufacturer: 'Bio-Rad Inc.',
      sensorType: 'High-Definition Thermally Stabilized CCD Array',
      processingUnit: 'FPGA Sequence Multiplexer'
    }
  },
  {
    id: 'm5',
    name: 'Digital Electron Microscope',
    type: 'Transmission Electron Imaging',
    throughput: 'Continuous Live Video Feed',
    accuracy: '0.1nm Spatial Resolution',
    parameters: ['Cellular Ultrastructures', 'Viral Capsids', 'Bacteria Clusters', 'Pathogens'],
    description: 'Visualizes clinical micro-specimens up to 500,000x with computer-vision assisted cell anomaly segmentation.',
    iconName: 'Eye',
    glowColor: '#10b981', // Emerald
    techSpec: {
      model: 'MicroVision Nano-7E',
      manufacturer: 'Hitachi Medical Systems',
      sensorType: 'Direct Electron Multi-Pixel Detector',
      processingUnit: 'NVIDIA RTX Deep Learning Co-Processor'
    }
  },
  {
    id: 'm6',
    name: 'Centrifuge Machine (Smart Separation)',
    type: 'Automated Thermal Centrifugation',
    throughput: '60 blood tubes/cycle',
    accuracy: 'Acoustic Balancing Auto-Control',
    parameters: ['Blood Plasma Separation', 'Serum Isolation', 'Urinary Sedimentation'],
    description: 'High-speed robotic centrifuge separating cellular and chemical components at up to 16,000 RPM with cold-chain control.',
    iconName: 'RotateCw',
    glowColor: '#f43f5e', // Rose
    techSpec: {
      model: 'SpinMaster-60K',
      manufacturer: 'Eppendorf Medical',
      sensorType: 'Ultrasonic Rotor Imbalance Vector Sensor',
      processingUnit: 'Real-time Vector Motor System'
    }
  },
  {
    id: 'm7',
    name: 'Blood Analyzer',
    type: 'Multi-Channel Electrochemical Profiler',
    throughput: '180 whole-blood gases/hour',
    accuracy: '99.92%',
    parameters: ['Blood pH', 'pO2 & pCO2', 'Lactate levels', 'Bicarbonate (HCO3)'],
    description: 'Provides rapid screening of arterial blood gases and critical care electrolytes through disposable solid-state microsensors.',
    iconName: 'Activity',
    glowColor: '#ef4444', // Red
    techSpec: {
      model: 'HemaStat ABG-5',
      manufacturer: 'Siemens Healthineers',
      sensorType: 'Solid-State Ion Selective Electrode (ISE) Array',
      processingUnit: 'ARM Cortex-M7 Low-Latency Microcontroller'
    }
  },
  {
    id: 'm8',
    name: 'Urine Analyzer',
    type: 'Digital Sediment Cytometry & Strip Photo',
    throughput: '240 sediment profiles/hour',
    accuracy: '99.88%',
    parameters: ['Microalbuminuria', 'Urine Crystals', 'Leukocyte Counts', 'Proteinuria'],
    description: 'Automates clinical urine strip analysis and utilizes high-resolution digital flow microscopy to identify epithelial cells and crystals.',
    iconName: 'GlassWater',
    glowColor: '#f59e0b', // Amber
    techSpec: {
      model: 'UroFlow AI-X1',
      manufacturer: 'Sysmex Diagnostic',
      sensorType: 'Contact Image Sensor (CIS) & Fluid Microscope',
      processingUnit: 'Holographic Urinalysis Neural Core'
    }
  },
  {
    id: 'm9',
    name: '3-Tesla MRI Machine',
    type: 'Superconducting Magnetic Resonance',
    throughput: 'Full Neurological Map - 12 mins',
    accuracy: '0.1mm Tissue Definition',
    parameters: ['Neurovascular Imaging', 'Ligaments & Joints', 'Spinal Cord scans'],
    description: 'Employs liquid-helium cooled superconducting coils to align hydrogen nuclei, capturing unprecedented soft-tissue clarity.',
    iconName: 'Radio',
    glowColor: '#8b5cf6', // Violet
    techSpec: {
      model: 'TeslaScan T3-Horizon',
      manufacturer: 'GE HealthCare',
      sensorType: '64-Channel Ultra-High Density RF Coil Array',
      processingUnit: 'Dual Intel Xeon Scalable AI Servers'
    }
  },
  {
    id: 'm10',
    name: 'CT Scan Machine',
    type: 'Multi-Detector Helical Imaging',
    throughput: 'Full Abdominal scan - 10 seconds',
    accuracy: '0.24mm Isotropic Voxels',
    parameters: ['3D Bone Reconstructions', 'Pulmonary Angiography', 'Internal Trauma'],
    description: 'A rapid, low-radiation 128-slice helical x-ray scanning slip-ring system capable of reconstructing 3D bone and tissue structures.',
    iconName: 'Maximize',
    glowColor: '#ec4899', // Pink
    techSpec: {
      model: 'Helix-128 Helical Scanner',
      manufacturer: 'Toshiba Medical',
      sensorType: 'Stellar High-Dose-Efficiency Digital Detectors',
      processingUnit: 'Graphics-Accelerated 3D Volume Engine'
    }
  },
  {
    id: 'm11',
    name: 'Ultrasound Machine',
    type: 'High-Density 4D Acoustic Doppler',
    throughput: 'Real-Time Tissue Assessment',
    accuracy: 'Sub-millimeter Blood Velocity Tracking',
    parameters: ['Fetal Anomalies', 'Echocardiograms', 'Pelvic Soft Tissue', 'Vascular Flows'],
    description: 'Utilizes wide-band single-crystal transducers and shear-wave elastography to render real-time soft-tissue and cardiovascular velocities.',
    iconName: 'Sparkles',
    glowColor: '#06b6d4', // Light Cyan
    techSpec: {
      model: 'AcoustaWave-4D',
      manufacturer: 'Philips Healthcare',
      sensorType: 'Active-Matrix Single-Crystal Piezoceramic Array',
      processingUnit: 'Broadband Acoustic Beamforming GPU'
    }
  },
  {
    id: 'm12',
    name: 'Digital X-Ray Machine',
    type: 'Direct Digital Radiography (DR)',
    throughput: 'Instant Image Release',
    accuracy: 'Extremely Low Dose Dynamic Range',
    parameters: ['Chest Radiography', 'Orthopedic fractures', 'Dental Panoramic'],
    description: 'Replaces traditional film with amorphous selenium flat-panel detectors, delivering instant medical imaging with 90% less radiation exposure.',
    iconName: 'Sliders',
    glowColor: '#14b8a6', // Teal
    techSpec: {
      model: 'DigiX-DR Premium',
      manufacturer: 'Siemens Medical',
      sensorType: 'Amorphous Selenium (a-Se) Thin-Film Transistor',
      processingUnit: 'Digital Image Enhancer v4 with Auto-Exposure AI'
    }
  }
];

export default function InteractiveMachines() {
  const [selectedMachine, setSelectedMachine] = useState<LabMachine | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Return matching icon dynamically based on name
  const renderIcon = (name: string, color: string) => {
    const props = { className: `w-6 h-6`, style: { color } };
    switch (name) {
      case 'Layers': return <Layers {...props} />;
      case 'Cpu': return <Cpu {...props} />;
      case 'ShieldAlert': return <ShieldAlert {...props} />;
      case 'Dna': return <Dna {...props} />;
      case 'Eye': return <Eye {...props} />;
      case 'RotateCw': return <RotateCw {...props} />;
      case 'Activity': return <Activity {...props} />;
      case 'GlassWater': return <GlassWater {...props} />;
      case 'Radio': return <Radio {...props} />;
      case 'Maximize': return <Maximize {...props} />;
      case 'Sparkles': return <Sparkles {...props} />;
      case 'Sliders': return <Sliders {...props} />;
      default: return <Sliders {...props} />;
    }
  };

  return (
    <section id="laboratory-machines" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Grid Pattern and Glowing Orbs */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-cyan-500/10 rounded-full filter blur-[100px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-blue-500/10 rounded-full filter blur-[100px] animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 bg-cyan-950/80 border border-cyan-800/50 rounded-full inline-block mb-3">
            HOLOGRAPHIC CORE SHOWCASE
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4 text-white">
            State-Of-The-Art <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">3D Laboratory Machinery</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Teztzone operates an international-tier clinical testing environment. Explore our twelve core automated diagnostic machines utilizing state-of-the-art biochemistry, immunology, and imaging diagnostics.
          </p>
        </div>

        {/* 12-Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {machinesList.map((machine, idx) => {
            const isHovered = hoveredId === machine.id;
            return (
              <motion.div
                key={machine.id}
                id={`machine-card-${machine.id}`}
                className="relative bg-slate-950/70 border border-slate-800 rounded-3xl p-6 overflow-hidden hover:border-slate-700 transition-all duration-500 group flex flex-col justify-between backdrop-blur-sm cursor-pointer"
                onMouseEnter={() => setHoveredId(machine.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedMachine(machine)}
                whileHover={{ y: -6, scale: 1.01 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.04 }}
              >
                {/* Neon glow accent background */}
                <div
                  className="absolute -top-12 -right-12 w-24 h-24 rounded-full filter blur-[40px] transition-all duration-500 group-hover:scale-150 opacity-40"
                  style={{ backgroundColor: machine.glowColor }}
                />

                <div>
                  {/* Rotating 3D Visualizer Mock viewport */}
                  <div className="relative w-full h-40 bg-slate-900 rounded-2xl overflow-hidden mb-6 border border-slate-800/80 flex items-center justify-center">
                    {/* Glowing radial background */}
                    <div
                      className="absolute inset-0 bg-radial transition-all duration-500 opacity-20"
                      style={{
                        backgroundImage: `radial-gradient(circle, ${machine.glowColor}40 0%, transparent 70%)`
                      }}
                    />

                    {/* Concentric rotating glowing wireframe simulation */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      {/* Outer Ring */}
                      <div
                        className="absolute border border-dashed rounded-full transition-all duration-1000 ease-linear"
                        style={{
                          width: '120px',
                          height: '120px',
                          borderColor: `${machine.glowColor}25`,
                          transform: isHovered ? 'rotate(180deg) scale(1.1)' : 'rotate(0deg)',
                          animation: 'spin 12s linear infinite'
                        }}
                      />
                      {/* Inner Ring */}
                      <div
                        className="absolute border border-dotted rounded-full"
                        style={{
                          width: '90px',
                          height: '90px',
                          borderColor: `${machine.glowColor}40`,
                          transform: isHovered ? 'rotate(-180deg) scale(0.9)' : 'rotate(0deg)',
                          animation: 'spin 6s linear infinite reverse'
                        }}
                      />
                      {/* Core Node */}
                      <div
                        className="absolute w-12 h-12 rounded-full flex items-center justify-center bg-slate-950 border transition-all duration-500"
                        style={{
                          borderColor: `${machine.glowColor}80`,
                          boxShadow: isHovered ? `0 0 20px ${machine.glowColor}40` : 'none'
                        }}
                      >
                        {renderIcon(machine.iconName, machine.glowColor)}
                      </div>

                      {/* 3D holographic laser scanning effect */}
                      <div
                        className="absolute bottom-2 left-0 right-0 h-0.5 opacity-30 animate-pulse"
                        style={{
                          background: `linear-gradient(to right, transparent, ${machine.glowColor}, transparent)`,
                          top: isHovered ? '25%' : '75%',
                          transition: 'top 1.5s ease-in-out infinite alternate'
                        }}
                      />
                    </div>

                    {/* Sensor stats badge */}
                    <div className="absolute top-3 left-3 px-2 py-0.5 bg-slate-950/80 rounded-md border border-slate-800 text-[9px] font-mono text-slate-400">
                      SYS_MODEL: {machine.techSpec.model.split(' ')[0]}
                    </div>

                    <div className="absolute top-3 right-3 px-2 py-0.5 bg-slate-950/80 rounded-md border border-slate-800 text-[9px] font-mono text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      LIVE
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <div>
                      <h3 className="font-display font-semibold text-lg text-slate-100 group-hover:text-cyan-300 transition-colors duration-300">
                        {machine.name}
                      </h3>
                      <p className="text-slate-400 text-xs font-mono">{machine.type}</p>
                    </div>
                  </div>

                  <p className="text-slate-400 text-xs leading-relaxed mb-4 line-clamp-2">
                    {machine.description}
                  </p>
                </div>

                <div>
                  {/* Basic Specifications Readout */}
                  <div className="grid grid-cols-2 gap-2 bg-slate-900/50 p-3 rounded-xl border border-slate-900/80 mb-4 text-[10px] font-mono">
                    <div>
                      <span className="text-slate-500 block">THROUGHPUT:</span>
                      <span className="text-slate-200">{machine.throughput}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">ACCURACY:</span>
                      <span className="text-emerald-400 font-bold">{machine.accuracy}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-cyan-400 group-hover:text-cyan-300">
                    <span className="flex items-center gap-1 text-[11px]">
                      <Info className="w-3.5 h-3.5" /> Click for Holographic Specs
                    </span>
                    <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modern Glassmorphic Telemetry Information Popup Modal */}
      <AnimatePresence>
        {selectedMachine && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            {/* Backdrop Closer */}
            <motion.div
              className="absolute inset-0 cursor-pointer"
              onClick={() => setSelectedMachine(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Modal Body */}
            <motion.div
              className="relative w-full max-w-2xl bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row"
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            >
              {/* Left Column: Glowing animation core visualization */}
              <div
                className="w-full md:w-5/12 bg-slate-900 p-8 flex flex-col justify-between relative border-r border-slate-800"
                style={{
                  backgroundImage: `radial-gradient(circle at top right, ${selectedMachine.glowColor}15, transparent)`
                }}
              >
                <div>
                  <span className="px-2 py-0.5 bg-slate-950/80 rounded border border-slate-800 text-[8px] font-mono text-slate-400 uppercase tracking-widest block w-fit mb-4">
                    Diagnostics Device
                  </span>
                  <h4 className="text-xl font-display font-bold text-white mb-1">
                    {selectedMachine.name}
                  </h4>
                  <p className="text-slate-400 text-xs font-mono">
                    {selectedMachine.type}
                  </p>
                </div>

                {/* Concentric high-tech glowing 3D wireframe element */}
                <div className="my-8 flex justify-center items-center h-32 relative">
                  <div
                    className="absolute border-2 border-dashed rounded-full animate-spin"
                    style={{
                      width: '120px',
                      height: '120px',
                      borderColor: `${selectedMachine.glowColor}40`,
                      animationDuration: '16s'
                    }}
                  />
                  <div
                    className="absolute border border-dotted rounded-full animate-spin"
                    style={{
                      width: '90px',
                      height: '90px',
                      borderColor: `${selectedMachine.glowColor}60`,
                      animationDuration: '8s',
                      animationDirection: 'reverse'
                    }}
                  />
                  <div
                    className="absolute w-16 h-16 rounded-full flex items-center justify-center bg-slate-950 border"
                    style={{
                      borderColor: selectedMachine.glowColor,
                      boxShadow: `0 0 25px ${selectedMachine.glowColor}50`
                    }}
                  >
                    {renderIcon(selectedMachine.iconName, selectedMachine.glowColor)}
                  </div>
                </div>

                <div className="text-[10px] font-mono text-slate-500">
                  <span>TELEMETRY_LINK: SECURE // 256-BIT</span>
                </div>
              </div>

              {/* Right Column: In-depth metrics, parameters analyzed, manufacturer specifications */}
              <div className="w-full md:w-7/12 p-8 flex flex-col justify-between bg-slate-950">
                <button
                  onClick={() => setSelectedMachine(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-800 p-1.5 rounded-full border border-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="mb-6">
                  <h5 className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-2">
                    Operating Principle
                  </h5>
                  <p className="text-slate-300 text-xs leading-relaxed mb-6">
                    {selectedMachine.description}
                  </p>

                  <h5 className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-2">
                    Parameters Scanned
                  </h5>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {selectedMachine.parameters.map((param, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 bg-slate-900 border border-slate-800 rounded-lg text-[10px] font-mono text-slate-300"
                      >
                        {param}
                      </span>
                    ))}
                  </div>

                  <h5 className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-2">
                    Digital Hardware System
                  </h5>
                  <div className="space-y-2 text-xs font-mono">
                    <div className="flex justify-between py-1 border-b border-slate-900 text-[11px]">
                      <span className="text-slate-500">Device Model:</span>
                      <span className="text-slate-200">{selectedMachine.techSpec.model}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-900 text-[11px]">
                      <span className="text-slate-500">Manufacturer:</span>
                      <span className="text-slate-200">{selectedMachine.techSpec.manufacturer}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-900 text-[11px]">
                      <span className="text-slate-500">Core Sensor Array:</span>
                      <span className="text-slate-200 text-right max-w-[160px] truncate">{selectedMachine.techSpec.sensorType}</span>
                    </div>
                    <div className="flex justify-between py-1 text-[11px]">
                      <span className="text-slate-500">Processing Core:</span>
                      <span className="text-slate-200 text-right max-w-[160px] truncate">{selectedMachine.techSpec.processingUnit}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-1 bg-slate-900/60 p-2.5 rounded-xl border border-slate-900 text-center">
                    <span className="text-slate-500 text-[9px] block">THROUGHPUT</span>
                    <span className="text-slate-200 text-xs font-bold font-mono">{selectedMachine.throughput}</span>
                  </div>
                  <div className="flex-1 bg-slate-900/60 p-2.5 rounded-xl border border-slate-900 text-center">
                    <span className="text-slate-500 text-[9px] block">ACCURACY RATE</span>
                    <span className="text-emerald-400 text-xs font-bold font-mono">{selectedMachine.accuracy}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
