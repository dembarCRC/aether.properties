'use client'; // This is required to make clicks work in Next.js

import React, { useState } from 'react';

// 1. DATA: We define our properties here so we can access them easily
const properties = [
  {
    id: 1,
    // FIX: Replaced broken image with a working Unsplash URL
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: "$450,000",
    title: "Modern Family Home",
    location: "Beverly Hills, CA",
    specs: "3 Bed • 2 Bath • 1,800 sqft",
    description: "A stunning modern home with open concept living and a spacious backyard."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: "$850,000",
    title: "Luxury Villa",
    location: "Miami, FL",
    specs: "5 Bed • 4 Bath • 3,200 sqft",
    description: "Experience luxury living with this waterfront villa featuring a private pool."
  }
];

export default function Home() {
  // STATE: This tracks which property is clicked. If null, we show the list.
  const [selectedProperty, setSelectedProperty] = useState<any>(null);

  return (
    <div style={{ fontFamily: 'sans-serif', color: '#333' }}>
      
      {/* --- NAVBAR --- */}
      <nav style={{ display: 'flex', alignItems: 'center', padding: '20px', borderBottom: '1px solid #ddd' }}>
        {/* FIX: Logo made 3x bigger (Height 120px) */}
        <div style={{ fontSize: '2rem', fontWeight: 'bold', marginRight: 'auto' }}>
           <img 
             src="https://via.placeholder.com/150x50?text=LOGO" 
             alt="Logo" 
             style={{ height: '120px', width: 'auto', display: 'block' }} 
           />
        </div>
        <div>
          {/* If we are looking at details, this button takes us back home */}
          {selectedProperty && (
            <button 
              onClick={() => setSelectedProperty(null)}
              style={{ padding: '10px 20px', cursor: 'pointer', background: '#eee', border: 'none', borderRadius: '5px' }}
            >
              Back to List
            </button>
          )}
        </div>
      </nav>

      <main style={{ padding: '40px' }}>
        
        {/* CONDITION: If no property is selected, show the LIST */}
        {!selectedProperty ? (
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '30px' }}>Featured Properties</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
              
              {properties.map((property) => (
                <div 
                  key={property.id} 
                  // FIX: Instead of <a href>, we use onClick to prevent 404
                  onClick={() => setSelectedProperty(property)}
                  style={{ border: '1px solid #ddd', borderRadius: '10px', overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.2s' }}
                >
                  <img src={property.image} alt={property.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                  <div style={{ padding: '20px' }}>
                    <h3 style={{ color: '#27ae60', margin: '0 0 10px 0' }}>{property.price}</h3>
                    <h2 style={{ fontSize: '1.25rem', margin: '0 0 10px 0' }}>{property.title}</h2>
                    <p style={{ color: '#666' }}>{property.specs}</p>
                    <p style={{ color: '#888', fontSize: '0.9rem' }}>📍 {property.location}</p>
                  </div>
                </div>
              ))}

            </div>
          </div>
        ) : (
          
          /* CONDITION: If a property IS selected, show the DETAILS (No 404!) */
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
             <button onClick={() => setSelectedProperty(null)} style={{ marginBottom: '20px', cursor: 'pointer', background: 'none', border: 'none', color: '#0070f3', fontSize: '1rem' }}>
               &larr; Back to all properties
             </button>
             
             <img src={selectedProperty.image} alt={selectedProperty.title} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '10px' }} />
             
             <div style={{ marginTop: '30px' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>{selectedProperty.title}</h1>
                <h2 style={{ color: '#27ae60', fontSize: '2rem', marginBottom: '20px' }}>{selectedProperty.price}</h2>
                
                <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
                   <strong>Specs:</strong> {selectedProperty.specs} <br/>
                   <strong>Location:</strong> {selectedProperty.location}
                </div>

                <p style={{ lineHeight: '1.6', fontSize: '1.1rem' }}>
                  {selectedProperty.description}
                </p>

                <button style={{ marginTop: '30px', padding: '15px 30px', background: '#000', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '1.1rem', cursor: 'pointer' }}>
                  Contact Agent
                </button>
             </div>
          </div>
        )}

      </main>
    </div>
  );
}