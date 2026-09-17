export type Language = 'fr' | 'en';

export type NavPage =
  | 'home'
  | 'solutions'
  | 'sectors'
  | 'surveillance'
  | 'tarifs'
  | 'demo'
  | 'portal'
  | 'blog'
  | 'about'
  | 'contact';

export interface TelemetryAlert {
  id: string;
  timestamp: string;
  type: 'speed' | 'geofence' | 'fuel_drop' | 'harsh_brake' | 'fatigue' | 'maintenance';
  severity: 'low' | 'medium' | 'high';
  message: string;
  vehiclePlate: string;
}

export interface Vehicle {
  id: string;
  name: string;
  plate: string;
  type: 'truck' | 'van' | 'car' | 'moto' | 'heavy';
  driver: {
    name: string;
    phone: string;
    score: number; // 0 - 100
    photo?: string;
  };
  speed: number; // km/h
  status: 'moving' | 'idle' | 'stopped' | 'alert';
  fuelLevel: number; // in %
  fuelLiters: number;
  fuelCapacity: number;
  engineTemp: number; // °C
  engineCutoff: boolean;
  x: number; // % position on custom interactive Abidjan map (0-100)
  y: number; // % position on custom interactive Abidjan map (0-100)
  lat: number;
  lng: number;
  locationName: string;
  lastUpdate: string;
  currentRoute: string;
  dashcamOnline: boolean;
  todayKm: number;
  alerts: TelemetryAlert[];
}

export interface SolutionItem {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  badge: string;
  summary: string;
  benefits: string[];
  features: string[];
  highlight: string;
}

export interface SectorItem {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  description: string;
  challenges: string[];
  solutionRoi: string;
  recommendedPackage: string;
}

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  description: string;
  priceMonthlyXOF: number;
  priceAnnualXOF: number;
  target: string;
  features: string[];
  popular?: boolean;
  ctaText: string;
}

export interface SurveillancePackage {
  id: string;
  name: string;
  target: string;
  equipment: string[];
  priceXOF: string;
  features: string[];
  recommendedFor: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string[];
  category: string;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  tags: string[];
}

export interface QuoteFormData {
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  fleetSize: number;
  vehicleTypes: string[];
  servicesNeeded: string[];
  installationCity: string;
  notes: string;
}

export interface AppointmentData {
  name: string;
  company: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  type: 'presential' | 'video';
  cityOrAddress: string;
  subject: string;
}
