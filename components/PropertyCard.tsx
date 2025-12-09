import Image from 'next/image';
import Link from 'next/link';

interface PropertyProps {
  id: string;
  title: string;
  price: string;
  location: string;
  image: string;
  beds: number;
  baths: number;
  sqft: number;
}

export default function PropertyCard({ property }: { property: PropertyProps }) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100 group">
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-indigo-700 shadow-sm">
          {property.price}
        </div>
      </div>

      {/* Content Container */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{property.title}</h3>
        <p className="text-gray-500 text-sm mb-4">{property.location}</p>

        {/* Features Row */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-4 text-gray-600 text-sm">
          <div className="flex items-center gap-1">
            {/* Bed Icon */}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
            <span>{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-1">
            {/* Bath Icon */}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 002.5-2.5V3.857m-.755 5.857A4.02 4.02 0 0112 9.71L12.043 12m-6.043 7c-.506-.86-1-2.146-1-3.707 0-1.56.494-2.846 1-3.706"/></svg>
            <span>{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-1">
            {/* Ruler Icon */}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>
            <span>{property.sqft} sqft</span>
          </div>
        </div>
        
        <Link href={`/properties/${property.id}`} className="block mt-4 w-full text-center bg-gray-50 hover:bg-indigo-50 text-indigo-700 font-semibold py-2 rounded-lg transition-colors border border-transparent hover:border-indigo-100">
          View Details
        </Link>
      </div>
    </div>
  );
}