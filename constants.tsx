
import { WiFiPlan, PlanType } from './types';

export const THEME_COLORS = {
  primary: 'bg-[#0056b3]', // Neutral Blue from SDS
  secondary: 'bg-slate-500',
  accent: 'bg-red-600', // Alert color from SDS
  success: 'bg-green-600',
};

export const WIFI_PLANS: WiFiPlan[] = [
  {
    id: '1h',
    name: '1 Hour Express',
    duration: '1 Hour',
    price: 20,
    speedLimit: '5 Mbps',
    type: PlanType.STANDARD,
    description: 'Perfect for a quick check-in.',
    features: ['Single Device', 'Standard Speeds']
  },
  {
    id: '24h',
    name: '24 Hour Daily',
    duration: '24 Hours',
    price: 50,
    speedLimit: '10 Mbps',
    type: PlanType.STANDARD,
    description: 'Our most popular day pass.',
    features: ['Single Device', 'HD Streaming']
  },
  {
    id: '30d-std',
    name: '30 Day Monthly',
    duration: '30 Days',
    price: 1500,
    speedLimit: '20 Mbps',
    type: PlanType.STANDARD,
    description: 'Consistent home internet.',
    features: ['Single Device', 'Unlimited Data']
  },
  {
    id: '30d-prem',
    name: 'Ultra Premium Monthly',
    duration: '30 Days',
    price: 2500,
    speedLimit: '50 Mbps',
    type: PlanType.PREMIUM,
    description: 'The ultimate power-user experience.',
    features: ['Up to 5 Devices', 'Priority Bandwidth', 'Free Game Pass']
  }
];
