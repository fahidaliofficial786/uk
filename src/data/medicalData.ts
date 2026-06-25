import { MedicalService, LabMachine, MedicalTest, HealthPackage, Testimonial, FAQItem } from '../types';

export const servicesData: MedicalService[] = [
  {
    id: 's1',
    name: 'Blood Analysis',
    description: 'Comprehensive profiling of cellular, metabolic, and immunology factors with advanced robotic state tracking.',
    iconName: 'Droplet',
    category: 'clinical',
    isPopular: true
  },
  {
    id: 's2',
    name: 'Urine Screening',
    description: 'Physical, chemical, and microscopic examination utilizing AI automated cytometry for rapid anomaly detection.',
    iconName: 'Activity',
    category: 'clinical'
  },
  {
    id: 's3',
    name: 'Hormone Profiles',
    description: 'Precision endocrine profiling mapping thyroid, adrenal, reproductive, and metabolic regulators.',
    iconName: 'Compass',
    category: 'clinical',
    isPopular: true
  },
  {
    id: 's4',
    name: 'Diabetes Panels',
    description: 'Continuous metabolic tracking covering HbA1c, fasting insulin levels, and glycemic index mapping.',
    iconName: 'TrendingUp',
    category: 'clinical'
  },
  {
    id: 's5',
    name: 'Liver Function (LFT)',
    description: 'Deep metabolic screening evaluating enzymes, serum proteins, and cellular breakdown metrics.',
    iconName: 'HeartPulse',
    category: 'clinical'
  },
  {
    id: 's6',
    name: 'Kidney Profile (KFT)',
    description: 'Glomerular filtration assessment checking electrolyte balance, urea nitrogen, and serum creatinine levels.',
    iconName: 'Cpu',
    category: 'clinical'
  },
  {
    id: 's7',
    name: 'Thyroid Panel',
    description: 'High-sensitivity testing for T3, T4, and ultra-sensitive TSH to monitor systemic endocrine balance.',
    iconName: 'Zap',
    category: 'clinical',
    isPopular: true
  },
  {
    id: 's8',
    name: 'Vitamin & Nutrient Assessment',
    description: 'Comprehensive assays checking Vitamin D3, B12, iron, and key trace elemental balances.',
    iconName: 'Layers',
    category: 'clinical'
  },
  {
    id: 's9',
    name: 'Pregnancy Assays',
    description: 'Ultra-sensitive beta-hCG diagnostics with precise gestational dating and biochemical markers.',
    iconName: 'Sparkles',
    category: 'clinical'
  },
  {
    id: 's10',
    name: 'Allergy Screening',
    description: 'Multiplex IgE testing mapping environmental, respiratory, and structural food allergen responses.',
    iconName: 'Shield',
    category: 'clinical'
  },
  {
    id: 's11',
    name: 'Cardiac Risk Biomarkers',
    description: 'High-sensitivity Troponin, hs-CRP, and NT-proBNP assays for micro-cardiovascular stress signaling.',
    iconName: 'Heart',
    category: 'clinical',
    isPopular: true
  },
  {
    id: 's12',
    name: 'Covid PCR & Immunology',
    description: 'Gold-standard real-time RT-PCR testing with precise gene sequence identification and active antibody mapping.',
    iconName: 'Virus',
    category: 'clinical'
  },
  {
    id: 's13',
    name: 'Electrocardiogram (ECG)',
    description: 'High-density 12-lead electrical heart mapping with computerized waveform parsing and cardiologist review.',
    iconName: 'ActivitySquare',
    category: 'imaging'
  },
  {
    id: 's14',
    name: 'Diagnostic Ultrasound',
    description: 'High-frequency 4D acoustic wave scanning for vascular, abdominal, and soft tissue structural evaluation.',
    iconName: 'Waves',
    category: 'imaging'
  },
  {
    id: 's15',
    name: 'Magnetic Resonance (MRI)',
    description: 'Full-body 3-Tesla electromagnetic scanning offering unmatched neurovascular and joint tissue resolution.',
    iconName: 'Orbit',
    category: 'imaging',
    isPopular: true
  },
  {
    id: 's16',
    name: 'Computed Tomography (CT)',
    description: 'Ultra-low radiation multi-detector helical CT scans for high-definition 3D internal structural imaging.',
    iconName: 'Maximize',
    category: 'imaging'
  },
  {
    id: 's17',
    name: 'Digital Radiography (X-Ray)',
    description: 'Fully digitized bone and chest imaging providing sub-millimeter anatomical detail with minimal exposure.',
    iconName: 'Grid',
    category: 'imaging'
  },
  {
    id: 's18',
    name: 'Home Sample Collection',
    description: 'Fully sterile mobile phlebotomy unit visiting your home, equipped with cold-chain transport cells.',
    iconName: 'Home',
    category: 'specialized',
    isPopular: true
  }
];

