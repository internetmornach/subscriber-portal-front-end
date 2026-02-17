
import { AuthResponse, Subscriber, WiFiPlan, MpesaInitiationResponse, MpesaStatusResponse } from '../types';

/**
 * PRODUCTION ARCHITECTURE NOTE:
 * This service is designed to communicate with your Spring Boot Backend.
 * Your Backend will securely handle the Consumer Key/Secret for Daraja API.
 */

const API_BASE_URL = '/api/v1';

export const apiService = {
  login: async (identifier: string, method: 'phone' | 'voucher'): Promise<AuthResponse> => {
    // Standardized phone format for Daraja: 254...
    let formattedId = identifier;
    if (method === 'phone') {
      formattedId = identifier.startsWith('0')
        ? `254${identifier.substring(1)}`
        : identifier.startsWith('254') ? identifier : `254${identifier}`;
    }

    try {
      // For development, we simulate the latency.
      // Replace with: const res = await fetch(`${API_BASE_URL}/auth/login`, { ... });
      await new Promise(r => setTimeout(r, 800));
      return {
        success: true,
        message: 'Welcome back!',
        subscriber: {
          id: 'SUB123',
          name: 'SmartWiFi User',
          phone: formattedId,
          email: 'user@smartwifi.co.ke',
          status: 'EXPIRED'
        }
      };
    } catch (error) {
      return { success: false, message: 'Authentication server unreachable' };
    }
  },

  /**
   * Triggers the STK Push request on your Spring Boot backend
   */
  initiateMpesa: async (phone: string, amount: number, planId: string): Promise<MpesaInitiationResponse> => {
    console.log(`[Daraja] Initiating STK Push for ${phone} - KES ${amount}`);

    try {
      // REAL CALL:
      // const response = await fetch(`${API_BASE_URL}/payments/stk-push`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ phoneNumber: phone, amount, planId })
      // });
      // return await response.json();

      // SIMULATION:
      await new Promise(r => setTimeout(r, 1500));
      return {
        success: true,
        checkoutRequestId: `ws_CO_${Math.random().toString(36).substring(7)}`,
        customerMessage: "Success. Request accepted for processing"
      };
    } catch (err) {
      return { success: false, error: 'Could not connect to payment gateway' };
    }
  },

  /**
   * Queries the Daraja Query API via your backend
   */
  queryMpesaStatus: async (checkoutRequestId: string): Promise<MpesaStatusResponse> => {
    try {
      // REAL CALL:
      // const response = await fetch(`${API_BASE_URL}/payments/query/${checkoutRequestId}`);
      // return await response.json();

      // SIMULATION:
      await new Promise(r => setTimeout(r, 1000));
      const roll = Math.random();
      if (roll > 0.8) return { status: 'SUCCESS', message: 'Transaction Successful' };
      if (roll < 0.05) return { status: 'FAILED', message: 'User cancelled the transaction' };

      return { status: 'PENDING', message: 'Waiting for PIN entry' };
    } catch (err) {
      // Return pending on network glitch to keep polling alive
      return { status: 'PENDING', message: 'Still verifying...' };
    }
  },

  getSystemStatus: async () => {
    return {
      activeNodes: 184,
      networkLoad: '42%',
      latency: '12ms'
    };
  }
};
