import { Filter, Star, Navigation2, Layers, Zap, Clock } from 'lucide-react';

export default function Explore() {
  return (
    <div className="h-[calc(100vh-68px)] flex overflow-hidden bg-[#050505]">
      {/* Dense Sidebar - Features: Filters, Live Feed, List */}
      <aside className="w-[450px] border-r border-white/5 flex flex-col bg-black/20 backdrop-blur-3xl z-50">
        
        {/* Statistics Bar */}
        <div className="grid grid-cols-3 border-b border-white/5">
          <div className="p-4 border-r border-white/5 text-center">
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-tighter">Nearby</p>
            <p className="text-xl font-black text-white">42</p>
          </div>
          <div className="p-4 border-r border-white/5 text-center">
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-tighter">Verified</p>
            <p className="text-xl font-black text-emerald-500">12</p>
          </div>
          <div className="p-4 text-center">
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-tighter">High Risk</p>
            <p className="text-xl font-black text-red-500">03</p>
          </div>
        </div>

        {/* Dynamic Filters Area */}
        <div className="p-6 space-y-4 border-b border-white/5">
          <div className="flex justify-between items-center">
            <h3 className="font-black text-xs uppercase tracking-[0.2em] text-zinc-400">Tactical Filters</h3>
            <button className="text-[10px] font-bold text-primary-500 flex items-center gap-1 hover:underline">
              <Filter size={12}/> RESET
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Urban', 'Nature', 'Abandoned', 'Restricted', 'Underground'].map(tag => (
              <button key={tag} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[11px] font-bold text-zinc-400 hover:border-primary-500 hover:text-white transition-all">
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* The Location List with Rich Data */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="sss-glass sss-card p-4 rounded-[24px] group border-white/5 hover:border-primary-500/50 cursor-pointer">
              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 relative">
                  <img src={`https://picsum.photos/seed/${i+20}/200`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute bottom-1 right-1 bg-black/80 backdrop-blur px-1.5 py-0.5 rounded text-[8px] font-black text-white">4.92km</div>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-white group-hover:text-primary-500 transition-colors">Sector 7 Containment</h4>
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
          ))}
        </div>
      </aside>

      {/* Main Map View with Tactical Overlays */}
      <main className="flex-1 relative">
        <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center text-zinc-800 font-black text-9xl">
          MAP_VIEW
        </div>

        {/* Map UI Overlays */}
        <div className="absolute top-6 right-6 flex flex-col gap-3">
          <div className="sss-glass p-1.5 rounded-2xl border-white/10 flex flex-col gap-1">
            <button className="p-3 bg-white text-black rounded-xl hover:scale-105 transition-transform"><Layers size={20}/></button>
            <button className="p-3 hover:bg-white/10 rounded-xl text-white transition-colors"><Navigation2 size={20}/></button>
            <button className="p-3 hover:bg-white/10 rounded-xl text-white transition-colors"><Zap size={20}/></button>
          </div>
          
          <div className="sss-glass p-3 rounded-2xl border-white/10 flex items-center gap-3">
            <Clock size={16} className="text-primary-500" />
            <span className="text-xs font-black text-white tabular-nums">14:22:05 UTC</span>
          </div>
        </div>

        {/* Active Scout Feed (Bottom Left) */}
        <div className="absolute bottom-6 left-6 max-w-xs w-full">
          <div className="sss-glass p-4 rounded-2xl border-white/5 space-y-3">
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest border-b border-white/5 pb-2">Live Recon Feed</p>
            {[1, 2].map(feed => (
              <div key={feed} className="flex gap-3 items-center opacity-70 hover:opacity-100 transition-opacity">
                <div className="w-8 h-8 rounded-full bg-zinc-800 shrink-0 border border-white/10" />
                <div>
                  <p className="text-[10px] text-white font-bold leading-none">Scout_X9 added "Vortex Point"</p>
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