export const labMachinesData: LabMachine[] = [
  {
    id: 'm1',
    name: 'Automated Hematology Analyzer',
    type: 'Cellular Flow Cytometry',
    throughput: '120 samples / hour',
    accuracy: '99.96%',
    parameters: ['CBC', 'WBC Differential', 'Platelet Clumping', 'RBC Morphology'],
    description: 'Equipped with hydrodynamic focusing and multi-angle laser scatter systems to detect complex cell variations instantly.',
    iconName: 'Layers',
    glowColor: 'cyan',
    techSpec: {
      model: 'HemaPulse X-900',
      manufacturer: 'Sysmex Medical Systems',
      sensorType: 'Fluorescent Flow Cytometry Sensor',
      processingUnit: 'ARM Cortex Dual-Core Signal Processor'
    }
  },
  {
    id: 'm2',
    name: 'Biochemistry Analyzer',
    type: 'Photometric & ISE Profiler',
    throughput: '800 tests / hour',
    accuracy: '99.98%',
    parameters: ['Glucose', 'Lipids', 'Renal Panel', 'Liver Proteins'],
    description: 'High-speed automated diagnostic core executing chemical profiling with micro-pipetting accuracy to the nanoliter level.',
    iconName: 'Workflow',
    glowColor: 'blue',
    techSpec: {
      model: 'BioCore 800-Ultra',
      manufacturer: 'Roche Diagnostics',
      sensorType: 'Grating Monochromator & Photodiode Array',
      processingUnit: 'Intel Xeon Embedded Real-Time Core'
    }
  },
  {
    id: 'm3',
    name: 'Immunoassay Analyzer',
    type: 'Chemiluminescence (CLIA)',
    throughput: '240 assays / hour',
    accuracy: '99.95%',
    parameters: ['Hormones', 'Cardiac Biomarkers', 'Oncology Markers'],
    description: 'Utilizes magnetic particle-based chemiluminescence technology for detection of low-concentration hormonal signals.',
    iconName: 'ShieldAlert',
    glowColor: 'teal',
    techSpec: {
      model: 'ImmunoScan i20',
      manufacturer: 'Abbott Healthcare',
      sensorType: 'Ultra-Sensitive Photomultiplier Tube',
      processingUnit: 'TensorFlow-optimized Edge TPU'
    }
  },
  {
    id: 'm4',
    name: 'RT-PCR Machine',
    type: 'Gene Amplification System',
    throughput: '96 wells / 45 mins',
    accuracy: '99.99%',
    parameters: ['Covid-19 DNA/RNA', 'Hepatitis Viral Load', 'Genetic Mutations'],
    description: 'Advanced thermal cycler with absolute quantification, tracking genomic sequences via custom fluorescent probes.',
    iconName: 'Dna',
    glowColor: 'indigo',
    techSpec: {
      model: 'GeneForge qPCR-96',
      manufacturer: 'Bio-Rad Laboratories',
      sensorType: 'High-Resolution Cooled CCD Camera System',
      processingUnit: 'FPGA-Based Rapid Amplification Analyzer'
    }
  },
  {
    id: 'm5',
    name: 'Digital Electron Microscope',
    type: 'High-Definition Transmission',
    throughput: 'Continuous Digital Feed',
    accuracy: 'Sub-nanometer resolution',
    parameters: ['Blood Pathogens', 'Cellular Ultrastructures', 'Viral Capsids'],
    description: 'Magnifies clinical specimens up to 500,000x with real-time AI-assisted object categorization.',
    iconName: 'Eye',
    glowColor: 'emerald',
    techSpec: {
      model: 'MicroVision Nano-7',
      manufacturer: 'Hitachi Medical',
      sensorType: 'Direct Electron Detector with active pixel sensor',
      processingUnit: 'NVIDIA Jetson AGX Orin Medical AI'
    }
  },
  {
    id: 'm6',
    name: 'High-Speed Intelligent Centrifuge',
    type: 'Automated Decapping & Separation',
    throughput: '60 tubes / batch',
    accuracy: 'Unbalanced load auto-recovery',
    parameters: ['Serum Separation', 'Plasma Isolation', 'Cell Concentration'],
    description: 'Precision thermal centrifuge separating biological components at up to 15,000 RPM with robotic loading arms.',
    iconName: 'RotateCw',
    glowColor: 'rose',
    techSpec: {
      model: 'SpinMaster-6K',
      manufacturer: 'Eppendorf Group',
      sensorType: 'Acoustic Imbalance Detection Array',
      processingUnit: 'STM32 Real-Time Motor Controller'
    }
  },
  {
    id: 'm7',
    name: 'Clinical Urine Analyzer',
    type: 'Reflectance Photometry & Cytometry',
    throughput: '240 sediment strips / hour',
    accuracy: '99.85%',
    parameters: ['Urine Sediment', 'Proteinuria', 'Microalbumin', 'Casts'],
    description: 'Dual-module system scanning urinalysis test strips while simultaneously mapping urinary sediment using digital flow imaging.',
    iconName: 'GlassWater',
    glowColor: 'amber',
    techSpec: {
      model: 'UroFlow-AI',
      manufacturer: 'Siemens Healthineers',
      sensorType: '10-Wavelength Contact Image Sensor',
      processingUnit: 'Dual ARM Cortex-M7 Processors'
    }
  },
  {
    id: 'm8',
    name: '3-Tesla MRI Machine',
    type: 'Superconducting Magnetic Resonance',
    throughput: 'Full Brain Scan - 15 mins',
    accuracy: '0.1mm Spatial Resolution',
    parameters: ['Neuro-anatomy', 'Joint Cartilage', 'Vascular Angiography'],
    description: 'High-fidelity non-ionizing imaging scanner creating high-contrast anatomical maps through nitrogen-cooled superconducting coils.',
    iconName: 'Radio',
    glowColor: 'violet',
    techSpec: {
      model: 'TeslaScan T3',
      manufacturer: 'GE HealthCare',
      sensorType: '64-Channel Phase Array Coil System',
      processingUnit: 'Dual-Node Xeon workstations with CUDA acceleration'
    }
  }
];

