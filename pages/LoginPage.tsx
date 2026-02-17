
import React, { useState } from 'react';
import { apiService } from '../services/apiService';
import { Subscriber } from '../types';

interface LoginPageProps {
  onAuthSuccess: (sub: Subscriber) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onAuthSuccess }) => {
  const [method, setMethod] = useState<'phone' | 'voucher'>('phone');
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await apiService.login(inputValue, method);
      if (res.success && res.subscriber) {
        onAuthSuccess(res.subscriber);
      } else {
        setError(res.message);
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-xl overflow-hidden border border-slate-200">
      <div className="p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-800">Welcome to SmartWiFi</h2>
          <p className="text-slate-500">Fast, secure internet access in seconds.</p>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-lg mb-6">
          <button
            onClick={() => setMethod('phone')}
            className={`flex-1 py-2 rounded-md transition text-sm font-medium ${method === 'phone' ? 'bg-white shadow text-blue-600' : 'text-slate-500'}`}
          >
            M-PESA / OTP
          </button>
          <button
            onClick={() => setMethod('voucher')}
            className={`flex-1 py-2 rounded-md transition text-sm font-medium ${method === 'voucher' ? 'bg-white shadow text-blue-600' : 'text-slate-500'}`}
          >
            Voucher Code
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              {method === 'phone' ? 'Phone Number (254...)' : 'Voucher Code'}
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <i className={`fas ${method === 'phone' ? 'fa-phone' : 'fa-ticket'}`}></i>
              </span>
              <input
                type="text"
                required
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={method === 'phone' ? '07XXXXXXXX' : 'Enter 12-digit code'}
                className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm flex items-center">
              <i className="fas fa-exclamation-circle mr-2"></i>
              {error}
            </div>
          )}

          <button
            disabled={loading}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2 disabled:bg-blue-400"
          >
            {loading ? (
              <i className="fas fa-spinner fa-spin"></i>
            ) : (
              <>
                <span>Connect Now</span>
                <i className="fas fa-arrow-right"></i>
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-slate-100">
          <p className="text-xs text-center text-slate-400">
            By connecting, you agree to our <a href="#" className="underline">Terms of Service</a>.
            Unauthorized access is strictly prohibited.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
