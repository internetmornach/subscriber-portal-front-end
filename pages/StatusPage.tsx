
import React, { useEffect, useState } from 'react';
import { Subscriber } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface StatusPageProps {
  subscriber: Subscriber;
}

const mockSpeedData = [
  { time: '12:00', speed: 12 },
  { time: '12:01', speed: 45 },
  { time: '12:02', speed: 38 },
  { time: '12:03', speed: 52 },
  { time: '12:04', speed: 48 },
  { time: '12:05', speed: 50 },
];

const StatusPage: React.FC<StatusPageProps> = ({ subscriber }) => {
  const [timeLeft, setTimeLeft] = useState('29d 23h 58m');
  const [activeDevices, setActiveDevices] = useState(1);

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
          <div className="text-slate-400 text-xs font-bold uppercase mb-2">Time Remaining</div>
          <div className="text-3xl font-bold text-blue-600">{timeLeft}</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
          <div className="text-slate-400 text-xs font-bold uppercase mb-2">Status</div>
          <div className="flex items-center justify-center">
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              CONNECTED
            </span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
          <div className="text-slate-400 text-xs font-bold uppercase mb-2">Plan</div>
          <div className="text-xl font-bold text-slate-800 uppercase">Premium Monthly</div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-slate-800">Current Bandwidth Usage (Mbps)</h3>
          <div className="flex items-center text-slate-400 text-xs">
            <i className="fas fa-sync-alt mr-2 animate-spin-slow"></i>
            Real-time updates
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockSpeedData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Line type="monotone" dataKey="speed" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Device Management</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                <i className="fas fa-mobile-alt"></i>
              </div>
              <div>
                <p className="font-bold text-slate-800">My Primary Device</p>
                <p className="text-xs text-slate-400">MAC: AA:BB:CC:DD:EE:FF</p>
              </div>
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase">Current Device</span>
          </div>
          <button className="w-full border-2 border-dashed border-slate-200 p-4 rounded-xl text-slate-400 hover:border-blue-300 hover:text-blue-500 transition flex items-center justify-center space-x-2">
            <i className="fas fa-plus"></i>
            <span className="font-medium text-sm">Add New Device (+ KES 200/device)</span>
          </button>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => window.location.href = '#/'}
          className="text-slate-400 hover:text-red-500 text-sm font-medium flex items-center"
        >
          <i className="fas fa-sign-out-alt mr-2"></i>
          Disconnect Session
        </button>
      </div>
    </div>
  );
};

export default StatusPage;
