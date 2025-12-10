'use client';

import React, { useState, useEffect } from 'react';
import { Home, TrendingUp, Users, Wallet, ArrowRight, PlayCircle, MapPin, Bed, Bath, Square, ArrowLeft, Globe, Database, Zap, Shield, X, AlertCircle, Menu, CheckCircle2, Loader2 } from 'lucide-react';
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

// Initial State Data - Updated for v3.2 Floating Equity
const INITIAL_USER = {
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
      floating: 500, // Partial stake for liquidity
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
  // --- STATE MANAGEMENT ---
  const [user, setUser] = useState(INITIAL_USER);
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  // Updated Tabs to include Floating
  const [activeTab, setActiveTab] = useState<'buy' | 'stake' | 'redeem' | 'floating'>('buy');
  const [floatingMode, setFloatingMode] = useState<'resale' | 'pool'>('resale');
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'developers' | 'dashboard'>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  
  // Transaction States
  const [isProcessing, setIsProcessing] = useState(false);
  const [transactionType, setTransactionType] = useState<string | null>(null);
  const [notification, setNotification] = useState<{title: string, message: string} | null>(null);

  // Inputs
  const [buyAmount, setBuyAmount] = useState<string>('');
  const [stakeAmount, setStakeAmount] = useState<string>('');
  const [redeemNights, setRedeemNights] = useState<number>(7);
  const [floatingAmount, setFloatingAmount] = useState<string>('');

  // Clear notification after 5 seconds
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // --- ACTIONS ---

  const handleBuy = () => {
    if (!buyAmount) return;
    setIsProcessing(true);
    setTransactionType('Buying Tokens...');
    
    setTimeout(() => {
      const amount = parseInt(buyAmount);
      setUser(prev => {
        const existingHoldingIndex = prev.holdings.findIndex(h => h.propertyId === selectedProperty.id);
        let newHoldings = [...prev.holdings];

        if (existingHoldingIndex >= 0) {
          newHoldings[existingHoldingIndex] = {
            ...newHoldings[existingHoldingIndex],
            tokens: newHoldings[existingHoldingIndex].tokens + amount,
            available: newHoldings[existingHoldingIndex].available + amount
          };
        } else {
          newHoldings.push({
            propertyId: selectedProperty.id,
            propertyName: selectedProperty.title,
            location: selectedProperty.location,
            tokens: amount,
            staked: 0,
            floating: 0,
            available: amount,
            apy: selectedProperty.apy,
            earnings: 0
          });
        }
        return {
          ...prev,
          totalTokens: prev.totalTokens + amount,
          totalValue: prev.totalValue + amount,
          holdings: newHoldings
        };
      });
      setIsProcessing(false);
      setTransactionType(null);
      setNotification({ title: 'Success', message: `Successfully purchased ${buyAmount} tokens!` });
      setBuyAmount('');
    }, 1500);
  };

  const handleStake = () => {
    if (!stakeAmount) return;
    setIsProcessing(true);
    setTransactionType('Staking Tokens...');

    setTimeout(() => {
      const amount = parseInt(stakeAmount);
      setUser(prev => {
        const newHoldings = prev.holdings.map(h => {
          if (h.propertyId === selectedProperty.id) {
            return {
              ...h,
              staked: h.staked + amount,
              available: h.available - amount
            };
          }
          return h;
        });
        return { ...prev, holdings: newHoldings };
      });
      setIsProcessing(false);
      setTransactionType(null);
      setNotification({ title: 'Staked Successfully', message: `You are now earning ${selectedProperty.apy}% APY on ${stakeAmount} tokens.` });
      setStakeAmount('');
    }, 1500);
  };

  const handleRedemption = () => {
    setIsProcessing(true);
    setTransactionType('Burning Tokens & Minting NFT...');

    setTimeout(() => {
      const cost = redeemNights * 100;
      setUser(prev => {
        const newHoldings = prev.holdings.map(h => {
          if (h.propertyId === selectedProperty.id) {
            return {
              ...h,
              tokens: h.tokens - cost,
              available: h.available - cost
            };
          }
          return h;
        });
        const newStay = {
          propertyId: selectedProperty.id,
          propertyName: selectedProperty.title,
          checkIn: "2026-03-10",
          checkOut: "2026-03-17",
          nights: redeemNights,
          nftId: `#${Math.floor(Math.random() * 9000) + 1000}`
        };
        return {
          ...prev,
          totalTokens: prev.totalTokens - cost,
          totalValue: prev.totalValue - cost,
          holdings: newHoldings,
          upcomingStays: [...prev.upcomingStays, newStay]
        };
      });
      setIsProcessing(false);
      setTransactionType(null);
      setNotification({ title: 'NFT Minted!', message: `Stay confirmed! Tokens burned. NFT sent to wallet.` });
      setTimeout(() => {
        setSelectedProperty(null);
        setCurrentPage('dashboard');
      }, 1000);
    }, 2000);
  };

  // v3.2 Feature: Floating Equity Logic
  const handleFloatingAction = () => {
    if(!floatingAmount) return;
    setShowDisclaimer(true); // Trigger ToS Pop-up per checklist
  };

  const confirmFloatingAction = () => {
    setShowDisclaimer(false);
    setIsProcessing(true);
    setTransactionType(floatingMode === 'resale' ? 'Listing on Secondary...' : 'Depositing to Liquidity Pool...');

    setTimeout(() => {
      const amount = parseInt(floatingAmount);
      setUser(prev => {
        const newHoldings = prev.holdings.map(h => {
          if (h.propertyId === selectedProperty.id) {
            return {
              ...h,
              floating: h.floating + amount,
              available: h.available - amount
            };
          }
          return h;
        });
        return { ...prev, holdings: newHoldings };
      });
      setIsProcessing(false);
      setTransactionType(null);
      setNotification({ 
        title: floatingMode === 'resale' ? 'Listed for Resale' : 'Pooled Successfully', 
        message: floatingMode === 'resale' ? 'Your tokens are now listed on the secondary market.' : 'Tokens added to aether.yield pool.' 
      });
      setFloatingAmount('');
    }, 1500);
  };

  // --- MODALS ---
  
  const LoginModal = () => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-blue-500/30">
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
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold hover:shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
          >
            <Wallet className="w-5 h-5" />
            Connect Demo Wallet
          </button>
        </div>
        <button onClick={() => setShowLoginModal(false)} className="w-full py-3 text-slate-600 hover:text-slate-900 font-medium transition-colors">Cancel</button>
      </div>
    </div>
  );

  // v3.2 Requirement: Disclaimer Modal
  const DisclaimerModal = () => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl">
        <div className="flex items-start gap-4 mb-6">
          <div className="bg-amber-100 p-3 rounded-xl">
            <AlertCircle className="w-6 h-6 text-amber-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Floating Equity Risk Disclosure</h3>
            <p className="text-slate-600 leading-relaxed text-sm">
              You are about to move tokens into <strong>Floating Equity</strong> mode.
            </p>
            <ul className="list-disc list-inside mt-4 space-y-2 text-slate-600 text-sm">
              <li><strong>Resale:</strong> Liquidity is not guaranteed. Exit depends on buyer demand.</li>
              <li><strong>Pool:</strong> Tokens are deposited into <strong>aether.yield</strong>. Smart contract risks apply.</li>
              <li><strong>User Responsibility:</strong> By proceeding, you acknowledge that you have read the Terms of Service.</li>
            </ul>
          </div>
        </div>
        <div className="flex gap-4">
           <button onClick={() => setShowDisclaimer(false)} className="flex-1 py-3 border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50">Cancel</button>
           <button onClick={confirmFloatingAction} className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800">I Understand & Proceed</button>
        </div>
      </div>
    </div>
  );

  const NotificationToast = () => (
    notification ? (
      <div className="fixed bottom-6 right-6 z-[100] animate-in slide-in-from-bottom-5 fade-in duration-300">
        <div className="bg-slate-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 border border-slate-800">
          <div className="bg-emerald-500/20 p-2 rounded-full">
            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <div className="font-bold text-lg">{notification.title}</div>
            <div className="text-slate-400 text-sm">{notification.message}</div>
          </div>
          <button onClick={() => setNotification(null)} className="text-slate-500 hover:text-white ml-2"><X className="w-5 h-5" /></button>
        </div>
      </div>
    ) : null
  );

  // --- DASHBOARD PAGE ---
  if (currentPage === 'dashboard' && isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <NotificationToast />
        <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-white sticky top-0 z-50">
          <button onClick={() => setCurrentPage('home')} className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-bold transition-colors">
            <ArrowLeft className="w-5 h-5" /> Back to Home
          </button>
          <span className="font-bold text-lg">My Dashboard</span>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="text-sm text-slate-500">Logged in as</div>
              <div className="font-bold">{user.name}</div>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold shadow-md">AC</div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-6 py-12">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
             <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="text-slate-500 text-sm mb-1">Total Value</div>
                <div className="text-3xl font-bold text-slate-900">${user.totalValue.toLocaleString()}</div>
             </div>
             <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="text-slate-500 text-sm mb-1">Earnings</div>
                <div className="text-3xl font-bold text-emerald-600">${user.totalEarnings}</div>
             </div>
             <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="text-slate-500 text-sm mb-1">Properties</div>
                <div className="text-3xl font-bold text-slate-900">{user.holdings.length}</div>
             </div>
             <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="text-slate-500 text-sm mb-1">Stay NFTs</div>
                <div className="text-3xl font-bold text-blue-600">{user.upcomingStays.length}</div>
             </div>
          </div>

          {/* Holdings */}
          <h2 className="text-2xl font-bold text-slate-900 mb-6">My Assets</h2>
          <div className="space-y-4">
            {user.holdings.map((holding) => (
              <div key={holding.propertyId} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
                   <div>
                      <h3 className="text-xl font-bold text-slate-900">{holding.propertyName}</h3>
                      <div className="flex items-center text-slate-500 text-sm"><MapPin className="w-4 h-4 mr-1" /> {holding.location}</div>
                   </div>
                   <div className="text-right">
                      <div className="text-slate-500 text-sm">Total Tokens</div>
                      <div className="text-2xl font-bold text-slate-900">{holding.tokens.toLocaleString()}</div>
                   </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                   <div className="bg-slate-50 rounded-xl p-4">
                      <div className="text-xs text-slate-500 mb-1 flex gap-1"><TrendingUp className="w-3 h-3"/> Staked</div>
                      <div className="font-bold text-lg">{holding.staked.toLocaleString()}</div>
                   </div>
                   {/* Floating Equity Display */}
                   <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
                      <div className="text-xs text-purple-700 mb-1 flex gap-1"><Zap className="w-3 h-3"/> Floating</div>
                      <div className="font-bold text-lg text-purple-900">{holding.floating.toLocaleString()}</div>
                   </div>
                   <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                      <div className="text-xs text-blue-700 mb-1 flex gap-1"><Wallet className="w-3 h-3"/> Available</div>
                      <div className="font-bold text-lg text-blue-900">{holding.available.toLocaleString()}</div>
                   </div>
                   <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                      <div className="text-xs text-emerald-700 mb-1">Earnings</div>
                      <div className="font-bold text-lg text-emerald-900">${holding.earnings}</div>
                   </div>
                </div>
                <div className="flex gap-3">
                   <button onClick={() => { setSelectedProperty(PROPERTIES.find(p => p.id === holding.propertyId)); setActiveTab('stake'); }} className="flex-1 py-2 bg-emerald-600 text-white rounded-lg font-bold">Stake</button>
                   <button onClick={() => { setSelectedProperty(PROPERTIES.find(p => p.id === holding.propertyId)); setActiveTab('redeem'); }} className="flex-1 py-2 bg-blue-600 text-white rounded-lg font-bold">Book Stay</button>
                   <button onClick={() => { setSelectedProperty(PROPERTIES.find(p => p.id === holding.propertyId)); setActiveTab('floating'); }} className="flex-1 py-2 bg-purple-600 text-white rounded-lg font-bold">Manage Floating</button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  // --- DEVELOPERS PAGE (v3.2 Requirement: DaaS) ---
  if (currentPage === 'developers') {
    return (
      <div className="min-h-screen bg-white text-slate-900 font-sans">
        <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white sticky top-0 z-50">
          <button onClick={() => setCurrentPage('home')} className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-bold transition-colors">
            <ArrowLeft className="w-5 h-5" /> Back to Home
          </button>
          <span className="font-bold text-lg">For Developers</span>
          <div className="w-20"></div>
        </nav>

        <main className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-bold mb-6">
              <Database className="w-4 h-4" /> Data-as-a-Service (DaaS)
            </div>
            <h1 className="text-6xl font-extrabold text-slate-900 mb-6">Proprietary Market Intelligence<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">For Real Estate Developers</span></h1>
            <p className="text-2xl text-slate-500 max-w-3xl mx-auto">Access on-chain demand data showing where digital nomads actually want to live. Make data-driven decisions for your next development.</p>
          </div>
          {/* Heat Map Placeholder */}
          <div className="bg-slate-100 rounded-3xl p-12 border border-slate-200 text-center">
             <h2 className="text-3xl font-bold text-slate-900 mb-8">Live Demand Heat Map</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                   <div className="text-4xl mb-4">🔥</div>
                   <h3 className="text-xl font-bold">Canggu, Bali</h3>
                   <div className="text-3xl font-bold text-red-600">127</div>
                   <p className="text-slate-500">Redemptions (30d)</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                   <div className="text-4xl mb-4">🔥</div>
                   <h3 className="text-xl font-bold">Lisbon, PT</h3>
                   <div className="text-3xl font-bold text-orange-600">93</div>
                   <p className="text-slate-500">Redemptions (30d)</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                   <div className="text-4xl mb-4">🔥</div>
                   <h3 className="text-xl font-bold">Tulum, MX</h3>
                   <div className="text-3xl font-bold text-amber-600">81</div>
                   <p className="text-slate-500">Redemptions (30d)</p>
                </div>
             </div>
          </div>
        </main>
      </div>
    );
  }

  // --- PROPERTY DETAILS VIEW ---
  if (selectedProperty) {
    return (
      <div className="min-h-screen bg-white text-slate-900 font-sans">
        <NotificationToast />
        <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white sticky top-0 z-50">
          <button onClick={() => setSelectedProperty(null)} className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-bold transition-colors">
            <ArrowLeft className="w-5 h-5" /> Back to Marketplace
          </button>
          <span className="font-bold text-lg">{selectedProperty.title}</span>
          <div className="w-20"></div>
        </nav>

        <main className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="relative h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl">
               <img src={selectedProperty.imageSrc} alt={selectedProperty.title} className="w-full h-full object-cover" />
               <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-emerald-600 shadow-sm">OPEN FOR FUNDING</div>
            </div>
            
            <div className="flex flex-col justify-center">
              <div className="mb-8">
                 <h1 className="text-5xl font-extrabold text-slate-900 mb-2">{selectedProperty.title}</h1>
                 <div className="flex items-center text-slate-500 text-xl"><MapPin className="w-5 h-5 mr-2" />{selectedProperty.location}, {selectedProperty.country}</div>
              </div>

              {/* Investment Options Tabs */}
              <div className="p-8 border border-slate-200 rounded-3xl bg-white shadow-xl shadow-slate-100">
                <div className="flex gap-2 mb-6 border-b border-slate-200">
                  <button onClick={() => setActiveTab('buy')} className={`flex-1 py-3 font-bold transition-colors ${activeTab === 'buy' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-400'}`}>Buy</button>
                  <button onClick={() => setActiveTab('stake')} className={`flex-1 py-3 font-bold transition-colors ${activeTab === 'stake' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-400'}`}>Stake</button>
                  <button onClick={() => setActiveTab('redeem')} className={`flex-1 py-3 font-bold transition-colors ${activeTab === 'redeem' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-400'}`}>Redeem</button>
                  {/* v3.2 Requirement: Floating Equity Tab */}
                  <button onClick={() => setActiveTab('floating')} className={`flex-1 py-3 font-bold transition-colors relative ${activeTab === 'floating' ? 'border-b-2 border-purple-600 text-purple-600' : 'text-slate-400'}`}>Floating <span className="absolute -top-1 -right-1 bg-purple-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">NEW</span></button>
                </div>

                {/* Buy Tab */}
                {activeTab === 'buy' && (
                  <div className="animate-in fade-in duration-300">
                    <div className="flex justify-between items-end mb-6">
                       <div><p className="text-slate-500 font-medium mb-1">Total Property Value</p><p className="text-3xl font-extrabold text-slate-900">{selectedProperty.price}</p></div>
                       <div className="text-right"><p className="text-slate-500 font-medium mb-1">Token Price</p><p className="text-3xl font-bold text-blue-600">{selectedProperty.sharePrice}</p></div>
                    </div>
                    <input type="number" placeholder="Amount ($)" value={buyAmount} onChange={(e) => setBuyAmount(e.target.value)} className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl mb-4 font-semibold text-lg focus:border-blue-600 focus:outline-none"/>
                    <button onClick={handleBuy} disabled={isProcessing} className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-2">{isProcessing ? <><Loader2 className="animate-spin" /> {transactionType}</> : 'Buy Tokens (Demo)'}</button>
                  </div>
                )}

                {/* Stake Tab */}
                {activeTab === 'stake' && (
                  <div className="animate-in fade-in duration-300">
                    <p className="text-slate-600 mb-4">Stake tokens to earn <span className="font-bold text-emerald-600">{selectedProperty.apy}% APY</span>.</p>
                    <input type="number" placeholder="Tokens to stake" value={stakeAmount} onChange={(e) => setStakeAmount(e.target.value)} className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl mb-4 font-semibold text-lg focus:border-blue-600 focus:outline-none"/>
                    <button onClick={handleStake} disabled={isProcessing} className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white rounded-xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-2">{isProcessing ? <><Loader2 className="animate-spin" /> {transactionType}</> : 'Stake Tokens (Demo)'}</button>
                  </div>
                )}

                {/* Redeem Tab */}
                {activeTab === 'redeem' && (
                  <div className="animate-in fade-in duration-300">
                    <p className="text-slate-600 mb-4">Redeem tokens for stays.</p>
                    <div className="flex items-center justify-between mb-4 bg-slate-50 p-4 rounded-xl"><span className="font-bold text-slate-700">Cost per night:</span><span className="font-bold text-blue-600">100 Tokens</span></div>
                    <input type="number" placeholder="Number of nights" value={redeemNights} onChange={(e) => setRedeemNights(parseInt(e.target.value))} className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl mb-4 font-semibold text-lg focus:border-blue-600 focus:outline-none"/>
                    <button onClick={handleRedemption} disabled={isProcessing} className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white rounded-xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-2">{isProcessing ? <><Loader2 className="animate-spin" /> {transactionType}</> : 'Book Stay (Burn Tokens)'}</button>
                  </div>
                )}

                {/* v3.2 Requirement: Floating Equity Tab with Toggle */}
                {activeTab === 'floating' && (
                  <div className="animate-in fade-in duration-300">
                    <div className="flex gap-3 mb-6">
                      <button onClick={() => setFloatingMode('resale')} className={`flex-1 py-3 rounded-xl font-bold transition-all ${floatingMode === 'resale' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-100 text-slate-600'}`}>Resale (Exit)</button>
                      <button onClick={() => setFloatingMode('pool')} className={`flex-1 py-3 rounded-xl font-bold transition-all ${floatingMode === 'pool' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-100 text-slate-600'}`}>Yield Pool</button>
                    </div>

                    {floatingMode === 'resale' && (
                       <div>
                         <p className="text-slate-600 mb-4 text-sm">List partial stake for instant liquidity on secondary market.</p>
                         <input type="number" placeholder="Tokens to list" value={floatingAmount} onChange={(e) => setFloatingAmount(e.target.value)} className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl mb-4 font-semibold text-lg focus:border-purple-600 focus:outline-none"/>
                         <button onClick={handleFloatingAction} disabled={isProcessing} className="w-full py-4 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white rounded-xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-2">{isProcessing ? <><Loader2 className="animate-spin" /> {transactionType}</> : 'List for Resale'}</button>
                       </div>
                    )}
                    {floatingMode === 'pool' && (
                       <div>
                         <p className="text-slate-600 mb-4 text-sm">Deposit into <span className="font-bold text-purple-600">aether.yield</span> for compounded returns + priority.</p>
                         <input type="number" placeholder="Tokens to pool" value={floatingAmount} onChange={(e) => setFloatingAmount(e.target.value)} className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl mb-4 font-semibold text-lg focus:border-purple-600 focus:outline-none"/>
                         <button onClick={handleFloatingAction} disabled={isProcessing} className="w-full py-4 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white rounded-xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-2">{isProcessing ? <><Loader2 className="animate-spin" /> {transactionType}</> : 'Deposit to Pool'}</button>
                       </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // --- MAIN LIST VIEW ---
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 flex flex-col">
      <NotificationToast />
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white/95 backdrop-blur-md sticky top-0 z-50">
        
        {/* LOGO RESTORED - SIZED FOR NAVBAR */}
        <Link href="/" className="flex items-center gap-4 hover:opacity-90 transition-opacity">
          <div className="relative h-16 w-16"> 
             <Image 
               src="/logo.png" 
               alt="Aether Properties" 
               fill
               className="object-contain"
               priority
             />
          </div>
          <span className="text-xl font-bold text-slate-900 hidden md:block">Aether</span>
        </Link>

        <div className="hidden lg:flex items-center gap-10 font-medium text-slate-500 text-lg">
          <Link href="#" className="hover:text-blue-600 transition-colors">Marketplace</Link>
          <button onClick={() => setCurrentPage('developers')} className="hover:text-blue-600 transition-colors">For Developers</button>
          <Link href="#" className="hover:text-blue-600 transition-colors">About</Link>
          {isLoggedIn && <button onClick={() => setCurrentPage('dashboard')} className="hover:text-blue-600 transition-colors font-bold text-blue-600">Dashboard</button>}
        </div>
        {!isLoggedIn ? (
          <button onClick={() => setShowLoginModal(true)} className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-blue-600/30 active:scale-95"><Wallet className="w-5 h-5" /><span>Connect Wallet</span></button>
        ) : (
          <button onClick={() => setCurrentPage('dashboard')} className="hidden sm:flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-xl font-bold text-lg transition-all shadow-lg active:scale-95"><div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-xs font-bold">AC</div><span>Dashboard</span></button>
        )}
      </nav>

      <main className="flex-grow">
        {/* HERO SECTION */}
        <section className="max-w-7xl mx-auto px-6 pt-20 pb-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-bold mb-8">
            <span className="relative flex h-2.5 w-2.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span></span>
            Investor Preview Live
          </div>
          <h1 className="text-6xl md:text-8xl font-extrabold text-slate-900 tracking-tight mb-8 leading-[1.1]">Own Premium <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Real Estate</span></h1>
          <p className="text-2xl text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed font-light">Fractional ownership meets experiential utility. <br className="hidden md:block"/>Earn passive income OR stay at properties you own.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24">
            <Link href="#properties" className="w-full sm:w-auto px-10 py-5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold text-xl shadow-2xl shadow-slate-900/20 transition-all hover:-translate-y-1 flex items-center justify-center gap-3">View Properties <ArrowRight className="w-6 h-6" /></Link>
            <button onClick={() => setShowLoginModal(true)} className="w-full sm:w-auto px-10 py-5 bg-white text-slate-700 border-2 border-slate-200 hover:border-slate-300 rounded-2xl font-bold text-xl transition-all flex items-center justify-center gap-3"><PlayCircle className="w-6 h-6" />Try Demo</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard icon={<Globe className="w-8 h-8 text-emerald-600" />} value="$2.7T" label="Market Intersection" />
            <StatCard icon={<Users className="w-8 h-8 text-blue-600" />} value="40M" label="Digital Nomads" />
            <StatCard icon={<TrendingUp className="w-8 h-8 text-indigo-600" />} value="6-10%" label="APY Range" />
            <StatCard icon={<Database className="w-8 h-8 text-purple-600" />} value="$50K" label="DaaS Revenue/mo" />
          </div>
        </section>

        {/* --- RESTORED: UNFAIR ADVANTAGE (MOAT) --- */}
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
                <h3 className="text-xl font-bold mb-2">Dual-Utility + Floating</h3>
                [cite_start]<p className="text-slate-300 text-sm mb-3">Yield + Lifestyle + Floating Equity combined [cite: 1009]</p>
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
              <div><h2 className="text-3xl font-bold text-slate-900">Featured Properties</h2><p className="text-slate-500 mt-2">Premium assets currently open for investment</p></div>
              <Link href="#" className="hidden md:flex text-blue-600 font-bold hover:underline">View all properties →</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PROPERTIES.map((property) => (
                <PropertyCard key={property.id} data={property} onClick={() => setSelectedProperty(property)} />
              ))}
            </div>
          </div>
        </section>

        {/* --- RESTORED: MARKET TAILWINDS --- */}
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
                [cite_start]<p className="text-slate-600">Trump's executive orders (Jan 2025) + SEC Chair Gensler predicts full tokenization by 2027[cite: 1014].</p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
                <div className="text-4xl mb-4">🏦</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Institutional Adoption</h3>
                <p className="text-slate-600">BlackRock BUIDL: $2.9B in tokenized assets. [cite_start]JPMorgan, Goldman Sachs entering RWA space[cite: 1012].</p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
                <div className="text-4xl mb-4">💼</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Remote Work Revolution</h3>
                [cite_start]<p className="text-slate-600">40M digital nomads today → projected 1B "work-from-anywhere" by 2035[cite: 1013].</p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
                <div className="text-4xl mb-4">📈</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">RWA Growth</h3>
                [cite_start]<p className="text-slate-600">Tokenized real estate: $16B today → $4T by 2035 (Deloitte)[cite: 1011].</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- RESTORED: CTA SECTION --- */}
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

      {/* FOOTER - Updated for v3.2 Ecosystem */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              {/* LARGE LOGO FOR BRANDING */}
              <div className="relative w-64 h-64 mb-6"> 
                <Image 
                  src="/logo.png" 
                  alt="Aether Properties" 
                  fill
                  className="object-contain object-left"
                />
              </div>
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
              <div className="font-bold mb-4">Ecosystem (v3.2)</div>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li className="flex items-center gap-2">aether.properties <span className="text-xs bg-emerald-600 px-2 py-0.5 rounded">LIVE</span></li>
                <li className="flex items-center gap-2">aether.yield <span className="text-xs bg-purple-600 px-2 py-0.5 rounded">BETA</span></li>
                <li className="flex items-center gap-2">aether.data <span className="text-xs bg-blue-600 px-2 py-0.5 rounded">NEW</span></li>
                <li className="text-slate-500">aether.lux (2028)</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">© 2025 Aether Properties. All rights reserved.</p>
          </div>
        </div>
      </footer>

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
          <img src={data.imageSrc} alt={data.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-emerald-600 shadow-sm">OPEN FOR FUNDING</div>
          <div className="absolute top-4 right-4 bg-red-500/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-white shadow-sm flex items-center gap-1">🔥 {data.redemptions}</div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-1">{data.title}</h3>
          <div className="flex items-center text-slate-500 text-sm mb-4"><MapPin className="w-4 h-4 mr-1" />{data.location}, {data.country}</div>
          <div className="grid grid-cols-3 gap-4 py-4 border-t border-slate-100 mb-4">
            <div className="text-center"><Bed className="w-5 h-5 mx-auto text-slate-400 mb-1" /><span className="text-xs font-bold text-slate-700">{data.beds} Bed</span></div>
            <div className="text-center"><Bath className="w-5 h-5 mx-auto text-slate-400 mb-1" /><span className="text-xs font-bold text-slate-700">{data.baths} Bath</span></div>
            <div className="text-center"><Square className="w-5 h-5 mx-auto text-slate-400 mb-1" /><span className="text-xs font-bold text-slate-700">{data.sqft} sqft</span></div>
          </div>
          <div className="flex items-center justify-between mb-4">
            <div><p className="text-xs text-slate-500 font-semibold">APY</p><p className="text-lg font-bold text-emerald-600">{data.apy}%</p></div>
            <div><p className="text-xs text-slate-500 font-semibold">Token Price</p><p className="text-lg font-bold text-blue-600">{data.sharePrice}</p></div>
          </div>
          <button className="w-full bg-slate-900 text-white px-5 py-3 rounded-xl font-bold text-sm hover:bg-blue-600 transition-colors">View Details</button>
        </div>
      </div>
    </div>
  );
}