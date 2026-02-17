
export enum PlanType {
  STANDARD = 'STANDARD',
  PREMIUM = 'PREMIUM'
}

export interface WiFiPlan {
  id: string;
  name: string;
  duration: string;
  price: number;
  speedLimit: string;
  type: PlanType;
  description: string;
  features: string[];
}

export interface Subscriber {
  id: string;
  name: string;
  phone: string;
  email: string;
  status: 'ACTIVE' | 'SUSPENDED' | 'EXPIRED';
  plan?: string;
  expiryDate?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  subscriber?: Subscriber;
  token?: string;
}

export interface MpesaInitiationResponse {
  success: boolean;
  checkoutRequestId?: string;
  customerMessage?: string;
  error?: string;
}

export interface MpesaStatusResponse {
  /**
   * Added 'VERIFYING' status to allow polling logic in PlanSelectionPage
   * to handle verification transitions correctly.
   */
  status: 'PENDING' | 'SUCCESS' | 'FAILED' | 'TIMEOUT' | 'VERIFYING';
  message: string;
}

export type PaymentStep = 'IDLE' | 'INITIATING' | 'AWAITING_PIN' | 'VERIFYING' | 'COMPLETED' | 'FAILED';