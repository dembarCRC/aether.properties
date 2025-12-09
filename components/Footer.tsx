import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
               {/* Using the white version of logo if available, or just text for now if image is dark */}
               <span className="text-2xl font-bold text-white tracking-tight">aether</span>
            </div>
            <p className="text-sm text-gray-400">
              Fractional ownership meets experiential utility. Invest in premium real estate worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Platform</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/properties" className="hover:text-indigo-400 transition">Browse Properties</Link></li>
              <li><Link href="/how-it-works" className="hover:text-indigo-400 transition">How it Works</Link></li>
              <li><Link href="/pricing" className="hover:text-indigo-400 transition">Pricing</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-indigo-400 transition">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-indigo-400 transition">Contact</Link></li>
              <li><Link href="/careers" className="hover:text-indigo-400 transition">Careers</Link></li>
            </ul>
          </div>

          {/* Legal / Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy" className="hover:text-indigo-400 transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-indigo-400 transition">Terms of Service</Link></li>
              <li><Link href="/disclaimer" className="hover:text-indigo-400 transition">Investment Disclaimer</Link></li>
            </ul>
          </div>
          
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Aether Properties. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {/* Social icons placeholders */}
            <a href="#" className="hover:text-white transition">Twitter</a>
            <a href="#" className="hover:text-white transition">LinkedIn</a>
            <a href="#" className="hover:text-white transition">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}