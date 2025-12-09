'use client';
import React, { useState } from 'react';
import { Home, TrendingUp, Users, Menu, X, ChevronRight, MapPin, Bed, Bath, DollarSign, Lock, Unlock, Wallet, Map, Activity, Info } from 'lucide-react';

// Mock data
const properties = [
  {
    id: 1,
    name: "Villa Azure",
    location: "Canggu, Bali",
    country: "Indonesia",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
    valuation: 2000000,
    tokens: 2000000,
    price: 1,
    apy: 8,
    bedrooms: 4,
    bathrooms: 5,
    description: "Luxury beachfront villa with infinity pool and ocean views. Perfect for digital nomads seeking paradise.",
    features: ["Ocean View", "Private Pool", "High-Speed WiFi", "Chef's Kitchen", "Yoga Deck"],
    tokensSold: 1200000,
    occupancy: 75
  },
  {
    id: 2,
    name: "Casa Luz",
    location: "Príncipe Real, Lisbon",
    country: "Portugal",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    valuation: 1800000,
    tokens: 1800000,
    price: 1,
    apy: 7,
    bedrooms: 3,
    bathrooms: 3,
    description: "Historic charm meets modern luxury in Lisbon's most desirable neighborhood. Rooftop terrace with city views.",
    features: ["Historic District", "Rooftop Terrace", "Walking Distance to Everything", "Original Architecture", "Wine Cellar"],
    tokensSold: 900000,
    occupancy: 68
  },
  {
    id: 3,
    name: "Hacienda Sol",
    location: "Tulum, Mexico",
    country: "Mexico",
    image: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800",
    valuation: 2200000,
    tokens: 2200000,
    price: 1,
    apy: 9,
    bedrooms: 5,
    bathrooms: 4,
    description: "Beachfront paradise with private cenote access. Ultimate jungle-beach luxury experience.",
    features: ["Beachfront", "Cenote Access", "Jungle Views", "Eco-Luxury", "Concierge Service"],
    tokensSold: 1540000,
    occupancy: 82
  }
];

const mockUser = {
  tokens: 5000,
  staked: 3000,
  available: 2000,
  earnings: 240,
  bookings: 1
};

