import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Navigation, Star, ShieldAlert, Languages, ArrowLeft, Bookmark, CloudSun, Wind, Droplets } from 'lucide-react';
import useStore from '../store/useStore';

export default function LocationDetail() {
  const { id } = useParams();
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [translated, setTranslated] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const { darkMode } = useStore();

  useEffect(() => {
    fetch(`http://localhost:5000/api/locations/${id}`)
      .then(res => res.json())
      .then(data => {
        setLocation(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch location:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="flex justify-center py-32"><div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary-500"></div></div>;
  if (!location) return <div className="text-center py-32 text-2xl">Location not found.</div>;

  // Mock translation texts
  const nepaliDesc = "अन्नपूर्ण सूर्योदयको लागि प्रसिद्ध दृष्टिकोण।";
  const nepaliInst = "पोखराबाट बसमा नयाँपुल जानुहोस्, त्यसपछि घोरेपानीसम्म पदयात्रा गर्नुहोस्।";

  const toggleSave = () => {
    setIsSaved(!isSaved);
    // In a real app, POST to /api/users/save
  };

  return (
    <div className={`min-h-screen pb-20 ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Hero Image */}
      <div className="w-full h-[50vh] relative">
        <img src={location.photos && location.photos[0] ? location.photos[0] : "https://via.placeholder.com/1200x600"} alt={location.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
        
        <Link to="/explore" className="absolute top-6 left-6 bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/40 transition-colors">
          <ArrowLeft size={24} />
        </Link>

        <button 
          onClick={toggleSave}
          className={`absolute top-6 right-6 backdrop-blur-md p-3 rounded-full transition-all ${isSaved ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/50' : 'bg-white/20 text-white hover:bg-white/40'}`}
        >
          <Bookmark size={24} className={isSaved ? "fill-white" : ""} />
        </button>

        <div className="absolute bottom-0 left-0 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{location.category}</span>
                <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Star size={12} className="fill-white" /> {location.upvotes || 0}
                </span>
              </div>
              <h1 className="text-5xl font-extrabold text-white mb-2">{location.name}</h1>
              <p className="text-gray-200 flex items-center gap-2 text-lg">
                <MapPin size={20} /> {location.lat?.toFixed(4) || 'N/A'}, {location.lng?.toFixed(4) || 'N/A'}
              </p>
            </div>
            <button className="bg-white text-gray-900 px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors flex items-center gap-2 shadow-xl">
              <Navigation size={20} /> Get Directions
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          
          {/* About Section with Translate */}
          <section className="glass-panel p-8 rounded-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold">About this place</h2>
              <button 
                onClick={() => setTranslated(!translated)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${translated ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400' : 'bg-gray-100 text-gray-700 dark:bg-dark-800 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
              >
                <Languages size={18} />
                {translated ? 'Show Original' : 'Auto-Translate'}
              </button>
            </div>
            <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              {translated && location.id === 1 ? nepaliDesc : location.description}
            </p>
          </section>

          {/* How to Get There Section */}
          <section>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
              <Navigation className="text-primary-500" /> How to get there
            </h2>
            <div className="bg-white dark:bg-dark-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary-500"></div>
              <p className="text-lg text-gray-700 dark:text-gray-300">
                {translated && location.id === 1 ? nepaliInst : location.instructions}
              </p>
              
              <div className="mt-6 flex flex-wrap gap-4 border-t border-gray-100 dark:border-gray-700 pt-6">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-dark-900 px-4 py-2 rounded-lg">
                  <span className="font-semibold text-gray-900 dark:text-white">Difficulty:</span> {location.difficulty}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-dark-900 px-4 py-2 rounded-lg">
                  <span className="font-semibold text-gray-900 dark:text-white">Cost:</span> {location.cost}
                </div>
              </div>
            </div>
          </section>

          {/* Safety Warning */}
          <section className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/30 rounded-2xl p-6 flex gap-4">
            <div className="text-red-500 mt-1">
              <ShieldAlert size={28} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-red-800 dark:text-red-400 mb-1">Safety Notes</h3>
              <p className="text-red-700 dark:text-red-300/80">Always check local weather before trekking. Travel in groups if possible.</p>
            </div>
          </section>

        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Live Weather Widget Mock */}
          <div className="bg-gradient-to-br from-blue-500 to-cyan-400 p-6 rounded-2xl text-white shadow-lg">
            <h3 className="font-bold text-lg mb-4 opacity-90 flex items-center gap-2"><CloudSun size={20} /> Current Weather Forecast</h3>
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-5xl font-light">22°C</div>
                <div className="text-blue-100 mt-1">Partly Cloudy</div>
              </div>
              <CloudSun size={64} className="text-yellow-300" strokeWidth={1.5} />
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm bg-black/10 rounded-xl p-4">
              <div className="flex items-center gap-2"><Wind size={16} /> 12 km/h</div>
              <div className="flex items-center gap-2"><Droplets size={16} /> 45% Hum</div>
            </div>
          </div>

          {/* Gallery */}
          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="font-bold text-xl mb-4">Gallery</h3>
            <div className="grid grid-cols-2 gap-2">
              <img src={location.photos && location.photos[0] ? location.photos[0] : "https://via.placeholder.com/300"} className="w-full h-32 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity" alt="Gallery 1" />
              <img src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500" className="w-full h-32 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity" alt="Gallery 2" />
            </div>
            <button className="w-full mt-4 py-2 bg-gray-100 dark:bg-dark-800 rounded-lg text-sm font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              View All Photos
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <h2 className="text-3xl font-bold mb-8">Traveler Reviews</h2>
        <div className="glass-panel p-8 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="col-span-1 border-r border-gray-100 dark:border-gray-800 pr-8">
            <div className="text-5xl font-extrabold text-primary-500 mb-2">4.8</div>
            <div className="flex items-center gap-1 text-yellow-500 mb-2">
              {[1,2,3,4,5].map(star => <Star key={star} size={20} className="fill-yellow-500" />)}
            </div>
            <p className="text-gray-500">Based on 124 reviews</p>
            <button className="w-full mt-6 bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-3 rounded-xl font-bold hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
              Write a Review
            </button>
          </div>

          <div className="col-span-2 space-y-6">
            <div className="border-b border-gray-100 dark:border-gray-800 pb-6">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold">JD</div>
                  <div>
                    <h4 className="font-bold">John Doe</h4>
                    <p className="text-xs text-gray-500">Visited May 2026</p>
                  </div>
                </div>
                <div className="flex gap-1 text-yellow-500"><Star size={14} className="fill-yellow-500"/> <Star size={14} className="fill-yellow-500"/> <Star size={14} className="fill-yellow-500"/> <Star size={14} className="fill-yellow-500"/> <Star size={14} className="fill-yellow-500"/></div>
              </div>
              <p className="text-gray-700 dark:text-gray-300">Absolutely breathtaking views! The hike up was tough but the sunrise made every single step worth it. Highly recommend bringing warm clothes as it gets freezing at the top.</p>
            </div>
            
            <div className="border-b border-gray-100 dark:border-gray-800 pb-6">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold">AS</div>
                  <div>
                    <h4 className="font-bold">Anna Smith</h4>
                    <p className="text-xs text-gray-500">Visited April 2026</p>
                  </div>
                </div>
                <div className="flex gap-1 text-yellow-500"><Star size={14} className="fill-yellow-500"/> <Star size={14} className="fill-yellow-500"/> <Star size={14} className="fill-yellow-500"/> <Star size={14} className="fill-yellow-500"/> <Star size={14} /></div>
              </div>
              <p className="text-gray-700 dark:text-gray-300">Great spot, but very crowded during peak season. Try to get there very early!</p>
            </div>
          </div>

        </div>
      </div>

      {/* Similar Places */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pb-12">
        <h2 className="text-3xl font-bold mb-8">Similar places nearby</h2>
        <div className="flex overflow-x-auto gap-6 pb-6 snap-x">
          {[1,2,3,4].map(item => (
            <div key={item} className="snap-start shrink-0 w-[280px] glass-panel rounded-2xl overflow-hidden group cursor-pointer hover:-translate-y-1 transition-all">
              <div className="h-40 overflow-hidden relative">
                <img src={`https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400&q=80&sig=${item}`} alt="Similar" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1">
                  <Star size={12} className="text-yellow-500 fill-yellow-500"/> 4.{item}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold mb-1 line-clamp-1">Mountain Peak {item}</h3>
                <p className="text-xs text-gray-500 flex items-center gap-1"><MapPin size={12} /> 12km away</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
