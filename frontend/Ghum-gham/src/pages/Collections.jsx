import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Bookmark, Folder, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import useStore from '../store/useStore';

export default function Collections() {
  const { darkMode } = useStore();
  
  // Mock collections data
  const [collections] = useState([
    {
      id: 1,
      name: "Nepal Trip 2026",
      placesCount: 12,
      coverImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    },
    {
      id: 2,
      name: "Dream Destinations",
      placesCount: 45,
      coverImage: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800",
    },
    {
      id: 3,
      name: "Hidden Food Gems",
      placesCount: 8,
      coverImage: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
    }
  ]);

  // Mock recent saves
  const recentSaves = [
    { id: '1', name: 'Secret Momo Shop', category: 'Food', photo: "https://images.unsplash.com/photo-1626776876729-abcb42296c0d?w=400" },
    { id: '2', name: 'Poon Hill Viewpoint', category: 'Nature', photo: "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=400" },
    { id: '3', name: 'Trisuli Rafting', category: 'Adventure', photo: "https://images.unsplash.com/photo-1533240332313-0db49b459ad6?w=400" }
  ];

  return (
    <div className={`min-h-[calc(100vh-64px)] p-6 pb-24 md:pb-6 ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold flex items-center gap-3">
              <Bookmark className="text-primary-500" /> Saved Collections
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Organize your dream trips and bucket list places.</p>
          </div>
          <button className="bg-primary-500 text-white px-6 py-3 rounded-full font-bold hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/30 flex items-center gap-2">
            <Plus size={20} /> New Collection
          </button>
        </div>

        {/* Pinterest Style Grid for Collections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {collections.map((collection, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={collection.id} 
              className="group cursor-pointer relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <img src={collection.coverImage} alt={collection.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-bold text-white mb-1">{collection.name}</h3>
                <div className="flex items-center gap-2 text-gray-300 text-sm">
                  <Folder size={14} /> {collection.placesCount} places
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Uncategorized / All Saved Places */}
        <div>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">All Saved Places</h2>
          <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
            {recentSaves.map((place, index) => (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                key={place.id} 
                className="break-inside-avoid glass-panel rounded-2xl overflow-hidden group cursor-pointer"
              >
                <div className="relative">
                  <img src={place.photo} alt={place.name} className="w-full object-cover" />
                  <div className="absolute top-3 left-3 bg-white/90 dark:bg-dark-900/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold">
                    {place.category}
                  </div>
                  <button className="absolute top-3 right-3 bg-primary-500 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                    <Plus size={16} />
                  </button>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-lg mb-1">{place.name}</h4>
                  <Link to={`/location/${place.id}`} className="text-primary-500 text-sm font-medium hover:underline flex items-center gap-1">
                    <MapPin size={14} /> View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
