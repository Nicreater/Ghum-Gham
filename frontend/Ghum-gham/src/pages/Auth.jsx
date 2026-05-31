import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail, Lock, LogIn, UserPlus, ArrowRight, ShieldCheck,
  GitHub, Twitter, Globe, CheckCircle2, Eye, EyeOff, AlertTriangle
} from 'lucide-react';
import useStore from '../store/useStore';

export default function Auth() {
  const [view, setView] = useState('login'); // 'login' | 'register' | 'forgot'
  const [formData, setFormData] = useState({ email: '', password: '', username: '', terms: false });
  const [showPass, setShowPass] = useState(false);
  const [passStrength, setPassStrength] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { setUser, darkMode, setIsGuest } = useStore();
  const navigate = useNavigate();

  // Password Strength Logic
  useEffect(() => {
    let strength = 0;
    if (formData.password.length > 6) strength += 25;
    if (/[A-Z]/.test(formData.password)) strength += 25;
    if (/[0-9]/.test(formData.password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(formData.password)) strength += 25;
    setPassStrength(strength);
  }, [formData.password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const endpoint = view === 'login' ? '/api/auth/login' : '/api/auth/signup';

    try {
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Authentication failed');
      setUser(data.user);
      navigate('/profile');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 md:p-10 relative overflow-hidden transition-colors duration-700 ${darkMode ? 'bg-[#020203]' : 'bg-slate-50'}`}>

      {/* Background FX - "The Nebula" */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-indigo-600/10 blur-[140px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-500/10 blur-[120px] rounded-full" />
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-[1100px] grid lg:grid-cols-2 sss-glass rounded-[40px] overflow-hidden shadow-2xl border border-white/5 relative z-10">

        {/* Left Side: Brand & Social Proof */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-zinc-900 to-black relative overflow-hidden">
          <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/40">
                <ShieldCheck className="text-white" size={24} />
              </div>
              <span className="text-xl font-black tracking-tighter text-white italic">HIDDEN ATLAS</span>
            </div>
            <h2 className="text-5xl font-black text-white leading-tight mb-6">
              THE WORLD'S <br /> <span className="text-primary-500">FINAL FRONTIER.</span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-sm">Join the network of scouts documenting the most elusive spots on the planet.</p>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-6">
            <div className="sss-glass p-4 rounded-2xl border-white/5">
              <h4 className="text-white font-black text-2xl">50K+</h4>
              <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest">Active Scouts</p>
            </div>
            <div className="sss-glass p-4 rounded-2xl border-white/5">
              <h4 className="text-white font-black text-2xl">120+</h4>
              <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest">Countries</p>
            </div>
          </div>
        </div>

        {/* Right Side: The Form */}
        <div className="p-8 md:p-14 bg-black/40 backdrop-blur-md">
          <div className="flex justify-between items-center mb-10">
            <div className="flex gap-2">
              <button
                onClick={() => setView('login')}
                className={`px-4 py-2 rounded-full text-xs font-black tracking-widest transition-all ${view === 'login' ? 'bg-white text-black' : 'text-zinc-500'}`}
              >LOGIN</button>
              <button
                onClick={() => setView('register')}
                className={`px-4 py-2 rounded-full text-xs font-black tracking-widest transition-all ${view === 'register' ? 'bg-white text-black' : 'text-zinc-500'}`}
              >REGISTER</button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.form
              key={view}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {view === 'register' && (
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1">Username</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="ShadowWalker"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 text-white outline-none focus:border-primary-500 transition-all"
                      onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1">Email Address</label>
                <input
                  type="email"
                  placeholder="explorer@atlas.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 text-white outline-none focus:border-primary-500 transition-all"
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1">Password</label>
                  {view === 'login' && <button type="button" className="text-[10px] text-primary-500 font-bold uppercase tracking-widest hover:underline">Forgot?</button>}
                </div>
                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 text-white outline-none focus:border-primary-500 transition-all pr-12"
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500">
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {/* Strength Meter */}
                {view === 'register' && (
                  <div className="flex gap-1 mt-2 px-1">
                    {[25, 50, 75, 100].map((step) => (
                      <div key={step} className={`h-1 flex-1 rounded-full transition-all duration-500 ${passStrength >= step ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-white/10'}`} />
                    ))}
                  </div>
                )}
              </div>

              {view === 'register' && (
                <div className="flex items-center gap-3 py-2">
                  <input type="checkbox" className="w-5 h-5 rounded-md accent-primary-500" required />
                  <label className="text-xs text-zinc-400 font-medium">I accept the <span className="text-white underline cursor-pointer">Protocol Terms</span></label>
                </div>
              )}

              <button disabled={loading} className="w-full bg-primary-500 hover:bg-primary-400 text-white font-black py-4 rounded-2xl shadow-xl shadow-primary-500/20 transition-all flex items-center justify-center gap-3">
                {loading ? "PROCESSING..." : view === 'login' ? "INITIALIZE SESSION" : "CREATE ATLAS IDENTITY"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </motion.form>
          </AnimatePresence>

          <div className="relative my-10 text-center">
            <span className="bg-[#0c0c0c] px-4 text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em] relative z-10">Access Via Third-Party</span>
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5"></div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <button className="flex items-center justify-center p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white hover:text-black transition-all group">
              <Globe size={20} className="group-hover:scale-110 transition-transform" />
            </button>
            <button className="flex items-center justify-center p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white hover:text-black transition-all group">
              <GitHub size={20} className="group-hover:scale-110 transition-transform" />
            </button>
            <button className="flex items-center justify-center p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white hover:text-black transition-all group">
              <Twitter size={20} className="group-hover:scale-110 transition-transform" />
            </button>
          </div>

          <button
            onClick={() => { setIsGuest(true); navigate('/'); }}
            className="w-full mt-8 text-center text-[10px] font-black text-zinc-500 uppercase tracking-widest hover:text-white transition-colors"
          >
            Enter as Anonymous Guest (Restricted Access)
          </button>
        </div>
      </motion.div>
    </div>
  );
}