export const medicalTestsData: MedicalTest[] = [
  {
    id: 't1',
    name: 'Complete Blood Count (CBC)',
    code: 'TEST-CBC-100',
    category: 'Hematology',
    price: 350,
    turnaroundTime: '4 Hours',
    description: 'Full quantification of red blood cells, white blood cells, platelets, hemoglobin, hematocrit, and immune cell differential counts.',
    preparations: ['Fasting is not mandatory, but recommended.', 'Inform lab if on blood-thinners.'],
    isPopular: true
  },
  {
    id: 't2',
    name: 'Fasting Blood Sugar (FBS)',
    code: 'TEST-FBS-101',
    category: 'Diabetology',
    price: 120,
    turnaroundTime: '2 Hours',
    description: 'Measures circulating glucose levels to identify hypoglycemia, prediabetes, or active type 1 and type 2 diabetes mellitus.',
    preparations: ['Strict fasting of 8-12 hours required.', 'Water is permitted in small amounts.'],
    isPopular: true
  },
  {
    id: 't3',
    name: 'Glycated Hemoglobin (HbA1c)',
    code: 'TEST-HBA1C-102',
    category: 'Diabetology',
    price: 450,
    turnaroundTime: '4 Hours',
    description: 'Reflects average blood sugar exposure over the preceding 90 days by calculating the percentage of glycosylated hemoglobin molecules.',
    preparations: ['No fasting required.', 'Can be performed at any time of day.'],
    isPopular: true
  },
  {
    id: 't4',
    name: 'Lipid Profile (Cholesterol Panel)',
    code: 'TEST-LIPID-103',
    category: 'Cardiology',
    price: 650,
    turnaroundTime: '6 Hours',
    description: 'Evaluates total cholesterol, LDL (bad cholesterol), HDL (good cholesterol), VLDL, and triglycerides to establish cardiovascular health metrics.',
    preparations: ['Strict fasting of 10-12 hours is mandatory.', 'Avoid alcohol consumption for 24 hours prior.'],
    isPopular: true
  },
  {
    id: 't5',
    name: 'Liver Function Test (LFT)',
    code: 'TEST-LFT-104',
    category: 'Hepatology',
    price: 800,
    turnaroundTime: '6 Hours',
    description: 'Assesses total bilirubin, SGOT (AST), SGPT (ALT), alkaline phosphatase, serum albumin, and total proteins to evaluate liver filtration.',
    preparations: ['Fasting of 8 hours recommended.', 'Avoid taking enzyme-inducing medications.'],
    isPopular: true
  },
  {
    id: 't6',
    name: 'Kidney Function Test (KFT)',
    code: 'TEST-KFT-105',
    category: 'Nephrology',
    price: 750,
    turnaroundTime: '6 Hours',
    description: 'Measures Blood Urea Nitrogen (BUN), Serum Creatinine, Uric Acid, and serum electrolytes (sodium, potassium, chloride).',
    preparations: ['Fasting of 8 hours is preferred.', 'Avoid high protein diet 24 hours before.'],
    isPopular: true
  },
  {
    id: 't7',
    name: 'Vitamin D3 (25-Hydroxy)',
    code: 'TEST-VITD-106',
    category: 'Nutritional',
    price: 1200,
    turnaroundTime: '12 Hours',
    description: 'Evaluates the active serum levels of Vitamin D3, essential for skeletal health, bone density, and immune regulation.',
    preparations: ['Fasting is not required.', 'Discontinue vitamin supplements for 48 hours prior if approved.'],
    isPopular: true
  },
  {
    id: 't8',
    name: 'Vitamin B12 Assays',
    code: 'TEST-VITB-107',
    category: 'Nutritional',
    price: 950,
    turnaroundTime: '12 Hours',
    description: 'Measures active cobalamin levels to screen for megaloblastic anemia and peripheral neuropathic symptoms.',
    preparations: ['Fasting of 8 hours is recommended.'],
    isPopular: true
  },
  {
    id: 't9',
    name: 'Thyroid Profile (T3, T4, ultra-TSH)',
    code: 'TEST-THY-108',
    category: 'Endocrinology',
    price: 550,
    turnaroundTime: '6 Hours',
    description: 'Measures total Triiodothyronine (T3), Thyroxine (T4), and Thyroid Stimulating Hormone (TSH) to diagnose metabolic thyroid anomalies.',
    preparations: ['Fasting is not mandatory, but morning collection is highly preferred.', 'Delay thyroid pills until after test.'],
    isPopular: true
  },
  {
    id: 't10',
    name: 'Clinical Urinalysis',
    code: 'TEST-URN-109',
    category: 'Urology',
    price: 150,
    turnaroundTime: '3 Hours',
    description: 'Chemical reagent strip check and automated imaging sediment analysis detecting protein, glucose, ketones, and microscopic blood cells.',
    preparations: ['Collect first morning mid-stream specimen preferred.', 'Use the sterile container provided by Teztzone.'],
    isPopular: false
  },
  {
    id: 't11',
    name: 'Serum Pregnancy Test (beta-hCG)',
    code: 'TEST-HCG-110',
    category: 'Gynaecology',
    price: 500,
    turnaroundTime: '4 Hours',
    description: 'Quantitative assay mapping the level of human Chorionic Gonadotropin hormone, confirming early-stage pregnancy and gestational milestones.',
    preparations: ['No special preparations needed.'],
    isPopular: false
  },
  {
    id: 't12',
    name: 'Gold-Standard Covid PCR',
    code: 'TEST-COV-111',
    category: 'Virology',
    price: 1400,
    turnaroundTime: '8 Hours',
    description: 'Real-time reverse-transcriptase polymerase chain reaction for detecting active SARS-CoV-2 genetic material from viral swab samples.',
    preparations: ['Do not eat, drink, smoke or brush teeth 30 minutes before oral/nasal swabbing.'],
    isPopular: false
  },
  {
    id: 't13',
    name: 'Cardiac Troponin-I',
    code: 'TEST-TROP-112',
    category: 'Cardiology',
    price: 1800,
    turnaroundTime: '2 Hours',
    description: 'Highly sensitive quantitative biomarker used for the immediate diagnosis of acute myocardial injury and coronary syndrome.',
    preparations: ['Immediate diagnostic. No preparation required.'],
    isPopular: false
  },
  {
    id: 't14',
    name: 'Hormone Assay: Testosterone (Total)',
    code: 'TEST-TESTO-113',
    category: 'Endocrinology',
    price: 900,
    turnaroundTime: '12 Hours',
    description: 'Evaluates bound and unbound testosterone concentrations to monitor male and female endocrine balance, libido, and muscle density.',
    preparations: ['Fasting is preferred.', 'Morning collection between 7:00 AM - 10:00 AM is essential due to circadian rhythm.'],
    isPopular: false
  }
];

