export interface MedicalService {
  id: string;
  name: string;
  description: string;
  iconName: string; // Used to look up Lucide icons dynamically
  category: 'clinical' | 'imaging' | 'specialized';
  isPopular?: boolean;
}

export interface LabMachine {
  id: string;
  name: string;
  type: string;
  throughput: string; // e.g. "800 tests/hour"
  accuracy: string; // e.g. "99.98%"
  parameters: string[]; // e.g. ["CBC", "RBC", "WBC"]
  description: string;
  iconName: string;
  glowColor: string; // e.g. "cyan" | "blue" | "teal"
  techSpec: {
    model: string;
    manufacturer: string;
    sensorType: string;
    processingUnit: string;
  };
}

export interface MedicalTest {
  id: string;
  name: string;
  code: string;
  category: string;
  price: number;
  turnaroundTime: string; // e.g. "4 Hours" or "24 Hours"
  description: string;
  preparations: string[]; // e.g. ["Fasting required 10-12 hours", "No water before test"]
  isPopular?: boolean;
}

export interface HealthPackage {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  badge: string;
  isPopular?: boolean;
  testsIncluded: string[];
  description: string;
  targetAudience: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  feedback: string;
  avatarSeed: string; // Used for dynamic safe avatar representation
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface AppointmentData {
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  selectedTests: string[];
  selectedPackages: string[];
  homeSampleCollection: boolean;
  address?: string;
  additionalNotes?: string;
}
