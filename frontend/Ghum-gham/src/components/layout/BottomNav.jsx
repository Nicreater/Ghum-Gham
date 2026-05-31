import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Map, PlusSquare, Bookmark, User } from 'lucide-react';
import useStore from '../../store/useStore';

export default function BottomNav() {
  const { pathname } = useLocation();
  const { user } = useStore();

  const links = [
    { path: '/explore', icon: Compass, label: 'Explore' },
    { path: '/planner', icon: Map, label: 'Planner' },
    { path: '/add-location', icon: PlusSquare, label: 'Add' },
    { path: '/saved', icon: Bookmark, label: 'Saved' },
    { path: user ? '/profile' : '/auth', icon: User, label: user ? 'Profile' : 'Login' }
  ];

  // Don't show bottom nav on Auth screen
  if (pathname === '/auth') return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full bg-white bg-[#111827] border-t ...">

      <div className="flex justify-around items-center h-16">
        {links.map(({ path, icon: Icon, label }) => {
          const isActive = pathname === path || pathname.startsWith(path + '/');
          return (
            <Link 
              key={path} 
              to={path} 
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? 'text-primary-500' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
            >
              <Icon size={20} className={isActive ? 'stroke-2' : 'stroke-[1.5]'} />
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