export default function AetherProperties() {
  const [page, setPage] = useState('home');
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoMode, setDemoMode] = useState(true);
  const [walletConnected, setWalletConnected] = useState(false);

  // Navigation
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

          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => setPage('properties')} className="text-gray-300 hover:text-white transition">
              Properties
            </button>
            <button onClick={() => setPage('dashboard')} className="text-gray-300 hover:text-white transition">
              Dashboard
            </button>
            <button onClick={() => setPage('how-it-works')} className="text-gray-300 hover:text-white transition">
              How It Works
            </button>
            
            {/* Wallet Connect Simulation */}
            <button 
              onClick={() => setWalletConnected(!walletConnected)}
              className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 ${
                walletConnected 
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/50' 
                : 'bg-gradient-to-r from-purple-500 to-blue-600 text-white hover:shadow-lg'
              }`}
            >
              <Wallet className="w-4 h-4" />
              {walletConnected ? '0x71...3A9' : 'Connect Wallet'}
            </button>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-black/95 border-t border-purple-500/20">
          <div className="px-4 py-4 space-y-3">
            <button onClick={() => { setPage('properties'); setMobileMenuOpen(false); }} className="block w-full text-left text-gray-300 hover:text-white py-2">
              Properties
            </button>
            <button onClick={() => { setPage('dashboard'); setMobileMenuOpen(false); }} className="block w-full text-left text-gray-300 hover:text-white py-2">
              Dashboard
            </button>
            <button onClick={() => setWalletConnected(!walletConnected)} className="w-full text-left py-2 text-purple-400 font-semibold">
               {walletConnected ? 'Wallet Connected (0x71...)' : 'Connect Wallet'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );

  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-900/20 to-black">
      <div className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full">
            <span className="text-purple-400 text-sm font-semibold">DEMO MODE - Investor Preview</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-blue-400 to-purple-500 bg-clip-text text-transparent leading-tight">
            Own Premium Real Estate<br />Live The Lifestyle
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Fractional ownership meets experiential utility. Invest from $100, earn passive income, or stay at properties you own.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => setPage('properties')} className="bg-gradient-to-r from-purple-500 to-blue-600 px-8 py-4 rounded-lg text-white text-lg font-semibold hover:shadow-xl hover:shadow-purple-500/50 transition">
              Explore Properties
            </button>
            <button onClick={() => setPage('how-it-works')} className="border border-purple-500/50 px-8 py-4 rounded-lg text-white text-lg font-semibold hover:bg-purple-500/10 transition">
              How It Works
            </button>
          </div>
        </div>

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

  const PropertiesPage = () => (
    <div className="min-h-screen bg-black pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Property Marketplace</h1>
        <p className="text-xl text-gray-400 mb-12">Premium properties available for fractional investment</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {properties.map(property => (
            <div key={property.id} className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/30 rounded-xl overflow-hidden hover:border-purple-500/60 transition cursor-pointer" onClick={() => { setSelectedProperty(property); setPage('property-detail'); }}>
              <div className="relative h-64 overflow-hidden">
                <img src={property.image} alt={property.name} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-green-400 text-sm font-semibold">{property.apy}% APY</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{property.name}</h3>
                <div className="flex items-center text-gray-400 mb-4">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>{property.location}, {property.country}</span>
                </div>

                <div className="flex items-center justify-between mb-4 text-sm">
                  <div className="flex items-center text-gray-400">
                    <Bed className="w-4 h-4 mr-1" />
                    <span>{property.bedrooms} beds</span>
                  </div>
                  <div className="flex items-center text-gray-400">
                    <Bath className="w-4 h-4 mr-1" />
                    <span>{property.bathrooms} baths</span>
                  </div>
                  <div className="flex items-center text-gray-400">
                    <DollarSign className="w-4 h-4 mr-1" />
                    <span>${(property.valuation / 1000000).toFixed(1)}M</span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>Tokens Sold</span>
                    <span>{((property.tokensSold / property.tokens) * 100).toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-purple-500 to-blue-600 h-2 rounded-full" style={{ width: `${(property.tokensSold / property.tokens) * 100}%` }}></div>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-purple-500 to-blue-600 py-3 rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition flex items-center justify-center">
                  View Details
                  <ChevronRight className="w-5 h-5 ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const PropertyDetailPage = () => {
    if (!selectedProperty) return null;
    const [amount, setAmount] = useState(1000);
    const [action, setAction] = useState('buy');
    
    // Floating Equity State
    const [equityMode, setEquityMode] = useState('pool'); // 'pool' or 'resale'

    return (
      <div className="min-h-screen bg-black pt-24 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <button onClick={() => setPage('properties')} className="text-purple-400 mb-6 flex items-center hover:text-purple-300 transition">
            ← Back to Properties
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div>
              <img src={selectedProperty.image} alt={selectedProperty.name} className="w-full h-96 object-cover rounded-xl" />
            </div>

            <div>
              <h1 className="text-4xl font-bold text-white mb-2">{selectedProperty.name}</h1>
              <div className="flex items-center text-gray-400 mb-6">
                <MapPin className="w-5 h-5 mr-2" />
                <span className="text-lg">{selectedProperty.location}, {selectedProperty.country}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                  <div className="text-gray-400 text-sm mb-1">Expected APY</div>
                  <div className="text-2xl font-bold text-green-400">{selectedProperty.apy}%</div>
                </div>
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                  <div className="text-gray-400 text-sm mb-1">Token Price</div>
                  <div className="text-2xl font-bold text-white">${selectedProperty.price}</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/30 rounded-xl p-6">
                <div className="flex gap-2 mb-4">
                  <button onClick={() => setAction('buy')} className={`flex-1 py-2 rounded-lg font-semibold transition ${action === 'buy' ? 'bg-purple-500 text-white' : 'bg-gray-800 text-gray-400'}`}>
                    Buy Tokens
                  </button>
                  <button onClick={() => setAction('stake')} className={`flex-1 py-2 rounded-lg font-semibold transition ${action === 'stake' ? 'bg-purple-500 text-white' : 'bg-gray-800 text-gray-400'}`}>
                    Manage Equity
                  </button>
                </div>

                {action === 'buy' && (
                  <>
                    <label className="block text-gray-400 mb-2 text-sm">Investment Amount (USD)</label>
                    <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full bg-black/50 border border-purple-500/30 rounded-lg px-4 py-3 text-white mb-4" />
                    <button className="w-full bg-gradient-to-r from-purple-500 to-blue-600 py-3 rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition">
                      {walletConnected ? 'Confirm Transaction' : 'Connect Wallet to Buy'}
                    </button>
                  </>
                )}

                {/* Floating Equity Toggle Section */}
                {action === 'stake' && (
                  <>
                     <div className="bg-black/40 rounded-lg p-4 mb-4 border border-purple-500/20">
                        <div className="flex justify-between items-center mb-4">
                           <span className="text-gray-300 font-semibold">Floating Equity Mode</span>
                           <Info className="w-4 h-4 text-gray-500" />
                        </div>
                        
                        <div className="flex bg-gray-900 rounded-lg p-1 mb-4">
                            <button 
                                onClick={() => setEquityMode('pool')}
                                className={`flex-1 py-2 rounded-md text-sm font-medium transition ${equityMode === 'pool' ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                            >
                                Staking Pool
                            </button>
                            <button 
                                onClick={() => setEquityMode('resale')}
                                className={`flex-1 py-2 rounded-md text-sm font-medium transition ${equityMode === 'resale' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                            >
                                List for Resale
                            </button>
                        </div>

                        {equityMode === 'pool' ? (
                            <div className="text-sm text-gray-400">
                                <p className="mb-2">Pool your equity to maximize yield priority.</p>
                                <div className="text-green-400 font-bold text-lg mb-2">Target APY: {selectedProperty.apy + 2}%</div>
                                <p className="text-xs text-gray-600 italic">By confirming, you agree to the 60-day soft-lock period per Aether ToS.</p>
                            </div>
                        ) : (
                            <div className="text-sm text-gray-400">
                                <p className="mb-2">List your tokens on the secondary market for instant liquidity.</p>
                                <div className="text-blue-400 font-bold text-lg mb-2">Est. Liquidity: < 10 mins</div>
                                <p className="text-xs text-gray-600 italic">Resale subject to 1.5% platform fee per Aether ToS.</p>
                            </div>
                        )}
                     </div>
                    <button className="w-full bg-gray-700 py-3 rounded-lg text-white font-semibold hover:bg-gray-600 transition">
                      {equityMode === 'pool' ? 'Confirm Staking' : 'List Tokens'}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const DashboardPage = () => (
    <div className="min-h-screen bg-black pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Your Portfolio</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/30 rounded-xl p-6">
            <div className="text-gray-400 text-sm mb-2">Total Tokens</div>
            <div className="text-3xl font-bold text-white mb-1">{mockUser.tokens.toLocaleString()}</div>
          </div>
          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-xl p-6">
            <div className="text-gray-400 text-sm mb-2">Total Earnings</div>
            <div className="text-3xl font-bold text-green-400 mb-1">${mockUser.earnings}</div>
          </div>
        </div>

        {/* DaaS Heat Map Section */}
        <div className="mb-12">
           <div className="flex items-center justify-between mb-6">
               <h2 className="text-2xl font-bold text-white">Developer Insights (DaaS)</h2>
               <span className="bg-purple-900/50 text-purple-300 px-3 py-1 rounded-full text-xs border border-purple-500/30">Live Data</span>
           </div>
           
           <div className="bg-black border border-purple-500/30 rounded-xl overflow-hidden relative">
               {/* Simulated Map Visual */}
               <div className="relative h-64 md:h-80 w-full bg-gray-900">
                  <img 
                    src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop" 
                    alt="Nomad Heat Map" 
                    className="w-full h-full object-cover opacity-50"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                  
                  {/* Heatmap Points */}
                  <div className="absolute top-1/3 left-1/4 w-24 h-24 bg-purple-500/30 rounded-full blur-xl animate-pulse"></div>
                  <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-blue-500/30 rounded-full blur-xl animate-pulse delay-75"></div>
                  <div className="absolute bottom-1/3 right-1/4 w-20 h-20 bg-pink-500/30 rounded-full blur-xl animate-pulse delay-150"></div>
                  
                  {/* Data Overlay */}
                  <div className="absolute bottom-6 left-6 right-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-black/80 backdrop-blur border border-purple-500/30 p-4 rounded-lg">
                              <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">Top Region</div>
                              <div className="text-white font-bold">Canggu, Bali</div>
                              <div className="text-green-400 text-xs">↑ 14% demand</div>
                          </div>
                          <div className="bg-black/80 backdrop-blur border border-purple-500/30 p-4 rounded-lg">
                              <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">Nomad Inflow</div>
                              <div className="text-white font-bold">4,203 Active</div>
                              <div className="text-blue-400 text-xs">High Density</div>
                          </div>
                          <div className="bg-black/80 backdrop-blur border border-purple-500/30 p-4 rounded-lg flex items-center justify-between">
                             <div>
                                <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">Developer Access</div>
                                <div className="text-white font-bold">Standard Tier</div>
                             </div>
                             <button className="bg-purple-600 px-3 py-1 rounded text-xs text-white hover:bg-purple-500">Upgrade</button>
                          </div>
                      </div>
                  </div>
               </div>
           </div>
        </div>

      </div>
    </div>
  );

  const HowItWorksPage = () => (
    <div className="min-h-screen bg-black pt-24 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-center">How Aether Works</h1>
        <p className="text-xl text-gray-400 mb-16 text-center">Three simple steps to start investing in premium real estate</p>
        
        {/* Simple content placeholder for length */}
        <div className="text-center text-gray-500">
            [How It Works content remains unchanged for MVP]
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-black text-white min-h-screen">
      <NavBar />
      {page === 'home' && <HomePage />}
      {page === 'properties' && <PropertiesPage />}
      {page === 'property-detail' && <PropertyDetailPage />}
      {page === 'dashboard' && <DashboardPage />}
      {page === 'how-it-works' && <HowItWorksPage />}

      {demoMode && (
        <div className="fixed bottom-4 right-4 bg-purple-600 text-white px-4 py-2 rounded-lg shadow-lg text-sm flex items-center gap-2 z-50">
          <span className="animate-pulse">●</span>
          Demo Mode - No Real Transactions
        </div>
      )}
    </div>
  );
}
EOF