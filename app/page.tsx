import React from 'react';
import { TrendingUp, Users, Wallet, ArrowRight, PlayCircle, Home } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 flex flex-col">
      
      {/* Navigation Bar */}
      <nav className="flex items-center justify-between px-6 py-6 border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        
        {/* LOGO SECTION - Now using Image */}
        <div className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
          {/* OPTION A: Use your uploaded Image Logo 
             Ensure you have a file named 'logo.png' in your public folder
          */}
          <div className="relative w-10 h-10 md:w-12 md:h-12">
            {/* If your logo isn't loading, uncomment the next line to debug or swap back to the Icon */}
            {/* <Home className="w-8 h-8 text-blue-600" /> */} 
            
            {/* Make sure to add 'logo.png' to your public folder! */}
            <Image 
              src="/logo.png" 
              alt="Aether Logo" 
              fill
              className="object-contain"
              priority
            />
          </div>
          
          <span className="text-xl md:text-2xl font-bold tracking-tight text-slate-900">
            Aether Properties
          </span>
        </div>

        {/* Desktop Menu - DISABLED */}
        <div className="hidden md:flex items-center gap-8 font-medium text-slate-400 text-sm md:text-base cursor-not-allowed select-none">
          <span className="hover:text-slate-400">Properties</span>
          <span className="hover:text-slate-400">Dashboard</span>
          <span className="hover:text-slate-400">How It Works</span>
        </div>

        {/* Action Button */}
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg active:scale-95">
          <Wallet className="w-5 h-5" />
          <span>Connect Wallet</span>
        </button>
      </nav>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-6 pt-20 pb-24 text-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-semibold mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Investor Preview Live
        </div>

        {/* Headlines */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 leading-[1.1]">
          Own Premium Real Estate <br />
          <span className="text-blue-600">
            Live The Lifestyle
          </span>
        </h1>

        <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Fractional ownership meets experiential utility. Invest from <span className="text-slate-900 font-semibold">$100</span>, earn passive income, or stay at properties you own.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <button className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-xl shadow-blue-600/20 transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
            Explore Properties
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2">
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

      {/* FOOTER SECTION */}
      <footer className="bg-slate-50 text-slate-500 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Brand Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="relative w-6 h-6">
                    {/* Using Image here too for consistency */}
                    <Image src="/logo.png" alt="logo" fill className="object-contain" />
                </div>
                <span className="text-2xl font-bold text-slate-900 tracking-tight">aether</span>
              </div>
              <p className="text-sm text-slate-500">
                Fractional ownership meets experiential utility. Invest in premium real estate worldwide.
              </p>
            </div>

            {/* Quick Links - DISABLED */}
            <div>
              <h3 className="text-slate-900 font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-sm pointer-events-none opacity-60 select-none">
                <li><Link href="#" className="hover:text-blue-600 transition">Browse Properties</Link></li>
                <li><Link href="#" className="hover:text-blue-600 transition">How it Works</Link></li>
                <li><Link href="#" className="hover:text-blue-600 transition">Pricing</Link></li>
              </ul>
            </div>

            {/* Company - DISABLED */}
            <div>
              <h3 className="text-slate-900 font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm pointer-events-none opacity-60 select-none">
                <li><Link href="#" className="hover:text-blue-600 transition">About Us</Link></li>
                <li><Link href="#" className="hover:text-blue-600 transition">Contact</Link></li>
                <li><Link href="#" className="hover:text-blue-600 transition">Careers</Link></li>
              </ul>
            </div>

            {/* Legal - DISABLED */}
            <div>
              <h3 className="text-slate-900 font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm pointer-events-none opacity-60 select-none">
                <li><Link href="#" className="hover:text-blue-600 transition">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-blue-600 transition">Terms of Service</Link></li>
                <li><Link href="#" className="hover:text-blue-600 transition">Investment Disclaimer</Link></li>
              </ul>
            </div>
            
          </div>

          <div className="border-t border-slate-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400">
            <p>&copy; {new Date().getFullYear()} Aether Properties. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0 pointer-events-none opacity-60">
              <span className="hover:text-blue-600 transition cursor-not-allowed">Twitter</span>
              <span className="hover:text-blue-600 transition cursor-not-allowed">LinkedIn</span>
              <span className="hover:text-blue-600 transition cursor-not-allowed">Instagram</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Helper Component for Stats
function StatCard({ icon, value, label, trend, trendColor }: { icon: any, value: string, label: string, trend: string, trendColor: string }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all text-left group cursor-default">
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-blue-50 transition-colors">
          {icon}
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-lg ${trendColor}`}>
          {trend}
        </span>
      </div>
      <div className="text-3xl font-bold text-slate-900 mb-1">{value}</div>
      <div className="text-slate-500 font-medium">{label}</div>
    </div>
  );
}