
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { WIFI_PLANS } from '../constants';
import { Subscriber, WiFiPlan, PlanType, PaymentStep } from '../types';
import PremiumUpsell from '../components/PremiumUpsell';
import { apiService } from '../services/apiService';
import { geminiAssistant } from '../services/geminiService';

interface PlanSelectionPageProps {
  subscriber: Subscriber;
}

const PlanSelectionPage: React.FC<PlanSelectionPageProps> = ({ subscriber }) => {
  const navigate = useNavigate();
  const [isUpsellOpen, setIsUpsellOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<WiFiPlan | null>(null);

  // Payment Flow State
  const [paymentStep, setPaymentStep] = useState<PaymentStep>('IDLE');
  const [errorMessage, setErrorMessage] = useState('');
  const [checkoutId, setCheckoutId] = useState('');

  // AI Assistant State
  const [aiRecommendation, setAiRecommendation] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [userInput, setUserInput] = useState('');

  const pollingInterval = useRef<NodeJS.Timeout | null>(null);

  const handlePlanClick = (plan: WiFiPlan) => {
    setSelectedPlan(plan);
    if (plan.type === PlanType.STANDARD) {
      setIsUpsellOpen(true);
    } else {
      processPayment(plan);
    }
  };

  const processPayment = async (plan: WiFiPlan) => {
    setPaymentStep('INITIATING');
    setErrorMessage('');
    setIsUpsellOpen(false);

    try {
      // 1. INITIATION: Trigger STK Push
      const initiation = await apiService.initiateMpesa(subscriber.phone, plan.price, plan.id);

      if (initiation.success && initiation.checkoutRequestId) {
        // 2. CAPTURE: Store the CheckoutRequestID for polling
        setCheckoutId(initiation.checkoutRequestId);
        setPaymentStep('AWAITING_PIN');

        // 3. POLL: Start checking the status
        startPolling(initiation.checkoutRequestId);
      } else {
        setPaymentStep('FAILED');
        setErrorMessage(initiation.error || 'M-PESA failed to respond. Please check your number.');
      }
    } catch (err) {
      setPaymentStep('FAILED');
      setErrorMessage('Network error occurred during payment initiation.');
    }
  };

  const startPolling = (id: string) => {
    let attempts = 0;
    const maxAttempts = 20; // Approximately 60 seconds (20 * 3s)

    pollingInterval.current = setInterval(async () => {
      attempts++;

      if (attempts >= maxAttempts) {
        stopPolling();
        setPaymentStep('FAILED');
        setErrorMessage('Transaction timed out. If you entered your PIN, please contact support.');
        return;
      }

      try {
        const check = await apiService.queryMpesaStatus(id);

        if (check.status === 'SUCCESS') {
          stopPolling();
          setPaymentStep('COMPLETED');
          // Short delay for the user to see the success message
          setTimeout(() => navigate('/status'), 2000);
        } else if (check.status === 'FAILED') {
          stopPolling();
          setPaymentStep('FAILED');
          setErrorMessage(check.message);
        } else if (check.status === 'VERIFYING') {
          setPaymentStep('VERIFYING');
        }
        // If 'PENDING', we just continue to the next interval
      } catch (e) {
        console.error("Polling error, retrying...", e);
      }
    }, 3000);
  };

  const stopPolling = () => {
    if (pollingInterval.current) {
      clearInterval(pollingInterval.current);
      pollingInterval.current = null;
    }
  };

  useEffect(() => {
    // Cleanup on unmount
    return () => stopPolling();
  }, []);

  const askAi = async () => {
    if (!userInput) return;
    setAiLoading(true);
    const rec = await geminiAssistant.recommendPlan(userInput);
    setAiRecommendation(rec);
    setAiLoading(false);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Select Internet Plan</h2>
          <p className="text-slate-500">Number: <span className="font-semibold text-blue-600">+{subscriber.phone}</span></p>
        </div>
        <div className="bg-green-50 px-4 py-2 rounded-full border border-green-100 flex items-center shadow-sm">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"></div>
          <span className="text-green-700 font-bold text-xs uppercase tracking-wider">M-PESA Portal Online</span>
        </div>
      </div>

      {/* AI Assistant Section */}
      <div className="bg-gradient-to-br from-white to-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
        <h3 className="text-slate-800 font-bold mb-4 flex items-center">
          <i className="fas fa-robot text-blue-500 mr-2"></i>
          Not sure? Ask our AI Assistant
        </h3>
        <div className="flex space-x-2 relative z-10">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && askAi()}
            placeholder="e.g., I want to stream Netflix all weekend..."
            className="flex-grow p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-inner"
          />
          <button
            onClick={askAi}
            disabled={aiLoading}
            className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition font-bold disabled:bg-slate-300 shadow-md"
          >
            {aiLoading ? <i className="fas fa-circle-notch fa-spin"></i> : 'Plan Advice'}
          </button>
        </div>
        {aiRecommendation && (
          <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100 text-blue-900 text-sm leading-relaxed animate-slide-up">
            <i className="fas fa-lightbulb text-yellow-500 mr-2"></i>
            {aiRecommendation}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {WIFI_PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`relative group bg-white rounded-2xl shadow-md border-2 transition-all cursor-pointer hover:shadow-2xl hover:-translate-y-1 ${
              plan.type === PlanType.PREMIUM ? 'border-yellow-400 scale-105 z-10' : 'border-transparent'
            }`}
            onClick={() => handlePlanClick(plan)}
          >
            {plan.type === PlanType.PREMIUM && (
              <div className="bg-yellow-400 text-white text-[10px] font-bold py-1 px-4 absolute -top-3 left-1/2 -translate-x-1/2 rounded-full uppercase shadow-sm">
                Recommended
              </div>
            )}

            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-[10px] font-bold uppercase">{plan.duration}</span>
                {plan.type === PlanType.PREMIUM && <i className="fas fa-bolt text-yellow-500"></i>}
              </div>

              <h3 className="text-xl font-bold text-slate-800">{plan.name}</h3>

              <div className="my-6">
                <span className="text-sm font-bold text-slate-400">KES</span>
                <span className="text-4xl font-black text-slate-900 ml-1">{plan.price}</span>
              </div>

              <ul className="space-y-3 mb-8 h-32">
                <li className="flex items-center text-sm text-slate-600 font-medium">
                  <i className="fas fa-tachometer-alt text-blue-500 mr-3"></i>
                  {plan.speedLimit}
                </li>
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center text-sm text-slate-500">
                    <i className="fas fa-check text-green-500 mr-3 text-xs"></i>
                    {feat}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-black text-xs tracking-widest transition transform active:scale-95 shadow-md ${
                plan.type === PlanType.PREMIUM
                  ? 'bg-yellow-500 hover:bg-yellow-600 text-white'
                  : 'bg-slate-800 hover:bg-black text-white'
              }`}>
                BUY WITH M-PESA
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* M-PESA STK Push Modal */}
      {paymentStep !== 'IDLE' && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-[200] p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-8 text-center shadow-2xl animate-pop-in border border-slate-100">

            {paymentStep === 'INITIATING' && (
              <div className="space-y-6">
                <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto">
                  <i className="fas fa-fingerprint text-3xl text-blue-500 animate-pulse"></i>
                </div>
                <h3 className="text-2xl font-black text-slate-800">Securing Payment</h3>
                <p className="text-slate-500 px-4">Creating a secure encrypted tunnel for your transaction...</p>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                   <div className="bg-blue-500 h-full w-1/2 animate-loading-bar"></div>
                </div>
              </div>
            )}

            {paymentStep === 'AWAITING_PIN' && (
              <div className="space-y-6">
                <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto relative border-4 border-green-100">
                  <i className="fas fa-mobile-alt text-4xl text-green-600"></i>
                  <div className="absolute -top-2 -right-2 bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-lg animate-bounce">
                    1
                  </div>
                </div>
                <h3 className="text-2xl font-black text-slate-800">Check Your Phone</h3>
                <div className="bg-green-50 p-4 rounded-2xl border border-green-100 space-y-2">
                   <p className="text-xs text-green-700 font-bold uppercase tracking-wider">M-PESA Prompt Sent to</p>
                   <p className="text-xl font-mono font-bold text-slate-900 tracking-tighter">+{subscriber.phone}</p>
                </div>
                <p className="text-slate-500 text-sm">
                  Enter your PIN to authorize <span className="font-bold text-slate-800">KES {selectedPlan?.price}</span>
                </p>
                <div className="flex justify-center space-x-1">
                   {[1,2,3].map(i => <div key={i} className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{animationDelay: `${i*0.2}s`}}></div>)}
                </div>
              </div>
            )}

            {paymentStep === 'VERIFYING' && (
              <div className="space-y-6">
                <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto">
                  <i className="fas fa-check-double text-3xl text-indigo-500 animate-bounce"></i>
                </div>
                <h3 className="text-2xl font-black text-slate-800">Verifying PIN</h3>
                <p className="text-slate-500">Communicating with Safaricom to confirm your transaction...</p>
              </div>
            )}

            {paymentStep === 'COMPLETED' && (
              <div className="space-y-6">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce-in">
                  <i className="fas fa-wifi text-3xl text-white"></i>
                </div>
                <h3 className="text-2xl font-black text-slate-800">Access Granted!</h3>
                <p className="text-slate-500 font-medium">Payment verified. Connecting you to high-speed internet...</p>
              </div>
            )}

            {paymentStep === 'FAILED' && (
              <div className="space-y-6">
                <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto">
                  <i className="fas fa-exclamation-triangle text-3xl text-red-500"></i>
                </div>
                <h3 className="text-2xl font-black text-slate-800">Payment Failed</h3>
                <div className="bg-red-50 p-4 rounded-xl text-red-700 text-sm font-medium border border-red-100 leading-relaxed">
                  {errorMessage}
                </div>
                <button
                  onClick={() => setPaymentStep('IDLE')}
                  className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-black transition"
                >
                  TRY AGAIN
                </button>
              </div>
            )}

            {(paymentStep === 'AWAITING_PIN' || paymentStep === 'VERIFYING') && (
              <div className="pt-8 mt-4 border-t border-slate-100">
                <button
                  onClick={() => { stopPolling(); setPaymentStep('IDLE'); }}
                  className="text-slate-400 hover:text-red-500 text-xs font-bold uppercase tracking-widest transition-colors"
                >
                  Cancel Transaction
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <PremiumUpsell
        isOpen={isUpsellOpen}
        onClose={() => selectedPlan && processPayment(selectedPlan)}
        onUpgrade={() => {
          const prem = WIFI_PLANS.find(p => p.type === PlanType.PREMIUM);
          if (prem) processPayment(prem);
        }}
      />
    </div>
  );
};

export default PlanSelectionPage;
