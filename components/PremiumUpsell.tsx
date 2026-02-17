
import React from 'react';

interface UpsellProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

const PremiumUpsell: React.FC<UpsellProps> = ({ isOpen, onClose, onUpgrade }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100] p-4">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl transform transition-all animate-bounce-in">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white"
          >
            <i className="fas fa-times"></i>
          </button>
          <div className="flex justify-center mb-4">
            <div className="bg-white/20 p-4 rounded-full">
              <i className="fas fa-crown text-4xl text-yellow-400"></i>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center">Go Premium!</h2>
          <p className="text-center text-blue-100 mt-2">Connect up to 5 devices simultaneously</p>
        </div>

        <div className="p-6 space-y-4">
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <i className="fas fa-check-circle text-green-500 mt-1"></i>
              <p className="text-slate-600">Priority 50Mbps Speeds</p>
            </div>
            <div className="flex items-start space-x-3">
              <i className="fas fa-check-circle text-green-500 mt-1"></i>
              <p className="text-slate-600">Zero Latency Gaming Optimization</p>
            </div>
            <div className="flex items-start space-x-3">
              <i className="fas fa-check-circle text-green-500 mt-1"></i>
              <p className="text-slate-600">Dedicated 24/7 Priority Support</p>
            </div>
          </div>

          <div className="pt-4 flex flex-col space-y-3">
            <button
              onClick={onUpgrade}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 rounded-lg transition-colors shadow-lg"
            >
              UPGRADE NOW
            </button>
            <button
              onClick={onClose}
              className="w-full text-slate-400 text-sm hover:text-slate-600 transition"
            >
              Maybe later, keep my standard plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumUpsell;
