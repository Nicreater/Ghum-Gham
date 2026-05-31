import React from 'react';
import { User, MapPin, Bookmark, Settings, LogOut, Award, Shield } from 'lucide-react';
import useStore from '../store/useStore';

export default function Profile() {
  const { user, darkMode, setUser } = useStore();

  const handleLogout = () => {
    setUser(null);
  };

  const mockUser = user || {
    name: 'Alex Explorer',
    bio: 'Wandering the globe looking for the best street food and secret waterfalls.',
    contributions: 12,
    bookmarks: 45,
    role: 'user'
  };

  // Gamification Logic
  const getBadges = (contributions) => {
    const badges = [];
    if (contributions >= 1) badges.push({ name: 'Novice Explorer', icon: <Award size={16} />, color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' });
    if (contributions >= 5) badges.push({ name: 'Local Guide', icon: <MapPin size={16} />, color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' });
    if (contributions >= 10) badges.push({ name: 'Legend', icon: <Shield size={16} />, color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' });
    return badges;
  };

  const userBadges = getBadges(mockUser.contributions);

  return (
    <div className={`min-h-screen py-12 ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Profile Header */}
        <div className="glass-panel rounded-3xl p-8 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
            <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-primary-500 to-green-300 p-1">
              <div className="w-full h-full bg-white dark:bg-dark-800 rounded-full flex items-center justify-center border-4 border-white dark:border-dark-800">
                <User size={64} className="text-gray-400" />
              </div>
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                <h1 className="text-3xl font-bold">{mockUser.name}</h1>
                {mockUser.role === 'admin' && (
                  <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded-md">ADMIN</span>
                )}
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-lg">{mockUser.bio}</p>
              
              {/* Badges Display */}
              <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-6">
                {userBadges.map((badge, idx) => (
                  <span key={idx} className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${badge.color}`}>
                    {badge.icon} {badge.name}
                  </span>
                ))}
              </div>
              
              <div className="flex justify-center md:justify-start gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-500">{mockUser.contributions}</div>
                  <div className="text-sm text-gray-500 font-medium">Contributions</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-500">{mockUser.bookmarks}</div>
                  <div className="text-sm text-gray-500 font-medium">Saved</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 w-full md:w-auto mt-4 md:mt-0">
              <button className="w-full flex items-center justify-center gap-2 px-6 py-2 bg-gray-100 dark:bg-dark-800 rounded-full font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                <Settings size={18} /> Edit Profile
              </button>
              <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 px-6 py-2 text-red-500 bg-red-50 dark:bg-red-900/10 rounded-full font-medium hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors">
                <LogOut size={18} /> Log Out
              </button>
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="flex overflow-x-auto gap-4 mb-8 border-b border-gray-200 dark:border-gray-800 pb-2">
          {['Places Added', 'Saved Collections', 'Reviews Written'].map((tab) => (
            <button key={tab} className={`whitespace-nowrap pb-2 font-semibold transition-colors ${tab === 'Places Added' ? 'text-primary-500 border-b-2 border-primary-500' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Tabs Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="md:col-span-2 glass-panel p-6 rounded-2xl">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <MapPin className="text-primary-500" /> My Contributions
            </h2>
            <div className="space-y-4">
              <div className="p-4 border border-gray-100 dark:border-gray-800 rounded-xl flex items-center justify-between hover:border-primary-500 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg bg-gray-200 overflow-hidden shrink-0">
                    <img src="https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=200" alt="Poon Hill" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-semibold group-hover:text-primary-500 transition-colors">Poon Hill Sunrise</h3>
                    <p className="text-sm text-gray-500">Added on May 2, 2026</p>
                  </div>
                </div>
                <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-bold">Published</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl h-fit">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Award className="text-primary-500" /> Travel Stats
            </h2>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500 font-medium">Countries Visited</span>
                  <span className="font-bold">4 / 195</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '5%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500 font-medium">Places Discovered</span>
                  <span className="font-bold">12</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '40%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500 font-medium">Reviews Written</span>
                  <span className="font-bold">28</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
