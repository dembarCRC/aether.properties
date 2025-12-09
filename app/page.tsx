'use client';
import React, { useState } from 'react';
import { Home, TrendingUp, Users, Menu, X, DollarSign } from 'lucide-react';

export default function AetherProperties() {
  const [page, setPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Simple Navigation Bar
  const NavBar = () => (
    <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-sm z-50 border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setPage('home')}>
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
              <Home className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
              Aether Properties
            </span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => setPage('properties')} className="text-gray-300 hover:text-white transition">Properties</button>
            <button onClick={() => setPage('dashboard')} className="text-gray-300 hover:text-white transition">Dashboard</button>
            <button className="bg-gradient-to-r from-purple-500 to-blue-600 px-6 py-2 rounded-lg text-white font-semibold hover:opacity-90 transition">
              Join Waitlist
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black/95 border-t border-purple-500/20 px-4 py-4 space-y-3">
            <button onClick={() => { setPage('properties'); setMobileMenuOpen(false); }} className="block w-full text-left text-gray-300">Properties</button>
            <button onClick={() => { setPage('dashboard'); setMobileMenuOpen(false); }} className="block w-full text-left text-gray-300">Dashboard</button>
        </div>
      )}
    </nav>
  );

  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-900/20 to-black pt-32 pb-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <div className="inline-block mb-6 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full">
          <span className="text-purple-400 text-sm font-semibold">DEMO MODE - Investor Preview</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
          Own Premium Real Estate<br />Live The Lifestyle
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
          Fractional ownership meets experiential utility. Invest from $100, earn passive income, or stay at properties you own.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => setPage('properties')} className="bg-gradient-to-r from-purple-500 to-blue-600 px-8 py-4 rounded-lg text-white font-bold text-lg hover:opacity-90 transition">
                Explore Properties
            </button>
        </div>
        
        {/* Stats Grid */}
        <div className="max-w-6xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
                { label: 'Total Value', value: '$6M', icon: DollarSign },
                { label: 'Properties', value: '3', icon: Home },
                { label: 'Avg APY', value: '8%', icon: TrendingUp },
                { label: 'Investors', value: '247', icon: Users }
            ].map((stat, i) => (
                <div key={i} className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/30 rounded-xl p-6 text-center">
                    <stat.icon className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-gray-400">{stat.label}</div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-black text-white min-h-screen">
      <NavBar />
      {page === 'home' && <HomePage />}
      {page === 'properties' && <div className="pt-32 text-center text-2xl">Properties Coming Soon</div>}
      {page === 'dashboard' && <div className="pt-32 text-center text-2xl">Dashboard Coming Soon</div>}
    </div>
  );
}