export const healthPackagesData: HealthPackage[] = [
  {
    id: 'p1',
    name: 'Basic Health Screening',
    price: 1499,
    originalPrice: 2800,
    badge: 'Essential',
    isPopular: false,
    testsIncluded: ['Complete Blood Count (CBC)', 'Fasting Blood Sugar (FBS)', 'Lipid Profile', 'Kidney Function Test (KFT)', 'Clinical Urinalysis'],
    description: 'Perfect for regular wellness profiling. Evaluates core cellular counts, blood sugars, organ profiles, and cardiovascular risk factors.',
    targetAudience: 'Ages 18-35 seeking regular health checkups.'
  },
  {
    id: 'p2',
    name: 'Executive Diagnostic Checkup',
    price: 4999,
    originalPrice: 9500,
    badge: 'Best Value',
    isPopular: true,
    testsIncluded: ['Complete Blood Count (CBC)', 'Fasting Blood Sugar (FBS)', 'Glycated Hemoglobin (HbA1c)', 'Lipid Profile', 'Liver Function Test (LFT)', 'Kidney Function Test (KFT)', 'Thyroid Profile', 'Vitamin D3', 'Vitamin B12', 'Clinical Urinalysis'],
    description: 'Our flagship exhaustive evaluation. Deep-dives into metabolic, nutritional, hematological, organ-system, and systemic wellness markers.',
    targetAudience: 'Professionals seeking an annual, complete clinical health profile.'
  },
  {
    id: 'p3',
    name: 'Premium Women\'s Wellness',
    price: 3999,
    originalPrice: 7500,
    badge: 'Specialized',
    isPopular: false,
    testsIncluded: ['Complete Blood Count (CBC)', 'Fasting Blood Sugar (FBS)', 'Thyroid Profile', 'Vitamin D3', 'Vitamin B12', 'Serum Iron Studies', 'Calcium & Mineral Markers', 'Clinical Urinalysis'],
    description: 'Tailored for female physiology, placing extra emphasis on bone strength, thyroid hormone regulation, blood cell health, and elemental minerals.',
    targetAudience: 'Women of all ages aiming for targeted hormonal and bone-health screenings.'
  },
  {
    id: 'p4',
    name: 'Premium Men\'s Health',
    price: 3999,
    originalPrice: 7500,
    badge: 'Specialized',
    isPopular: false,
    testsIncluded: ['Complete Blood Count (CBC)', 'Fasting Blood Sugar (FBS)', 'Lipid Profile', 'Liver Function Test (LFT)', 'Thyroid Profile', 'Vitamin D3', 'Testosterone (Total)', 'Clinical Urinalysis'],
    description: 'Designed to target male physiological risks, analyzing hormonal profiles, heart fitness indicators, hepatic performance, and physical strength factors.',
    targetAudience: 'Men over 25 seeking to optimize strength, stamina, and cardiovascular health.'
  },
  {
    id: 'p5',
    name: 'Senior Citizen Longevity',
    price: 4499,
    originalPrice: 8500,
    badge: 'Longevity Care',
    isPopular: false,
    testsIncluded: ['Complete Blood Count (CBC)', 'Fasting Blood Sugar (FBS)', 'HbA1c', 'Lipid Profile', 'Liver Function Test (LFT)', 'Kidney Function Test (KFT)', 'Vitamin D3', 'Calcium & Bone Markers', 'Uric Acid', 'Clinical Urinalysis'],
    description: 'Emphasizes joint-bone health, advanced renal-liver filtration metrics, cellular aging blood markers, and long-term metabolic health parameters.',
    targetAudience: 'Seniors aged 60+ focusing on joint longevity and multi-system wellness.'
  },
  {
    id: 'p6',
    name: 'Advanced Diabetes Profile',
    price: 1999,
    originalPrice: 3800,
    badge: 'Metabolic Care',
    isPopular: false,
    testsIncluded: ['Fasting Blood Sugar (FBS)', 'Glycated Hemoglobin (HbA1c)', 'Average Blood Glucose (Estimated)', 'Lipid Profile', 'Microalbuminuria (Urine Test)', 'Creatinine-eGFR levels'],
    description: 'A comprehensive metabolic suite specifically engineered to evaluate long-term blood sugar stability and potential renal-cardiac microvascular stress.',
    targetAudience: 'Pre-diabetics and diabetics tracking treatment progress and organ wellness.'
  },
  {
    id: 'p7',
    name: 'Elite Cardiac Fitness Check',
    price: 2999,
    originalPrice: 5500,
    badge: 'Heart Health',
    isPopular: false,
    testsIncluded: ['Lipid Profile', 'Cardiac Troponin-I', 'Liver Function Test (LFT)', 'Kidney Function Test (KFT)', 'Serum Electrolytes', 'Fasting Blood Sugar (FBS)'],
    description: 'Screens cardiovascular wellness at the molecular level, checking cholesterol profiles, vascular stress markers, and acute enzyme leakage.',
    targetAudience: 'Individuals with a family history of heart concerns or those undertaking high-intensity exercise.'
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 'te1',
    name: 'Dr. Sarah Jenkins',
    role: 'Chief Medical Consultant, LifeLine clinic',
    rating: 5,
    feedback: 'Teztzone has revolutionized diagnostics for my patients. The digital delivery speed is second to none, and their automated analyzers generate data that is meticulously accurate.',
    avatarSeed: 'sarah',
    date: 'June 12, 2026'
  },
  {
    id: 'te2',
    name: 'Mark Henderson',
    role: 'Corporate Executive',
    rating: 5,
    feedback: 'I booked the Executive Health Package with Home Sample Collection. The phlebotomist arrived right on time at 7:00 AM, was incredibly gentle, and my complete report was ready in my inbox by 1:00 PM. Highly recommended!',
    avatarSeed: 'mark',
    date: 'May 28, 2026'
  },
  {
    id: 'te3',
    name: 'Elena Rostova',
    role: 'Fitness Coach & Athlete',
    rating: 5,
    feedback: 'As an athlete, tracking biomarkers like Vitamin D, Testosterone, and Lipid counts is vital. Teztzone\'s online portal and interactive visual dashboards make reading historical data simple and actionable.',
    avatarSeed: 'elena',
    date: 'June 20, 2026'
  },
  {
    id: 'te4',
    name: 'David Carter',
    role: 'Retired Engineer',
    rating: 5,
    feedback: 'The customer service at Teztzone is stellar. I had some questions about the senior package preparations, and they responded on WhatsApp immediately, explaining everything in very simple steps.',
    avatarSeed: 'david',
    date: 'June 05, 2026'
  }
];

