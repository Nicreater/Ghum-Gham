import React, { useEffect, useState } from 'react';
import { Filter, Star, Navigation2, Layers, Zap, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import useStore from '../store/useStore';

export default function Explore() {
  const { darkMode } = useStore();
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/locations')
      .then(res => res.json())
      .then(data => {
        setLocations(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className={`h-[calc(100vh-64px)] flex overflow-hidden transition-colors duration-300 ${darkMode ? 'bg-[#050505]' : 'bg-gray-50'}`}>
      <aside className={`w-[450px] border-r flex flex-col backdrop-blur-3xl z-50 transition-colors duration-300 ${darkMode ? 'border-white/5 bg-black/20' : 'border-gray-200 bg-white/80'}`}>
        
        <div className={`grid grid-cols-3 border-b ${darkMode ? 'border-white/5' : 'border-gray-200'}`}>
          <div className={`p-4 border-r text-center ${darkMode ? 'border-white/5' : 'border-gray-200'}`}>
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-tighter">Nearby</p>
            <p className={`text-xl font-black ${darkMode ? 'text-white' : 'text-gray-900'}`}>42</p>
          </div>
          <div className={`p-4 border-r text-center ${darkMode ? 'border-white/5' : 'border-gray-200'}`}>
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-tighter">Verified</p>
            <p className="text-xl font-black text-emerald-500">12</p>
          </div>
          <div className="p-4 text-center">
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-tighter">High Risk</p>
            <p className="text-xl font-black text-red-500">03</p>
          </div>
        </div>

        <div className={`p-6 space-y-4 border-b ${darkMode ? 'border-white/5' : 'border-gray-200'}`}>
          <div className="flex justify-between items-center">
            <h3 className="font-black text-xs uppercase tracking-[0.2em] text-zinc-400">Tactical Filters</h3>
            <button className="text-[10px] font-bold text-primary-500 flex items-center gap-1 hover:underline">
              <Filter size={12}/> RESET
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Urban', 'Nature', 'Abandoned', 'Hidden Gem', 'Adventure'].map(tag => (
              <button key={tag} className={`px-3 py-1.5 rounded-lg border text-[11px] font-bold transition-all ${darkMode ? 'bg-white/5 border-white/10 text-zinc-400 hover:border-primary-500 hover:text-white' : 'bg-gray-100 border-gray-200 text-gray-600 hover:border-primary-500 hover:text-primary-600'}`}>
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
          {loading ? (
            <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div></div>
          ) : locations.length === 0 ? (
            [1, 2, 3, 4, 5].map((i) => (
              <div key={i} className={`rounded-[24px] p-4 border group cursor-pointer transition-all ${darkMode ? 'sss-glass border-white/5 hover:border-primary-500/50' : 'bg-white border-gray-200 hover:border-primary-500 shadow-sm'}`}>
                <div className="flex gap-4">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 relative">
                    <img src={`https://picsum.photos/seed/${i+20}/200`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute bottom-1 right-1 bg-black/80 backdrop-blur px-1.5 py-0.5 rounded text-[8px] font-black text-white">4.92km</div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className={`font-bold group-hover:text-primary-500 transition-colors ${darkMode ? 'text-white' : 'text-gray-900'}`}>Sector 7 Containment</h4>
                      <Star size={14} className="text-yellow-500 fill-yellow-500" />
                    </div>
                    <p className="text-xs text-zinc-500 mt-1 line-clamp-2">Abandoned research facility with intact subterranean levels. High difficulty.</p>
                    <div className="flex gap-2 mt-3">
                      <span className="bg-emerald-500/10 text-emerald-500 text-[9px] font-black px-2 py-0.5 rounded uppercase">Verified</span>
                      <span className="bg-red-500/10 text-red-500 text-[9px] font-black px-2 py-0.5 rounded uppercase">Hazard Lvl 3</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            locations.map((loc) => (
              <Link key={loc.id} to={`/location/${loc.id}`} className={`block rounded-[24px] p-4 border group cursor-pointer transition-all ${darkMode ? 'sss-glass border-white/5 hover:border-primary-500/50' : 'bg-white border-gray-200 hover:border-primary-500 shadow-sm'}`}>
                <div className="flex gap-4">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 relative">
                    <img src={loc.photos?.[0] || `https://picsum.photos/seed/${loc.id}/200`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute bottom-1 right-1 bg-black/80 backdrop-blur px-1.5 py-0.5 rounded text-[8px] font-black text-white">{loc.difficulty || 'N/A'}</div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className={`font-bold group-hover:text-primary-500 transition-colors ${darkMode ? 'text-white' : 'text-gray-900'}`}>{loc.name}</h4>
                      <Star size={14} className="text-yellow-500 fill-yellow-500" />
                    </div>
                    <p className="text-xs text-zinc-500 mt-1 line-clamp-2">{loc.description}</p>
                    <div className="flex gap-2 mt-3">
                      {loc.category && <span className="bg-primary-500/10 text-primary-500 text-[9px] font-black px-2 py-0.5 rounded uppercase">{loc.category}</span>}
                      <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase ${loc.status === 'approved' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-yellow-500/10 text-yellow-500'}`}>{loc.status || 'pending'}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </aside>

      <main className="flex-1 relative">
        <div className={`absolute inset-0 flex items-center justify-center font-black text-9xl ${darkMode ? 'bg-zinc-900 text-zinc-800' : 'bg-gray-200 text-gray-300'}`}>
          MAP_VIEW
        </div>

        <div className="absolute top-6 right-6 flex flex-col gap-3">
          <div className={`sss-glass p-1.5 rounded-2xl flex flex-col gap-1 ${darkMode ? 'border-white/10' : 'border-gray-200'}`}>
            <button className={`p-3 rounded-xl transition-all ${darkMode ? 'bg-white text-black hover:scale-105' : 'bg-gray-900 text-white hover:scale-105'}`}><Layers size={20}/></button>
            <button className={`p-3 rounded-xl transition-colors ${darkMode ? 'hover:bg-white/10 text-white' : 'hover:bg-gray-200 text-gray-600'}`}><Navigation2 size={20}/></button>
            <button className={`p-3 rounded-xl transition-colors ${darkMode ? 'hover:bg-white/10 text-white' : 'hover:bg-gray-200 text-gray-600'}`}><Zap size={20}/></button>
          </div>
          
          <div className={`sss-glass p-3 rounded-2xl flex items-center gap-3 ${darkMode ? 'border-white/10' : 'border-gray-200'}`}>
            <Clock size={16} className="text-primary-500" />
            <span className="text-xs font-black tabular-nums text-white">14:22:05 UTC</span>
          </div>
        </div>

        <div className="absolute bottom-6 left-6 max-w-xs w-full">
          <div className={`sss-glass p-4 rounded-2xl space-y-3 ${darkMode ? 'border-white/5' : 'border-gray-200'}`}>
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest border-b border-white/5 pb-2">Live Recon Feed</p>
            {[1, 2].map(feed => (
              <div key={feed} className="flex gap-3 items-center opacity-70 hover:opacity-100 transition-opacity">
                <div className={`w-8 h-8 rounded-full shrink-0 border ${darkMode ? 'bg-zinc-800 border-white/10' : 'bg-gray-200 border-gray-300'}`} />
                <div>
                  <p className={`text-[10px] font-bold leading-none ${darkMode ? 'text-white' : 'text-gray-900'}`}>Scout_X9 added "Vortex Point"</p>
                  <p className="text-[9px] text-zinc-500">2 minutes ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
