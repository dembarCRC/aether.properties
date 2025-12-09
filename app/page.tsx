import PropertyCard from "@/components/PropertyCard";

export default function Home() {
  // We are using the "Villa Azure" data but mapping it to match our PropertyCard
  const properties = [
    {
      id: "1",
      title: "Villa Azure",
      price: "$2,000,000",
      location: "Canggu, Bali",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
      beds: 4,
      baths: 5,
      sqft: 4500, // Added estimate
    },
    {
      id: "2",
      title: "Casa Luz",
      price: "$1,800,000",
      location: "Príncipe Real, Lisbon",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
      beds: 3,
      baths: 3,
      sqft: 2800, // Added estimate
    },
    {
      id: "3",
      title: "Hacienda Sol",
      price: "$2,200,000",
      location: "Tulum, Mexico",
      image: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800",
      beds: 5,
      baths: 4.5,
      sqft: 5100, // Added estimate
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Hero Section */}
      <div className="bg-indigo-900 text-white py-24 px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Own Premium Real Estate.<br />Live The Lifestyle.
        </h1>
        <p className="text-xl text-indigo-100 max-w-2xl mx-auto mb-8">
          Fractional ownership meets experiential utility. Invest from $100, earn passive income, or stay at properties you own.
        </p>
        <div className="flex justify-center gap-4">
            <button className="bg-white text-indigo-900 px-8 py-3 rounded-lg font-bold hover:bg-indigo-50 transition">
                Explore Properties
            </button>
        </div>
      </div>

      {/* Listings Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured Listings</h2>
            <p className="text-gray-500 hidden sm:block">View all availability</p>
        </div>
        
        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>

    </div>
  );
}