export const faqData: FAQItem[] = [
  {
    id: 'q1',
    question: 'How do I book a Home Sample Collection?',
    answer: 'You can book home sample collections directly through our website by checking the "Request Home Sample Collection" checkbox in the appointment form, or by giving us a call. Our certified phlebotomists will visit your home in a sterile environment equipped with strict cold-chain systems.',
    category: 'Services'
  },
  {
    id: 'q2',
    question: 'What preparations are required for a fasting blood test?',
    answer: 'A fasting period of 8 to 12 hours is recommended for blood sugar, insulin, and lipid (cholesterol) panels. You should avoid all food and calorie-containing beverages, including coffee, tea, or juice. Plain water is highly encouraged to keep you well-hydrated, which makes blood collection easier.',
    category: 'Preparations'
  },
  {
    id: 'q3',
    question: 'How long does it take to receive my diagnostic reports?',
    answer: 'Standard blood, urine, and hormone reports are generated within 4 to 6 hours from sample arrival. Specialized tests like vitamin assays or molecular PCR genetic sequencing are released in 12 to 24 hours. Once verified by our expert pathologists, a secure link is sent to you via SMS and Email.',
    category: 'Reports'
  },
  {
    id: 'q4',
    question: 'Are Teztzone Diagnostic laboratories certified?',
    answer: 'Yes, Teztzone Laboratories are ISO 15189 certified, NABL accredited, and adhere to international CAP (College of American Pathologists) standards. We undergo rigorous daily internal and external quality control verification protocols to guarantee absolute laboratory accuracy.',
    category: 'Certification'
  },
  {
    id: 'q5',
    question: 'Can I select and book multiple individual tests at once?',
    answer: 'Absolutely. Our advanced interactive test pricing and packages table allows you to search, filter, and add multiple specific tests or full health packages to your virtual appointment pool, which automatically calculates your combined discounted total.',
    category: 'Booking'
  },
  {
    id: 'q6',
    question: 'How does the digital report delivery work?',
    answer: 'Upon verification of results, our automated system generates a secured, high-definition PDF report containing digital signatures, easy-to-read clinical ranges with color codes, and historical comparison charts. You will receive an encrypted download link via SMS, Email, and WhatsApp.',
    category: 'Reports'
  }
];
