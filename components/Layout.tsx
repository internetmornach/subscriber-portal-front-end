
import React from 'react';
import { THEME_COLORS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className={`${THEME_COLORS.primary} text-white shadow-lg p-4 sticky top-0 z-50`}>
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <i className="fas fa-wifi text-2xl"></i>
            <h1 className="text-xl font-bold tracking-tight">SmartWiFi Control</h1>
          </div>
          <div className="hidden md:block text-sm opacity-80 italic">
            High-speed Access for gitaru community
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="bg-slate-800 text-slate-400 p-6 mt-8">
        <div className="container mx-auto text-center space-y-2">
          <p className="text-sm">&copy; 2025 SmartWiFi Control System. All Rights Reserved.</p>
          <div className="flex justify-center space-x-4 text-xs">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
            <a href="#" className="hover:text-white transition">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
