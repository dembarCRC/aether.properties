'use client';

import React, { useState } from 'react';
import { Home, TrendingUp, Users, Wallet, ArrowRight, PlayCircle, MapPin, Bed, Bath, Square, ArrowLeft, Globe, Database, Zap, Shield, X, AlertCircle, Menu } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

// --- DATA ---
const PROPERTIES = [
  {
    id: 1,
    title: "Villa Azure",
    location: "Canggu, Bali",
    country: "Indonesia",
    price: "$2,000,000",
    sharePrice: "$1",
    imageSrc: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
    beds: 4,
    baths: 5,
    sqft: "4,200",
    apy: 8,
    redemptions: 127
  },
  {
    id: 2,
    title: "Casa Luz",
    location: "Príncipe Real, Lisbon",
    country: "Portugal",
    price: "$1,800,000",
    sharePrice: "$1",
    imageSrc: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    beds: 3,
    baths: 3,
    sqft: "2,800",
    apy: 7,
    redemptions: 93
  },
  {
    id: 3,
    title: "Hacienda Sol",
    location: "Tulum, Mexico",
    country: "Mexico",
    price: "$2,200,000",
    sharePrice: "$1",
    imageSrc: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800",
    beds: 5,
    baths: 4,
    sqft: "5,500",
    apy: 9,
    redemptions: 81
  }
];

// Mock user data
const MOCK_USER = {
  name: "Alex Chen",
  email: "alex@example.com",
  totalTokens: 8500,
  totalValue: 8500,
  totalEarnings: 520,
  holdings: [
    {
      propertyId: 1,
      propertyName: "Villa Azure",
      location: "Canggu, Bali",
      tokens: 3500,
      staked: 2000,
      floating: 500,
      available: 1000,
      apy: 8,
      earnings: 160
    },
    {
      propertyId: 2,
      propertyName: "Casa Luz",
      location: "Lisbon, Portugal",
      tokens: 3000,
      staked: 2500,
      floating: 0,
      available: 500,
      apy: 7,
      earnings: 175
    },
    {
      propertyId: 3,
      propertyName: "Hacienda Sol",
      location: "Tulum, Mexico",
      tokens: 2000,
      staked: 0,
      floating: 1000,
      available: 1000,
      apy: 9,
      earnings: 0
    }
  ],
  floatingEquity: [
    {
      propertyId: 3,
      propertyName: "Hacienda Sol",
      tokens: 1000,
      type: 'pool' as const,
      depositDate: '2025-11-15',
      currentValue: 1050,
      earnings: 50
    }
  ],
  upcomingStays: [
    {
      propertyId: 1,
      propertyName: "Villa Azure",
      checkIn: "2026-02-15",
      checkOut: "2026-02-22",
      nights: 7,
      nftId: "#12345"
    }
  ]
};

