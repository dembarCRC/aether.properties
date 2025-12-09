import React from 'react';
import { Home, TrendingUp, Users, Wallet, ArrowRight, PlayCircle } from 'lucide-react';
import Link from 'next/link';

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-100 flex flex-col">
      
      {/* Navigation Bar */}
      <nav className="flex items-center justify-between px-6 py-6 border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        
        {/* LOGO FIX: Increased size to w-10 (40px) and text to 2xl */}
        <div className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
          <div className="bg-blue-600 p-2.5 rounded-xl text-white shadow-lg shadow-blue-600/20">
            {/* Icon size increased */}
            <Home className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2.5} />
          </div>
          {/* Text size increased */}
          <span className="text-xl md:text-2xl font-bold tracking-tight text-gray-900">
            Aether Properties
          </span>
        </div>

        {/* Desktop Menu - Disabled as requested */}
        <div className="hidden md:flex items-center gap-8 font-medium text-gray-400 text-sm md:text-base cursor-not-allowed select-none">
          <span className="hover:text-gray-600">Properties</span>
          <span className="hover:text-gray-600">Dashboard</span>
          <span className="hover:text-gray-600">How It Works</span>
        </div>

        {/* Action Button */}
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg active:scale-95">
          <Wallet className="w-5 h-5" />
          <span>Connect Wallet</span>
        </button>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow max-w-7xl mx-auto px-6 pt-20 pb-24 text-center">
        
        {/* Live Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-semibold mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Investor Preview Live
        </div>

        {/* Headlines */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-6 leading-[1.1]">
          Own Premium Real Estate <br />
          <span className="text-blue-600">
            Live The Lifestyle
          </span>
        </h1>

        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Fractional ownership meets experiential utility. Invest from <span className="text-gray-900 font-semibold">$100</span>, earn passive income, or stay at properties you own.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <button className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-xl shadow-blue-600/20 transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
            Explore Properties
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2">
            <PlayCircle className="w-5 h-5" />
            How It Works
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            icon={<Wallet className="w-6 h-6 text-emerald-600" />}
            value="$6M"
            label="Total Value Locked"
            trend="+12% this month"
            trendColor="bg-emerald-100 text-emerald-700"
          />
          <StatCard 
            icon={<Home className="w-6 h-6 text-blue-600" />}
            value="3"
            label="Active Properties"
            trend="New drop Friday"
            trendColor="bg-blue-100 text-blue-700"
          />
          <StatCard 
            icon={<TrendingUp className="w-6 h-6 text-indigo-600" />}
            value="8%"
            label="Average APY"
            trend="Stable returns"
            trendColor="bg-indigo-100 text-indigo-700"
          />
          <StatCard 
            icon={<Users className="w-6 h-6 text-purple-600" />}
            value="247"
            label="Active Investors"
            trend="+24 this week"
            trendColor="bg-purple-100 text-purple-700"
          />
        </div>
      </main>
    </div>
  );
}

// Helper Component for Stats
function StatCard({ icon, value, label, trend, trendColor }: { icon: any, value: string, label: string, trend: string, trendColor: string }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all text-left group cursor-default">
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-gray-50 rounded-xl group-hover:bg-blue-50 transition-colors">
          {icon}
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-lg ${trendColor}`}>
          {trend}
        </span>
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
      <div className="text-gray-500 font-medium">{label}</div>
    </div>
  );
}