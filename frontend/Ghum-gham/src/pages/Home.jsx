import React, { useEffect, useState } from 'react';
import { Compass, TrendingUp, MapPin, Search, ArrowRight, Star, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import useStore from '../store/useStore';

// Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Home() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { darkMode } = useStore();

  useEffect(() => {
    fetch('http://localhost:5000/api/locations')
      .then(res => res.json())
      .then(data => {
        setLocations(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className={`min-h-[calc(100vh-64px)] ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50 text-gray-900'}`}
    >
      {/* Hero Section */}
      <div className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 dark:bg-black/60"></div>
        </div>

        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg"
          >
            Find Your Next <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-green-300">Adventure</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto drop-shadow-md"
          >
            Discover hidden gems, iconic landmarks, and local secrets shared by our global community of explorers.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="bg-white dark:bg-dark-800 p-2 rounded-full shadow-2xl flex items-center max-w-3xl mx-auto border border-gray-100 dark:border-gray-700"
          >
            <div className="pl-6 text-gray-400"><Search size={24} /></div>
            <input
              type="text"
              placeholder="Where do you want to go?"
              className="w-full bg-transparent border-none focus:ring-0 text-lg px-4 py-3 text-gray-900 dark:text-white placeholder-gray-500 outline-none"
            />
            <Link to="/explore" className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors whitespace-nowrap shadow-lg shadow-primary-500/30">
              Search
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Categories Horizontal Scroll */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 4 }
          }}
          className="pb-10"
        >
          {['Nature', 'Culture', 'Food', 'Adventure', 'Hidden Gem', 'Urban'].map((cat, i) => (
            <SwiperSlide key={cat}>
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + (i * 0.1) }}
                className="bg-white dark:bg-dark-800 p-6 rounded-2xl shadow-xl text-center cursor-pointer border border-gray-100 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 hover:-translate-y-2 transition-all duration-300"
              >
                <h3 className="font-bold text-lg">{cat}</h3>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Trending Sliding Carousel */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold flex items-center gap-2">
            <TrendingUp className="text-primary-500" /> Trending Locations
          </h2>
          <Link to="/explore" className="text-primary-500 font-medium hover:text-primary-600 flex items-center gap-1">
            View All <ArrowRight size={18} />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div></div>
        ) : locations.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-dark-800 rounded-2xl border border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-2">No locations found</h3>
            <p className="text-gray-500 mb-6">Be the first to share a hidden gem!</p>
            <Link to="/add-location" className="bg-primary-500 text-white px-6 py-3 rounded-full font-bold">Add a Place</Link>
          </div>
        ) : (
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 }
            }}
            className="pb-16 px-2 pt-2"
          >
            {locations.map((loc) => (
              <SwiperSlide key={loc.id}>
                <div className="bg-white dark:bg-dark-800 rounded-3xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 h-[450px] flex flex-col group relative">

                  <div className="relative h-56 shrink-0 overflow-hidden">
                    <img
                      src={loc.photos?.[0] || "https://via.placeholder.com/400"}
                      alt={loc.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {loc.category}
                    </div>
                    <button className="absolute top-4 right-4 bg-white/80 dark:bg-dark-900/80 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/30 text-gray-400 hover:text-red-500 transition-colors">
                      <Heart size={18} />
                    </button>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-1 text-sm font-bold text-yellow-500 mb-2">
                      <Star size={16} className="fill-yellow-500" /> {loc.upvotes || 0}
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary-500 transition-colors line-clamp-1">{loc.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2 flex-1">{loc.description}</p>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <MapPin size={16} /> {loc.difficulty}
                      </div>
                      <Link to={`/location/${loc.id}`} className="bg-gray-100 dark:bg-dark-700 hover:bg-primary-500 hover:text-white text-gray-900 dark:text-gray-100 px-4 py-2 rounded-xl text-sm font-bold transition-colors">
                        Explore
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-primary-500 py-24 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1200')] bg-cover bg-center"></div>
        <div className="relative z-10 max-w-2xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Know a place that belongs on the map?</h2>
          <p className="text-xl mb-10 text-primary-100">Help travelers around the world by adding your favorite hidden gems to HiddenAtlas.</p>
          <Link to="/add-location" className="bg-white text-primary-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-2xl inline-block">
            Contribute Now
          </Link>
        </div>
      </div>

    </motion.div>
  );
}