import React, { useState } from 'react';
import { MapPin, Hotel, Star, ArrowRight, Search, Plane, Mountain, Camera, X } from 'lucide-react';

export default function Home() {
  const [selectedDestination, setSelectedDestination] = useState(null);
  const destinations = [
    {
      name: 'Kandy',
      title: 'Temple City',
      description: 'Kandy is the cultural capital of Sri Lanka, famous for the Temple of the Tooth, beautiful lakes, and lush hills.',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&h=400&fit=crop',
      details: 'Explore the sacred Temple of the Tooth, stroll around Kandy Lake, and enjoy the Peradeniya Botanical Gardens. Kandy is also known for its vibrant Esala Perahera festival.'
    },
    {
      name: 'Colombo',
      title: 'Modern City',
      description: 'Colombo is the bustling commercial capital, offering a mix of colonial architecture, modern skyscrapers, and lively markets.',
      image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?w=600&h=400&fit=crop',
      details: 'Visit the Galle Face Green, shop at Pettah Market, and discover the city’s colonial past at the National Museum. Enjoy fine dining and nightlife in Colombo.'
    },
    {
      name: 'Galle',
      title: 'Historic Fort',
      description: 'Galle is a UNESCO World Heritage Site, known for its Dutch Fort, charming streets, and coastal beauty.',
      image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=600&h=400&fit=crop',
      details: 'Walk the ramparts of Galle Fort, visit art galleries and cafes, and relax on the nearby beaches. Galle is perfect for history and culture lovers.'
    },
    {
      name: 'Ella',
      title: 'Tea Country',
      description: 'Ella is a scenic hill country town surrounded by tea plantations, waterfalls, and hiking trails.',
      image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=600&h=400&fit=crop',
      details: 'Hike to Little Adam’s Peak, visit the Nine Arches Bridge, and enjoy panoramic views from Ella Rock. Ella is a haven for adventure seekers and nature lovers.'
    }
  ];

  return (
    <div className="min-h-screen" style={{
      backgroundImage: 'url(/sigiri2.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }}>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-cyan-800 text-white bg-opacity-80" style={{background: 'rgba(0,0,0,0.4)'}}>
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Discover Beautiful Sri Lanka</h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-10">Find amazing destinations and book the perfect hotels for your dream vacation in paradise.</p>
            


            <div className="flex justify-center gap-4">
              {/*<button className="bg-orange-400 hover:bg-orange-500 text-blue-900 font-bold py-4 px-8 rounded-lg text-lg transition-colors flex items-center">
                Explore Now <ArrowRight className="ml-2" size={20} />
              </button>
              <button className="border-2 border-white hover:bg-white hover:text-blue-900 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors">
                Learn More
              </button>*/}
            </div>
          </div>
        </div>
      </div>


      

      {/* Features Section */}
      <div className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800">Why Choose TourLanka.lk</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <Hotel className="text-blue-800" size={28} />
            </div>
            <h3 className="text-xl font-bold text-center mb-4 text-gray-800">Best Hotels</h3>
            <p className="text-gray-600 text-center">Book from our curated selection of top-rated hotels, resorts, and guesthouses across Sri Lanka.</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <MapPin className="text-blue-800" size={28} />
            </div>
            <h3 className="text-xl font-bold text-center mb-4 text-gray-800">Local Expertise</h3>
            <p className="text-gray-600 text-center">Discover hidden gems and popular destinations with insights from local travel experts.</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <Star className="text-blue-800" size={28} />
            </div>
            <h3 className="text-xl font-bold text-center mb-4 text-gray-800">Best Prices</h3>
            <p className="text-gray-600 text-center">Get exclusive deals and competitive rates on accommodations with our price match guarantee.</p>
          </div>
        </div>
      </div>

      {/* Popular Destinations */}
      <div className="bg-gray-100 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800">Popular Destinations</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {destinations.map((dest, idx) => (
              <div
                key={dest.name}
                className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer"
                onClick={() => setSelectedDestination(dest)}
              >
                <div className={`h-40 bg-gradient-to-br ${idx===0?"from-sky-500 to-sky-600":idx===1?"from-blue-600 to-blue-700":idx===2?"from-orange-500 to-orange-600":"from-cyan-600 to-cyan-700"} flex items-center justify-center group-hover:from-sky-600 group-hover:to-sky-700 transition-all relative`}>
                  <img src={dest.image} alt={dest.name} className="absolute inset-0 w-full h-full object-cover opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 text-white">
                    {idx===0||idx===3 ? <Mountain size={24}/> : idx===1 ? <Plane size={24}/> : <Camera size={24}/>}
                  </div>
                  <div className="text-white text-center relative z-10">
                    {idx===0||idx===3 ? <Mountain size={48} className="mx-auto mb-2 opacity-80"/> : idx===1 ? <Plane size={48} className="mx-auto mb-2 opacity-80"/> : <Camera size={48} className="mx-auto mb-2 opacity-80"/>}
                    <span className="text-sm font-medium">{dest.title}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg text-center">{dest.name}</h3>
                  <p className="text-sm text-gray-600 text-center">{dest.description}</p>
                </div>
              </div>
            ))}
          </div>
          {/*<div className="text-center mt-12">
            <button className="inline-flex items-center bg-blue-800 hover:bg-blue-900 text-white font-bold py-3 px-6 rounded-lg transition-colors">
              View All Destinations <ArrowRight className="ml-2" size={16} />
            </button>
          </div>*/}
        </div>
        {/* Destination Detail Modal */}
        {selectedDestination && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full overflow-y-auto">
              <div className="relative">
                <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-700 rounded-t-2xl flex items-center justify-center relative">
                  <img src={selectedDestination.image} alt={selectedDestination.name} className="absolute inset-0 w-full h-full object-cover opacity-60 rounded-t-2xl" />
                  <span className="text-white text-4xl font-bold relative z-10">{selectedDestination.name}</span>
                </div>
                <button
                  onClick={() => setSelectedDestination(null)}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedDestination.title}</h2>
                <div className="text-lg text-gray-700 mb-4">{selectedDestination.description}</div>
                <div className="text-gray-600 mb-4">{selectedDestination.details}</div>
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition" onClick={() => setSelectedDestination(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Experience Types */}
      <div className="container mx-auto px-4 py-20">
        <div className="backdrop-blur-md bg-white/20 rounded-2xl p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white">Types of Experiences</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Mountain className="text-orange-800" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Adventure Tours</h3>
              <p className="text-white">Hiking, wildlife safaris, and thrilling outdoor activities in Sri Lanka's stunning landscapes.</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Camera className="text-blue-800" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Cultural Heritage</h3>
              <p className="text-white">Explore ancient temples, historical sites, and experience the rich cultural traditions.</p>
            </div>
            <div className="text-center">
              <div className="bg-cyan-100 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Hotel className="text-cyan-800" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Beach Relaxation</h3>
              <p className="text-white">Unwind at pristine beaches with luxury resorts and beachside accommodations.</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-blue-800 to-cyan-800 rounded-2xl p-12 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Explore Sri Lanka?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Join thousands of travelers who have discovered the beauty of Sri Lanka with TourLanka.lk. 
            Book your perfect getaway today!
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            {/*<button className="bg-orange-400 hover:bg-orange-500 text-blue-900 font-bold py-4 px-8 rounded-lg text-lg transition-colors">
              Create Account
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-blue-900 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors">
              Browse Destinations
            </button>*/}
          </div>
        </div>
      </div>
    </div>
  );
}