import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({
      // --- Core State ---
      user: null,
      isGuest: false,
      darkMode: true, // Defaulting to true because Atlas looks better in dark mode
      language: 'en',
      
      // --- Auth Actions ---
      setUser: (user) => set({ 
        user, 
        isGuest: false 
      }),
      
      setIsGuest: (val) => set({ 
        isGuest: val, 
        user: null 
      }),
      
      logout: () => set({ 
        user: null, 
        isGuest: false 
      }),

      // --- UI Actions ---
      toggleDarkMode: () => set((state) => ({ 
        darkMode: !state.darkMode 
      })),
      
      setLanguage: (language) => set({ 
        language 
      }),
    }),
    {
      name: 'atlas-vault', // Unique key for local storage
    }
  )
);

export default useStore;