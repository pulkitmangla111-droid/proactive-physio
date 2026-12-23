export type PricingCity = 'delhi' | 'gurugram' | 'chandigarh';
export type PricingCategory = 'Sports Physiotherapy' | 'Geriatric Physiotherapy' | 'Online Consultation' | 'Post-operative Rehabilitation' | 'Pain & Mobility' | 'Home Physiotherapy';

export interface PricedService {
  id: string;
  name: string;
  category: PricingCategory;
  duration: number;
  prices: Record<PricingCity, number>;
  summary: string;
  includes: string[];
  mode: 'Home visit' | 'Online' | 'Venue visit';
  serviceSlug?: string;
}

export const pricingCities: { slug: PricingCity; name: string }[] = [
  { slug: 'delhi', name: 'Delhi' },
  { slug: 'gurugram', name: 'Gurugram' },
  { slug: 'chandigarh', name: 'Chandigarh' },
];

export const pricingCategories: PricingCategory[] = [
  'Sports Physiotherapy',
  'Geriatric Physiotherapy',
  'Online Consultation',
  'Post-operative Rehabilitation',
  'Pain & Mobility',
  'Home Physiotherapy',
];

// Proposed fixed prices in INR for Delhi, Gurugram and Chandigarh. Home visits include travel within the normal service area; any exceptional travel fee must be disclosed before confirmation.
export const pricedServices: PricedService[] = [
  { id: 'sports-consultation', name: 'Sports Injury Consultation', category: 'Sports Physiotherapy', duration: 60, prices: { delhi: 1200, gurugram: 1300, chandigarh: 1100 }, summary: 'A focused review of your injury, movement and return-to-sport goals.', includes: ['Movement and injury history review', 'Functional movement review', 'Initial care and recovery plan'], mode: 'Venue visit', serviceSlug: 'sports-physiotherapy' },
  { id: 'sports-session', name: 'Sports Physiotherapy Session', category: 'Sports Physiotherapy', duration: 60, prices: { delhi: 1000, gurugram: 1100, chandigarh: 900 }, summary: 'Individual care for sports-related pain, recovery and performance support.', includes: ['Individual treatment session', 'Exercise guidance', 'Progress notes and next steps'], mode: 'Venue visit', serviceSlug: 'sports-physiotherapy' },
  { id: 'return-to-sport', name: 'Return-to-Sport Rehabilitation', category: 'Sports Physiotherapy', duration: 60, prices: { delhi: 1200, gurugram: 1300, chandigarh: 1100 }, summary: 'Progressive rehabilitation to help rebuild sport-specific function.', includes: ['Goal-based exercise progression', 'Strength and movement checks', 'Return-to-training guidance'], mode: 'Venue visit', serviceSlug: 'sports-physiotherapy' },
  { id: 'geriatric-consultation', name: 'Geriatric Physiotherapy Consultation', category: 'Geriatric Physiotherapy', duration: 60, prices: { delhi: 1200, gurugram: 1300, chandigarh: 1100 }, summary: 'A consultation focused on everyday mobility, balance and independence.', includes: ['Mobility and balance screening', 'Functional goals discussion', 'Personalised home exercise plan'], mode: 'Home visit', serviceSlug: 'geriatric-physiotherapy' },
  { id: 'geriatric-session', name: 'Geriatric Home Session', category: 'Geriatric Physiotherapy', duration: 45, prices: { delhi: 900, gurugram: 1000, chandigarh: 800 }, summary: 'One-to-one support for strength, balance, mobility and daily activities.', includes: ['Guided therapeutic exercises', 'Mobility and balance practice', 'Caregiver guidance where appropriate'], mode: 'Home visit', serviceSlug: 'geriatric-physiotherapy' },
  { id: 'online-consult', name: 'Online Physiotherapy Consultation', category: 'Online Consultation', duration: 40, prices: { delhi: 700, gurugram: 800, chandigarh: 700 }, summary: 'Remote guidance for suitable concerns, exercise review and follow-up.', includes: ['Video consultation', 'Exercise and self-management guidance', 'Follow-up recommendations'], mode: 'Online', serviceSlug: 'online-physiotherapy-consultation' },
  { id: 'online-followup', name: 'Online Follow-up Consultation', category: 'Online Consultation', duration: 25, prices: { delhi: 500, gurugram: 500, chandigarh: 500 }, summary: 'A shorter remote review of progress and your current exercise plan.', includes: ['Progress review', 'Exercise adjustments', 'Next-step guidance'], mode: 'Online', serviceSlug: 'online-physiotherapy-consultation' },
  { id: 'post-op-consultation', name: 'Post-operative Rehabilitation Consultation', category: 'Post-operative Rehabilitation', duration: 60, prices: { delhi: 1400, gurugram: 1500, chandigarh: 1300 }, summary: 'A careful starting consultation aligned with your surgery and clinician guidance.', includes: ['Current mobility review', 'Goal and precautions discussion', 'Phased rehabilitation plan'], mode: 'Venue visit' },
  { id: 'post-op-session', name: 'Post-operative Rehab Session', category: 'Post-operative Rehabilitation', duration: 45, prices: { delhi: 1100, gurugram: 1200, chandigarh: 1000 }, summary: 'Individual rehabilitation support following surgery, subject to clinical suitability.', includes: ['Guided rehabilitation exercises', 'Mobility and function practice', 'Progress review'], mode: 'Home visit' },
  { id: 'pain-consultation', name: 'Pain & Mobility Consultation', category: 'Pain & Mobility', duration: 60, prices: { delhi: 1200, gurugram: 1300, chandigarh: 1100 }, summary: 'A consultation for movement-related pain, stiffness or reduced function.', includes: ['History and movement review', 'Functional movement review', 'Personalised management plan'], mode: 'Venue visit' },
  { id: 'pain-session', name: 'Pain & Mobility Session', category: 'Pain & Mobility', duration: 45, prices: { delhi: 900, gurugram: 1000, chandigarh: 800 }, summary: 'One-to-one physiotherapy to support movement and everyday function.', includes: ['Individual treatment session', 'Therapeutic exercise', 'Self-management advice'], mode: 'Home visit' },
  { id: 'home-consultation', name: 'Home Physiotherapy Consultation', category: 'Home Physiotherapy', duration: 60, prices: { delhi: 1200, gurugram: 1300, chandigarh: 1100 }, summary: 'An in-home consultation to understand mobility needs and care goals.', includes: ['Home-based functional movement review', 'Personalised care recommendations', 'Exercise and safety guidance'], mode: 'Home visit' },
];

export interface HomeVisitPackage {
  id: string;
  name: string;
  sessions: number;
  validityDays: number;
  savingsPercent: number;
  description: string;
}

export const homeVisitPackages: HomeVisitPackage[] = [
  { id: 'starter-3', name: 'Starter Care', sessions: 3, validityDays: 30, savingsPercent: 5, description: 'A short course to begin a care plan and review progress.' },
  { id: 'progress-5', name: 'Progress Plan', sessions: 5, validityDays: 45, savingsPercent: 8, description: 'For a structured block of treatment with progress reviews.' },
  { id: 'continuity-10', name: 'Continuity Plan', sessions: 10, validityDays: 75, savingsPercent: 10, description: 'For ongoing care when a physiotherapist recommends a longer plan.' },
];

export const standardHomeSessionPrices: Record<PricingCity, number> = { delhi: 900, gurugram: 1000, chandigarh: 800 };

export const getPackagePrice = (city: PricingCity, sessions: number, savingsPercent: number) => {
  const discounted = standardHomeSessionPrices[city] * sessions * (1 - savingsPercent / 100);
  return Math.round(discounted / 50) * 50;
};

export const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
