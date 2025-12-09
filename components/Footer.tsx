import Link from 'next/link';
import { Home } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 text-gray-500 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
               {/* Added Icon to match header */}
               <div className="bg-blue-600 p-1.5 rounded-lg text-white">
                 <Home className="w-4 h-4" />
               </div>
               <span className="text-2xl font-bold text-gray-900 tracking-tight">aether</span>
            </div>
            <p className="text-sm text-gray-500">
              Fractional ownership meets experiential utility. Invest in premium real estate worldwide.
            </p>
          </div>

          {/* Quick Links - DISABLED (pointer-events-none) */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Platform</h3>
            <ul className="space-y-2 text-sm pointer-events-none opacity-60 select-none">
              <li><Link href="#" className="hover:text-blue-600 transition">Browse Properties</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition">How it Works</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition">Pricing</Link></li>
            </ul>
          </div>

          {/* Company - DISABLED */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm pointer-events-none opacity-60 select-none">
              <li><Link href="#" className="hover:text-blue-600 transition">About Us</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition">Contact</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition">Careers</Link></li>
            </ul>
          </div>

          {/* Legal - DISABLED */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm pointer-events-none opacity-60 select-none">
              <li><Link href="#" className="hover:text-blue-600 transition">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition">Investment Disclaimer</Link></li>
            </ul>
          </div>
          
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} Aether Properties. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0 pointer-events-none opacity-60 select-none">
            <span className="hover:text-blue-600 transition">Twitter</span>
            <span className="hover:text-blue-600 transition">LinkedIn</span>
            <span className="hover:text-blue-600 transition">Instagram</span>
          </div>
        </div>
      </div>
    </footer>
  );
}