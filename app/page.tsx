import React from 'react';
import { Home, TrendingUp, Users, Wallet, ArrowRight, PlayCircle, MapPin, Bed, Bath, Square } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 flex flex-col">
      
      {/* Navigation Bar - Taller container for the huge logo */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white/95 backdrop-blur-md sticky top-0 z-50">
        
        {/* LOGO SECTION - LOCAL FILE & SCALED UP */}
        <Link href="/" className="flex items-center gap-4 hover:opacity-90 transition-opacity">
          
          {/* Logo Container: ~96px (approx 4x standard 24px icon) */}
          <div className="relative w-24 h-24">
            <Image 
              src="/logo.png" 
              alt="Aether Properties" 
              fill
              className="object-contain"
              priority
            />
          </div>
          
          <div className="flex flex-col justify-center">
            <span className="text-3xl font-extrabold tracking-tight text-slate-900 leading-none">
              Aether
            </span>
            <span className="text-xs font-bold text-blue-600 tracking-[0.2em] uppercase mt-1">
              Properties
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10 font-medium text-slate-500 text-lg">
          <Link href="/marketplace" className="hover:text-blue-600 transition-colors">Marketplace</Link>
          <Link href="/dashboard" className="hover:text-blue-600 transition-colors">Dashboard</Link>
          <Link href="/about" className="hover:text-blue-600 transition-colors">About</Link>
        </div>

        {/* Action Button */}
        <button className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-blue-600/30 active:scale-95">
          <Wallet className="w-5 h-5" />
          <span>Connect Wallet</span>
        </button>
      </nav>

      {/* Main Content */}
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
            Invest in fractional ownership of luxury vacation homes. <br className="hidden md:block"/>
            Earn passive income. Stay in what you own.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24">
            <Link href="/marketplace" className="w-full sm:w-auto px-10 py-5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold text-xl shadow-2xl shadow-slate-900/20 transition-all hover:-translate-y-1 flex items-center justify-center gap-3">
              View Properties
              <ArrowRight className="w-6 h-6" />
            </Link>
            <button className="w-full sm:w-auto px-10 py-5 bg-white text-slate-700 border-2 border-slate-200 hover:border-slate-300 rounded-2xl font-bold text-xl transition-all flex items-center justify-center gap-3">
              <PlayCircle className="w-6 h-6" />
              How It Works
            </button>
          </div>

          {/* STATS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard icon={<Wallet className="w-8 h-8 text-emerald-600" />} value="$6.2M" label="Value Locked" />
            <StatCard icon={<Home className="w-8 h-8 text-blue-600" />} value="14" label="Active Properties" />
            <StatCard icon={<TrendingUp className="w-8 h-8 text-indigo-600" />} value="8.4%" label="Average APY" />
            <StatCard icon={<Users className="w-8 h-8 text-purple-600" />} value="247" label="Investors" />
          </div>
        </section>

        {/* FEATURED PROPERTIES SECTION */}
        <section className="bg-slate-50 py-24 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-slate-900">Featured Assets</h2>
                <p className="text-slate-500 mt-2">Premium properties currently open for investment.</p>
              </div>
              <Link href="/marketplace" className="hidden md:flex text-blue-600 font-bold hover:underline">
                View all properties →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Property 1 */}
              <PropertyCard 
                title="The Malibu Modern" 
                location="Malibu, California" 
                price="$14,500,000" 
                sharePrice="$50"
                imageSrc="https://images.unsplash.com/photo-1600596542815-2a4d9f0152ba?auto=format&fit=crop&w=800&q=80"
              />
              {/* Property 2 */}
              <PropertyCard 
                title="Aspen Ski Lodge" 
                location="Aspen, Colorado" 
                price="$8,200,000" 
                sharePrice="$50"
                imageSrc="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
              />
              {/* Property 3 */}
              <PropertyCard 
                title="Miami Penthouse" 
                location="Miami, Florida" 
                price="$5,900,000" 
                sharePrice="$50"
                imageSrc="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
              />
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 text-center">
        <p className="text-slate-400">© 2024 Aether Properties. All rights reserved.</p>
      </footer>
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

function PropertyCard({ title, location, price, sharePrice, imageSrc }: any) {
  return (
    <Link href="/property/details" className="block group">
      <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
        
        {/* Real Image Area */}
        <div className="relative h-64 w-full overflow-hidden bg-slate-200">
          <img 
            src={imageSrc} 
            alt={title} 
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-emerald-600 shadow-sm">
            OPEN FOR FUNDING
          </div>
        </div>
        
        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-1">{title}</h3>
          <div className="flex items-center text-slate-500 text-sm mb-4">
            <MapPin className="w-4 h-4 mr-1" />
            {location}
          </div>
          
          <div className="grid grid-cols-3 gap-4 py-4 border-t border-slate-100 mb-4">
            <div className="text-center">
              <Bed className="w-5 h-5 mx-auto text-slate-400 mb-1" />
              <span className="text-xs font-bold text-slate-700">5 Bed</span>
            </div>
            <div className="text-center">
              <Bath className="w-5 h-5 mx-auto text-slate-400 mb-1" />
              <span className="text-xs font-bold text-slate-700">4 Bath</span>
            </div>
            <div className="text-center">
              <Square className="w-5 h-5 mx-auto text-slate-400 mb-1" />
              <span className="text-xs font-bold text-slate-700">4,200 sqft</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
              <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">Share Price</p>
                  <p className="text-lg font-bold text-blue-600">{sharePrice}</p>
              </div>
              <button className="bg-slate-900 text-white px-5 py-2 rounded-xl font-bold text-sm hover:bg-blue-600 transition-colors">
                  View Details
              </button>
          </div>
        </div>
      </div>
    </Link>
  );
}