export default function Page() {
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'buy' | 'stake' | 'redeem' | 'floating'>('buy');
  const [floatingMode, setFloatingMode] = useState<'resale' | 'pool'>('resale');
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'developers' | 'dashboard'>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // --- LOGIN MODAL ---
  const LoginModal = () => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
            <Wallet className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-3xl font-bold text-slate-900 mb-2">Welcome to Aether</h3>
          <p className="text-slate-600">Demo account - Click to explore the platform</p>
        </div>

        <div className="space-y-4 mb-6">
          <button 
            onClick={() => {
              setIsLoggedIn(true);
              setShowLoginModal(false);
              setCurrentPage('dashboard');
            }}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-3"
          >
            <Wallet className="w-5 h-5" />
            Connect Demo Wallet
          </button>
          
          <div className="text-center text-sm text-slate-500">
            Demo user: <strong>Alex Chen</strong><br />
            8,500 tokens across 3 properties
          </div>
        </div>

        <button 
          onClick={() => setShowLoginModal(false)}
          className="w-full py-3 text-slate-600 hover:text-slate-900 font-medium transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );

  // --- DASHBOARD PAGE ---
  if (currentPage === 'dashboard' && isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-white sticky top-0 z-50">
          <button 
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-bold transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
          <span className="font-bold text-lg">My Dashboard</span>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-sm text-slate-500">Logged in as</div>
              <div className="font-bold">{MOCK_USER.name}</div>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
              AC
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-6 py-12">
          {/* Portfolio Overview */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-slate-900 mb-8">Portfolio Overview</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="text-slate-500 text-sm mb-1">Total Tokens</div>
                <div className="text-3xl font-bold text-slate-900 mb-1">{MOCK_USER.totalTokens.toLocaleString()}</div>
                <div className="text-sm text-emerald-600">≈ ${MOCK_USER.totalValue.toLocaleString()}</div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="text-slate-500 text-sm mb-1 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  Total Earnings
                </div>
                <div className="text-3xl font-bold text-emerald-600 mb-1">${MOCK_USER.totalEarnings}</div>
                <div className="text-sm text-slate-500">All time</div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="text-slate-500 text-sm mb-1">Properties</div>
                <div className="text-3xl font-bold text-slate-900 mb-1">{MOCK_USER.holdings.length}</div>
                <div className="text-sm text-slate-500">Active investments</div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="text-slate-500 text-sm mb-1">Upcoming Stays</div>
                <div className="text-3xl font-bold text-blue-600 mb-1">{MOCK_USER.upcomingStays.length}</div>
                <div className="text-sm text-slate-500">Booked</div>
              </div>
            </div>
          </div>

          {/* Property Holdings */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">My Properties</h2>
            <div className="space-y-4">
              {MOCK_USER.holdings.map((holding) => (
                <div key={holding.propertyId} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">{holding.propertyName}</h3>
                      <div className="flex items-center text-slate-500 text-sm">
                        <MapPin className="w-4 h-4 mr-1" />
                        {holding.location}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-slate-500 text-sm">Total Holdings</div>
                      <div className="text-2xl font-bold text-slate-900">{holding.tokens.toLocaleString()}</div>
                      <div className="text-sm text-slate-500">tokens</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-slate-50 rounded-xl p-4">
                      <div className="flex items-center gap-2 text-slate-500 text-xs mb-2">
                        <TrendingUp className="w-4 h-4" />
                        Staked
                      </div>
                      <div className="text-lg font-bold text-slate-900">{holding.staked.toLocaleString()}</div>
                      <div className="text-xs text-emerald-600 mt-1">{holding.apy}% APY</div>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-4">
                      <div className="flex items-center gap-2 text-slate-500 text-xs mb-2">
                        <Zap className="w-4 h-4" />
                        Floating
                      </div>
                      <div className="text-lg font-bold text-slate-900">{holding.floating.toLocaleString()}</div>
                      <div className="text-xs text-purple-600 mt-1">
                        {holding.floating > 0 ? 'In pool' : 'None'}
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-4">
                      <div className="flex items-center gap-2 text-slate-500 text-xs mb-2">
                        <Wallet className="w-4 h-4" />
                        Available
                      </div>
                      <div className="text-lg font-bold text-slate-900">{holding.available.toLocaleString()}</div>
                      <div className="text-xs text-slate-500 mt-1">Ready to use</div>
                    </div>

                    <div className="bg-emerald-50 rounded-xl p-4">
                      <div className="text-emerald-700 text-xs mb-2">Earnings</div>
                      <div className="text-lg font-bold text-emerald-600">${holding.earnings}</div>
                      <div className="text-xs text-emerald-600 mt-1">This period</div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => {
                        setSelectedProperty(PROPERTIES.find(p => p.id === holding.propertyId));
                        setActiveTab('stake');
                      }}
                      className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors"
                    >
                      Stake More
                    </button>
                    <button 
                      onClick={() => {
                        setSelectedProperty(PROPERTIES.find(p => p.id === holding.propertyId));
                        setActiveTab('redeem');
                      }}
                      className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
                    >
                      Book Stay
                    </button>
                    <button 
                      onClick={() => {
                        setSelectedProperty(PROPERTIES.find(p => p.id === holding.propertyId));
                        setActiveTab('floating');
                      }}
                      className="flex-1 py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition-colors"
                    >
                      Manage Floating
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Floating Equity Summary */}
          {MOCK_USER.floatingEquity.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Floating Equity Positions</h2>
              <div className="space-y-4">
                {MOCK_USER.floatingEquity.map((position, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 border border-purple-200">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="inline-block px-3 py-1 bg-purple-600 text-white text-xs font-bold rounded-full mb-2">
                          {position.type === 'pool' ? '🏊 POOLED' : '💰 FOR SALE'}
                        </div>
                        <h3 className="text-lg font-bold text-slate-900">{position.propertyName}</h3>
                        <div className="text-sm text-slate-600">Deposited {new Date(position.depositDate).toLocaleDateString()}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-slate-600">Position Value</div>
                        <div className="text-2xl font-bold text-slate-900">{position.tokens.toLocaleString()}</div>
                        <div className="text-sm text-slate-600">tokens</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-white rounded-xl p-4">
                        <div className="text-slate-500 text-xs mb-1">Initial Value</div>
                        <div className="text-lg font-bold text-slate-900">${position.tokens.toLocaleString()}</div>
                      </div>
                      <div className="bg-white rounded-xl p-4">
                        <div className="text-slate-500 text-xs mb-1">Current Value</div>
                        <div className="text-lg font-bold text-emerald-600">${position.currentValue.toLocaleString()}</div>
                      </div>
                      <div className="bg-white rounded-xl p-4">
                        <div className="text-slate-500 text-xs mb-1">Earnings</div>
                        <div className="text-lg font-bold text-emerald-600">+${position.earnings}</div>
                      </div>
                    </div>

                    <button className="w-full mt-4 py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition-colors">
                      Withdraw from Pool
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upcoming Stays */}
          {MOCK_USER.upcomingStays.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Upcoming Stays</h2>
              <div className="space-y-4">
                {MOCK_USER.upcomingStays.map((stay, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full mb-2">
                          CONFIRMED
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">{stay.propertyName}</h3>
                        <div className="flex items-center gap-6 text-sm text-slate-600">
                          <div>
                            <span className="text-slate-500">Check-in:</span> <strong>{new Date(stay.checkIn).toLocaleDateString()}</strong>
                          </div>
                          <div>
                            <span className="text-slate-500">Check-out:</span> <strong>{new Date(stay.checkOut).toLocaleDateString()}</strong>
                          </div>
                          <div>
                            <span className="text-slate-500">Nights:</span> <strong>{stay.nights}</strong>
                          </div>
                        </div>
                        <div className="mt-3 text-xs text-slate-500">
                          Stay NFT: <span className="font-mono font-bold text-blue-600">{stay.nftId}</span>
                        </div>
                      </div>
                      <button className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button 
                onClick={() => setCurrentPage('home')}
                className="py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors"
              >
                Browse More Properties
              </button>
              <button className="py-4 border-2 border-slate-200 text-slate-700 rounded-xl font-bold hover:border-slate-300 transition-colors">
                Transaction History
              </button>
              <button className="py-4 border-2 border-slate-200 text-slate-700 rounded-xl font-bold hover:border-slate-300 transition-colors">
                Account Settings
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // --- DISCLAIMER MODAL ---
  const DisclaimerModal = () => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl">
        <div className="flex items-start gap-4 mb-6">
          <div className="bg-amber-100 p-3 rounded-xl">
            <AlertCircle className="w-6 h-6 text-amber-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Floating Equity Disclaimer</h3>
            <p className="text-slate-600 leading-relaxed">
              Floating Equity is <strong>user-facilitated</strong>. The platform enables transactions only. 
              You assume all risks and rewards associated with resale or pool deposits. 
              No guarantees are provided on liquidity, yields, or redemption priority.
            </p>
            <p className="text-slate-600 leading-relaxed mt-4">
              By proceeding, you acknowledge that you have read and agree to our Terms of Service.
            </p>
          </div>
        </div>
        <button 
          onClick={() => setShowDisclaimer(false)}
          className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors"
        >
          I Understand
        </button>
      </div>
    </div>
  );

  // --- DEVELOPERS PAGE ---
  if (currentPage === 'developers') {
    return (
      <div className="min-h-screen bg-white text-slate-900 font-sans">
        <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white sticky top-0 z-50">
          <button 
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-bold transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
          <span className="font-bold text-lg">For Developers</span>
          <div className="w-20"></div>
        </nav>

        <main className="max-w-7xl mx-auto px-6 py-20">
          {/* Hero */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-bold mb-6">
              <Database className="w-4 h-4" />
              Data-as-a-Service (DaaS)
            </div>
            <h1 className="text-6xl font-extrabold text-slate-900 mb-6">
              Proprietary Market Intelligence<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                For Real Estate Developers
              </span>
            </h1>
            <p className="text-2xl text-slate-500 max-w-3xl mx-auto">
              Access on-chain demand data showing where digital nomads actually want to live. 
              Make data-driven decisions for your next development.
            </p>
          </div>

          {/* Heat Map Visualization */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Live Demand Heat Map</h2>
            <div className="bg-slate-100 rounded-3xl p-12 border border-slate-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <div className="text-4xl mb-4">🔥</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Canggu, Bali</h3>
                  <div className="text-3xl font-bold text-red-600 mb-2">127</div>
                  <p className="text-slate-500">Redemptions (3 months)</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <div className="text-4xl mb-4">🔥</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Príncipe Real, Lisbon</h3>
                  <div className="text-3xl font-bold text-orange-600 mb-2">93</div>
                  <p className="text-slate-500">Redemptions (3 months)</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <div className="text-4xl mb-4">🔥</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Tulum, Mexico</h3>
                  <div className="text-3xl font-bold text-amber-600 mb-2">81</div>
                  <p className="text-slate-500">Redemptions (3 months)</p>
                </div>
              </div>
              <p className="text-center text-slate-500 mt-8 text-sm">
                Real-time on-chain data showing actual digital nomad demand patterns
              </p>
            </div>
          </div>

          {/* Subscription Tiers */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Subscription Plans</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Starter */}
              <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 hover:border-blue-600 transition-all">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Starter</h3>
                <div className="text-4xl font-bold text-slate-900 mb-1">$5K<span className="text-lg text-slate-500">/mo</span></div>
                <p className="text-slate-500 mb-8">Essential market insights</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span className="text-slate-600">Monthly heat maps</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span className="text-slate-600">Top 20 locations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span className="text-slate-600">Basic demand trends</span>
                  </li>
                </ul>
                <button className="w-full py-3 border-2 border-slate-900 text-slate-900 rounded-xl font-bold hover:bg-slate-900 hover:text-white transition-colors">
                  Get Started
                </button>
              </div>

              {/* Professional */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-8 text-white transform scale-105 shadow-2xl">
                <div className="bg-white/20 rounded-full px-3 py-1 text-xs font-bold w-fit mb-4">MOST POPULAR</div>
                <h3 className="text-2xl font-bold mb-2">Professional</h3>
                <div className="text-4xl font-bold mb-1">$25K<span className="text-lg opacity-80">/mo</span></div>
                <p className="opacity-90 mb-8">Advanced analytics & API</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-2">
                    <span className="font-bold">✓</span>
                    <span>Real-time heat maps</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold">✓</span>
                    <span>Full location data</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold">✓</span>
                    <span>Predictive demand modeling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold">✓</span>
                    <span>API access</span>
                  </li>
                </ul>
                <button className="w-full py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-slate-100 transition-colors">
                  Get Started
                </button>
              </div>

              {/* Enterprise */}
              <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 hover:border-blue-600 transition-all">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Enterprise</h3>
                <div className="text-4xl font-bold text-slate-900 mb-1">$50K<span className="text-lg text-slate-500">/mo</span></div>
                <p className="text-slate-500 mb-8">White-glove service</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span className="text-slate-600">Everything in Professional</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span className="text-slate-600">Custom analysis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span className="text-slate-600">Co-development opportunities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span className="text-slate-600">Dedicated success manager</span>
                  </li>
                </ul>
                <button className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors">
                  Contact Sales
                </button>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-12 text-center text-white">
            <h2 className="text-4xl font-bold mb-4">6 Months Free for Pilot Partners</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Be among the first developers to access our proprietary demand intelligence. 
              Limited spots available.
            </p>
            <button className="bg-white text-slate-900 px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-colors">
              Schedule a Demo
            </button>
          </div>
        </main>
      </div>
    );
  }

  // --- PROPERTY DETAILS VIEW ---
  if (selectedProperty) {
    return (
      <div className="min-h-screen bg-white text-slate-900 font-sans">
        <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white sticky top-0 z-50">
          <button 
            onClick={() => setSelectedProperty(null)}
            className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-bold transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Marketplace
          </button>
          <span className="font-bold text-lg">{selectedProperty.title}</span>
          <div className="w-20"></div>
        </nav>

        <main className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="relative h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl">
               <img 
                 src={selectedProperty.imageSrc} 
                 alt={selectedProperty.title} 
                 className="w-full h-full object-cover"
               />
            </div>
            
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <div className="inline-block px-4 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm font-bold">
                  OPEN FOR FUNDING
                </div>
                <div className="inline-block px-4 py-1 rounded-full bg-red-100 text-red-700 text-sm font-bold flex items-center gap-1">
                  <span className="animate-pulse">🔥</span>
                  {selectedProperty.redemptions} Redemptions
                </div>
              </div>
              
              <h1 className="text-5xl font-extrabold text-slate-900 mb-2">{selectedProperty.title}</h1>
              <div className="flex items-center text-slate-500 text-xl mb-8">
                <MapPin className="w-5 h-5 mr-2" />
                {selectedProperty.location}, {selectedProperty.country}
              </div>

              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="p-4 bg-slate-50 rounded-2xl text-center">
                  <span className="block text-2xl font-bold text-slate-900">{selectedProperty.beds}</span>
                  <span className="text-slate-500 text-sm">Bedrooms</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl text-center">
                  <span className="block text-2xl font-bold text-slate-900">{selectedProperty.baths}</span>
                  <span className="text-slate-500 text-sm">Bathrooms</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl text-center">
                  <span className="block text-2xl font-bold text-slate-900">{selectedProperty.sqft}</span>
                  <span className="text-slate-500 text-sm">Sq Ft</span>
                </div>
              </div>

              {/* Investment Options Tabs */}
              <div className="p-8 border border-slate-200 rounded-3xl bg-white shadow-lg">
                <div className="flex gap-2 mb-6 border-b border-slate-200">
                  <button 
                    onClick={() => setActiveTab('buy')}
                    className={`flex-1 py-3 font-bold transition-colors ${activeTab === 'buy' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-400'}`}
                  >
                    Buy
                  </button>
                  <button 
                    onClick={() => setActiveTab('stake')}
                    className={`flex-1 py-3 font-bold transition-colors ${activeTab === 'stake' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-400'}`}
                  >
                    Stake
                  </button>
                  <button 
                    onClick={() => setActiveTab('redeem')}
                    className={`flex-1 py-3 font-bold transition-colors ${activeTab === 'redeem' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-400'}`}
                  >
                    Redeem
                  </button>
                  <button 
                    onClick={() => setActiveTab('floating')}
                    className={`flex-1 py-3 font-bold transition-colors relative ${activeTab === 'floating' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-400'}`}
                  >
                    Floating
                    <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-xs px-1.5 py-0.5 rounded-full">NEW</span>
                  </button>
                </div>

                {/* Buy Tab */}
                {activeTab === 'buy' && (
                  <div>
                    <div className="flex justify-between items-end mb-6">
                       <div>
                          <p className="text-slate-500 font-medium mb-1">Total Property Value</p>
                          <p className="text-3xl font-extrabold text-slate-900">{selectedProperty.price}</p>
                       </div>
                       <div className="text-right">
                          <p className="text-slate-500 font-medium mb-1">Token Price</p>
                          <p className="text-3xl font-bold text-blue-600">{selectedProperty.sharePrice}</p>
                       </div>
                    </div>
                    <input 
                      type="number" 
                      placeholder="Amount ($)"
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl mb-4 font-semibold text-lg focus:border-blue-600 focus:outline-none"
                    />
                    <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-blue-600/30">
                      Buy Tokens (Demo)
                    </button>
                  </div>
                )}

                {/* Stake Tab */}
                {activeTab === 'stake' && (
                  <div>
                    <p className="text-slate-600 mb-4">Stake tokens to earn <span className="font-bold text-emerald-600">{selectedProperty.apy}% APY</span> from rental income</p>
                    <input 
                      type="number" 
                      placeholder="Tokens to stake"
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl mb-4 font-semibold text-lg focus:border-blue-600 focus:outline-none"
                    />
                    <button className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-lg transition-all shadow-lg">
                      Stake Tokens (Demo)
                    </button>
                  </div>
                )}

                {/* Redeem Tab */}
                {activeTab === 'redeem' && (
                  <div>
                    <p className="text-slate-600 mb-4">Redeem tokens for stays at this property</p>
                    <input 
                      type="number" 
                      placeholder="Number of nights"
                      defaultValue={7}
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl mb-4 font-semibold text-lg focus:border-blue-600 focus:outline-none"
                    />
                    <div className="text-sm text-slate-500 mb-4">
                      Cost: <span className="text-slate-900 font-bold">5,000 tokens</span> (~$5,000)
                    </div>
                    <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg transition-all shadow-lg">
                      Book Stay (Demo)
                    </button>
                  </div>
                )}

                {/* Floating Equity Tab */}
                {activeTab === 'floating' && (
                  <div>
                    <div className="flex gap-3 mb-6">
                      <button 
                        onClick={() => setFloatingMode('resale')}
                        className={`flex-1 py-3 rounded-xl font-bold transition-all ${floatingMode === 'resale' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}
                      >
                        Resale
                      </button>
                      <button 
                        onClick={() => setFloatingMode('pool')}
                        className={`flex-1 py-3 rounded-xl font-bold transition-all ${floatingMode === 'pool' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}
                      >
                        Pool
                      </button>
                    </div>

                    {floatingMode === 'resale' && (
                      <div>
                        <p className="text-slate-600 mb-4">List your partial stake for instant liquidity</p>
                        <input 
                          type="number" 
                          placeholder="Tokens to list"
                          className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl mb-3 font-semibold text-lg focus:border-blue-600 focus:outline-none"
                        />
                        <input 
                          type="number" 
                          placeholder="Your asking price"
                          className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl mb-4 font-semibold text-lg focus:border-blue-600 focus:outline-none"
                        />
                        <div className="text-sm text-slate-500 mb-4">Platform fee: 1-2%</div>
                        <button 
                          onClick={() => setShowDisclaimer(true)}
                          className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold text-lg transition-all shadow-lg"
                        >
                          List for Resale (Demo)
                        </button>
                      </div>
                    )}

                    {floatingMode === 'pool' && (
                      <div>
                        <p className="text-slate-600 mb-4">Deposit into aether.yield for compounded returns</p>
                        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-4">
                          <div className="font-bold text-emerald-900 mb-1">Benefits:</div>
                          <ul className="text-sm text-emerald-800 space-y-1">
                            <li>• {selectedProperty.apy}% APY + compounding</li>
                            <li>• Priority booking access</li>
                            <li>• Withdraw anytime</li>
                          </ul>
                        </div>
                        <input 
                          type="number" 
                          placeholder="Tokens to pool"
                          className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl mb-4 font-semibold text-lg focus:border-blue-600 focus:outline-none"
                        />
                        <button 
                          onClick={() => setShowDisclaimer(true)}
                          className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold text-lg transition-all shadow-lg"
                        >
                          Deposit to Pool (Demo)
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>

        {showDisclaimer && <DisclaimerModal />}
      </div>
    );
  }

  // --- MAIN LIST VIEW ---
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 flex flex-col">
      
      {/* Navigation Bar */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white/95 backdrop-blur-md sticky top-0 z-50">
        
        <Link href="/" className="flex items-center gap-4 hover:opacity-90 transition-opacity">
          <div className="relative w-72 h-72">
            <Image 
              src="/logo.png" 
              alt="Aether Properties" 
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-10 font-medium text-slate-500 text-lg">
          <Link href="#" className="hover:text-blue-600 transition-colors">Marketplace</Link>
          <button onClick={() => setCurrentPage('developers')} className="hover:text-blue-600 transition-colors">For Developers</button>
          <Link href="#" className="hover:text-blue-600 transition-colors">About</Link>
          {isLoggedIn && (
            <button onClick={() => setCurrentPage('dashboard')} className="hover:text-blue-600 transition-colors font-bold text-blue-600">
              Dashboard
            </button>
          )}
        </div>

        {!isLoggedIn ? (
          <button 
            onClick={() => setShowLoginModal(true)}
            className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-blue-600/30 active:scale-95"
          >
            <Wallet className="w-5 h-5" />
            <span>Connect Wallet</span>
          </button>
        ) : (
          <button 
            onClick={() => setCurrentPage('dashboard')}
            className="hidden sm:flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-xl font-bold text-lg transition-all shadow-lg active:scale-95"
          >
            <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-xs font-bold">
              AC
            </div>
            <span>Dashboard</span>
          </button>
        )}
        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-slate-900"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200">
          <div className="px-6 py-4 space-y-3">
            <Link href="#" onClick={() => setMobileMenuOpen(false)} className="block text-slate-600 hover:text-blue-600 py-2 font-medium">
              Marketplace
            </Link>
            <button onClick={() => { setCurrentPage('developers'); setMobileMenuOpen(false); }} className="block w-full text-left text-slate-600 hover:text-blue-600 py-2 font-medium">
              For Developers
            </button>
            <Link href="#" onClick={() => setMobileMenuOpen(false)} className="block text-slate-600 hover:text-blue-600 py-2 font-medium">
              About
            </Link>
            {isLoggedIn && (
              <button onClick={() => { setCurrentPage('dashboard'); setMobileMenuOpen(false); }} className="block w-full text-left text-blue-600 hover:text-blue-700 py-2 font-bold">
                Dashboard
              </button>
            )}
            <div className="pt-3 border-t border-slate-200">
              {!isLoggedIn ? (
                <button 
                  onClick={() => { setShowLoginModal(true); setMobileMenuOpen(false); }}
                  className="w-full bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Wallet className="w-5 h-5" />
                  Connect Wallet
                </button>
              ) : (
                <button 
                  onClick={() => { setCurrentPage('dashboard'); setMobileMenuOpen(false); }}
                  className="w-full bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
                >
                  <div className="w-5 h-5 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-xs font-bold">
                    AC
                  </div>
                  Go to Dashboard
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <main className="flex-grow">
        
        {/* HERO SECTION */}
        <section className="max-w-7xl mx-auto px-6 pt-20 pb-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-bold mb-8">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
            </span>
            Investor Preview Live
          </div>

          <h1 className="text-6xl md:text-8xl font-extrabold text-slate-900 tracking-tight mb-8 leading-[1.1]">
            Own Premium <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Real Estate
            </span>
          </h1>

          <p className="text-2xl text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            Fractional ownership meets experiential utility. <br className="hidden md:block"/>
            Earn passive income OR stay at properties you own.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24">
            <Link href="#properties" className="w-full sm:w-auto px-10 py-5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold text-xl shadow-2xl shadow-slate-900/20 transition-all hover:-translate-y-1 flex items-center justify-center gap-3">
              View Properties
              <ArrowRight className="w-6 h-6" />
            </Link>
            <button className="w-full sm:w-auto px-10 py-5 bg-white text-slate-700 border-2 border-slate-200 hover:border-slate-300 rounded-2xl font-bold text-xl transition-all flex items-center justify-center gap-3">
              <PlayCircle className="w-6 h-6" />
              How It Works
            </button>
          </div>

          {/* UPDATED STATS GRID - Matching v3.2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard icon={<Globe className="w-8 h-8 text-emerald-600" />} value="$2.7T" label="Market Intersection" />
            <StatCard icon={<Users className="w-8 h-8 text-blue-600" />} value="40M" label="Digital Nomads" />
            <StatCard icon={<TrendingUp className="w-8 h-8 text-indigo-600" />} value="6-10%" label="APY Range" />
            <StatCard icon={<Database className="w-8 h-8 text-purple-600" />} value="$50K" label="DaaS Revenue/mo" />
          </div>
        </section>

        {/* COMPETITIVE MOAT SECTION - NEW */}
        <section className="bg-gradient-to-br from-slate-900 to-slate-800 py-24 text-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Our Unfair Advantage</h2>
              <p className="text-xl text-slate-300">Four moats that make us impossible to replicate</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all">
                <Database className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Data Network Effect</h3>
                <p className="text-slate-300 text-sm mb-3">Every booking creates proprietary demand data</p>
                <div className="text-xs text-blue-400 font-bold">24-36 months to replicate</div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all">
                <Zap className="w-12 h-12 text-emerald-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Dual-Utility Flywheel</h3>
                <p className="text-slate-300 text-sm mb-3">Yield + Lifestyle + Floating Equity combined</p>
                <div className="text-xs text-emerald-400 font-bold">IMPOSSIBLE to copy</div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all">
                <TrendingUp className="w-12 h-12 text-purple-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Polygon Advantage</h3>
                <p className="text-slate-300 text-sm mb-3">$0.01 transactions vs $50 on Ethereum</p>
                <div className="text-xs text-purple-400 font-bold">Full migration pain</div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all">
                <Shield className="w-12 h-12 text-amber-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Brand Lock-in</h3>
                <p className="text-slate-300 text-sm mb-3">Community + experiences = sticky users</p>
                <div className="text-xs text-amber-400 font-bold">3-5 years to replicate</div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED PROPERTIES SECTION */}
        <section id="properties" className="bg-slate-50 py-24 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-slate-900">Featured Properties</h2>
                <p className="text-slate-500 mt-2">Premium assets currently open for investment with live demand data</p>
              </div>
              <Link href="#" className="hidden md:flex text-blue-600 font-bold hover:underline">
                View all properties →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PROPERTIES.map((property) => (
                <PropertyCard 
                  key={property.id}
                  data={property}
                  onClick={() => setSelectedProperty(property)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* MARKET TAILWINDS SECTION - NEW */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Perfect Timing</h2>
              <p className="text-xl text-slate-500">Major market tailwinds accelerating tokenized real estate</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
                <div className="text-4xl mb-4">🏛️</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Pro-Crypto Policy</h3>
                <p className="text-slate-600">Trump's executive orders (Jan 2025) + SEC Chair Gensler predicts full tokenization by 2027</p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
                <div className="text-4xl mb-4">🏦</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Institutional Adoption</h3>
                <p className="text-slate-600">BlackRock BUIDL: $2.9B in tokenized assets. JPMorgan, Goldman Sachs entering RWA space</p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
                <div className="text-4xl mb-4">💼</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Remote Work Revolution</h3>
                <p className="text-slate-600">40M digital nomads today → projected 1B "work-from-anywhere" by 2035</p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
                <div className="text-4xl mb-4">📈</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">RWA Growth</h3>
                <p className="text-slate-600">Tokenized real estate: $16B today → $4T by 2035 (Deloitte)</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="bg-gradient-to-br from-blue-600 to-indigo-600 py-24 text-white">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-5xl font-bold mb-6">Ready to Invest?</h2>
            <p className="text-2xl mb-12 opacity-90">
              Join 2,500+ investors on the waitlist for our mainnet launch
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-10 py-5 bg-white text-blue-600 rounded-2xl font-bold text-xl hover:bg-slate-100 transition-all shadow-2xl">
                Join Waitlist
              </button>
              <button 
                onClick={() => setCurrentPage('developers')}
                className="px-10 py-5 bg-transparent border-2 border-white text-white rounded-2xl font-bold text-xl hover:bg-white/10 transition-all"
              >
                For Developers →
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* SUBCOMPONENTS (Footer) */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="text-2xl font-bold mb-4">Aether Properties</div>
              <p className="text-slate-400 text-sm">Democratizing access to premium real estate through blockchain technology</p>
            </div>
            
            <div>
              <div className="font-bold mb-4">Platform</div>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">Marketplace</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Dashboard</Link></li>
                <li><button onClick={() => setCurrentPage('developers')} className="hover:text-white transition-colors">For Developers</button></li>
              </ul>
            </div>

            <div>
              <div className="font-bold mb-4">Ecosystem</div>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li className="flex items-center gap-2">aether.properties <span className="text-xs bg-emerald-600 px-2 py-0.5 rounded">LIVE</span></li>
                <li className="flex items-center gap-2">aether.yield <span className="text-xs bg-amber-600 px-2 py-0.5 rounded">Q2 2026</span></li>
                <li className="flex items-center gap-2">aether.data <span className="text-xs bg-amber-600 px-2 py-0.5 rounded">Q3 2026</span></li>
                <li className="text-slate-500">aether.stays (2027)</li>
                <li className="text-slate-500">aetherDAO (2027)</li>
                <li className="text-slate-500">aether.lux (2028)</li>
              </ul>
            </div>

            <div>
              <div className="font-bold mb-4">Company</div>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Investors</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">© 2025 Aether Properties. All rights reserved.</p>
            <div className="flex gap-6 text-slate-400 text-sm">
              <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms</Link>
              <Link href="#" className="hover:text-white transition-colors">Legal</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {showLoginModal && <LoginModal />}
      {showDisclaimer && <DisclaimerModal />}
    </div>
  );
}

// --- SUBCOMPONENTS ---

function StatCard({ icon, value, label }: { icon: any, value: string, label: string }) {
  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-200/80 transition-all text-left">
      <div className="mb-4 bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center">{icon}</div>
      <div className="text-4xl font-extrabold text-slate-900 mb-1">{value}</div>
      <div className="text-slate-500 font-medium text-lg">{label}</div>
    </div>
  );
}

function PropertyCard({ data, onClick }: any) {
  return (
    <div onClick={onClick} className="block group cursor-pointer">
      <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
        <div className="relative h-64 w-full overflow-hidden bg-slate-200">
          <img 
            src={data.imageSrc} 
            alt={data.title} 
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-emerald-600 shadow-sm">
            OPEN FOR FUNDING
          </div>
          <div className="absolute top-4 right-4 bg-red-500/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-white shadow-sm flex items-center gap-1">
            🔥 {data.redemptions}
          </div>
        </div>
        
        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-1">{data.title}</h3>
          <div className="flex items-center text-slate-500 text-sm mb-4">
            <MapPin className="w-4 h-4 mr-1" />
            {data.location}, {data.country}
          </div>
          
          <div className="grid grid-cols-3 gap-4 py-4 border-t border-slate-100 mb-4">
            <div className="text-center">
              <Bed className="w-5 h-5 mx-auto text-slate-400 mb-1" />
              <span className="text-xs font-bold text-slate-700">{data.beds} Bed</span>
            </div>
            <div className="text-center">
              <Bath className="w-5 h-5 mx-auto text-slate-400 mb-1" />
              <span className="text-xs font-bold text-slate-700">{data.baths} Bath</span>
            </div>
            <div className="text-center">
              <Square className="w-5 h-5 mx-auto text-slate-400 mb-1" />
              <span className="text-xs font-bold text-slate-700">{data.sqft} sqft</span>
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-slate-500 font-semibold">APY</p>
              <p className="text-lg font-bold text-emerald-600">{data.apy}%</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold">Token Price</p>
              <p className="text-lg font-bold text-blue-600">{data.sharePrice}</p>
            </div>
          </div>

          <button className="w-full bg-slate-900 text-white px-5 py-3 rounded-xl font-bold text-sm hover:bg-blue-600 transition-colors">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}