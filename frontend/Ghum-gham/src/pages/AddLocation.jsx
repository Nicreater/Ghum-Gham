import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Camera, MapPin, Navigation, Info, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';

function LocationMarker({ position, setPosition }) {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
    },
  });

  return position === null ? null : (
    <Marker position={position}></Marker>
  );
}

export default function AddLocation() {
  const [step, setStep] = useState(1);
  const [position, setPosition] = useState(null);
  const navigate = useNavigate();
  const { darkMode } = useStore();

  const [formData, setFormData] = useState({
    name: '',
    category: 'Nature',
    difficulty: 'Easy',
    cost: 'low',
    description: '',
    instructions: '',
    photos: []
  });

  const handleNext = () => setStep(s => Math.min(4, s + 1));
  const handlePrev = () => setStep(s => Math.max(1, s - 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      lat: position?.lat || 28.39,
      lng: position?.lng || 84.12,
      photos: ["https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=800"], // mock photo
      upvotes: 0
    };

    try {
      const res = await fetch('http://localhost:5000/api/locations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        navigate('/explore');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={`min-h-screen py-12 ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50'}`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold mb-4">Add a New Location</h1>
          <p className="text-gray-500 dark:text-gray-400">Share your discovery with the HiddenAtlas community.</p>
        </div>

        {/* Stepper */}
        <div className="flex justify-between mb-8 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 dark:bg-gray-800 -z-10 -translate-y-1/2"></div>
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${step >= s ? 'bg-primary-500 text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-500'}`}>
              {s}
            </div>
          ))}
        </div>

        <div className="glass-panel rounded-2xl p-8 shadow-xl">
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <h2 className="text-2xl font-bold flex items-center gap-2"><Info className="text-primary-500" /> Basic Details</h2>
              <div>
                <label className="block text-sm font-medium mb-2">Location Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-900 focus:ring-2 focus:ring-primary-500 outline-none" 
                  placeholder="e.g. Hidden Waterfall of Pokhara" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <select 
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-900"
                  >
                    <option>Nature</option><option>Culture</option><option>Hidden Gem</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Difficulty</label>
                  <select 
                    value={formData.difficulty}
                    onChange={e => setFormData({...formData, difficulty: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-900"
                  >
                    <option>Easy</option><option>Moderate</option><option>Hard</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <h2 className="text-2xl font-bold flex items-center gap-2"><MapPin className="text-primary-500" /> Pin on Map</h2>
              <p className="text-sm text-gray-500 mb-4">Click on the map to drop a pin precisely where the location is.</p>
              <div className="h-[400px] w-full rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
                <MapContainer center={[28.39, 84.12]} zoom={6} className="h-full w-full">
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" className={darkMode ? 'map-tiles-dark' : ''} />
                  <LocationMarker position={position} setPosition={setPosition} />
                </MapContainer>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <h2 className="text-2xl font-bold flex items-center gap-2"><Navigation className="text-primary-500" /> Description & Travel</h2>
              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea 
                  rows="4" 
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-900 focus:ring-2 focus:ring-primary-500 outline-none" 
                  placeholder="What makes this place special?"
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">How to get there (Crucial)</label>
                <textarea 
                  rows="4" 
                  value={formData.instructions}
                  onChange={e => setFormData({...formData, instructions: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-900 border-l-4 border-l-primary-500 focus:ring-2 focus:ring-primary-500 outline-none" 
                  placeholder="Step-by-step transport instructions..."
                ></textarea>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6 text-center py-10 animate-in fade-in zoom-in">
              <CheckCircle className="w-20 h-20 mx-auto text-primary-500 mb-4" />
              <h2 className="text-3xl font-bold">Ready to publish!</h2>
              <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">Your contribution helps others discover the beauty of the world. By clicking submit, you confirm the details are accurate.</p>
            </div>
          )}

          {/* Controls */}
          <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 flex justify-between">
            <button 
              onClick={handlePrev}
              disabled={step === 1}
              className={`px-6 py-2 rounded-full font-semibold transition-colors ${step === 1 ? 'opacity-50 cursor-not-allowed' : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
            >
              Back
            </button>
            {step < 4 ? (
              <button 
                onClick={handleNext}
                className="px-6 py-2 rounded-full font-semibold bg-primary-500 text-white hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/30"
              >
                Continue
              </button>
            ) : (
              <button 
                onClick={handleSubmit}
                className="px-6 py-2 rounded-full font-semibold bg-green-500 text-white hover:bg-green-600 transition-colors shadow-lg shadow-green-500/30"
              >
                Publish Location
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
