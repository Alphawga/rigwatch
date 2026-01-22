
import React, { useState } from 'react';
import { COLORS } from '../constants';

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#F1FDF6] px-4 py-12">
      <div className="mb-8 text-center max-w-sm">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#155E3E] to-[#1B4332] flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-green-900/20">
            RW
          </div>
          <span className="text-3xl font-black text-black tracking-tight">RigWatch</span>
        </div>
        <p className="text-black text-sm font-black leading-relaxed px-4">
          Eliminating unplanned Downtime through Intelligent Maintenance
        </p>
      </div>

      <div className="w-full max-w-[480px] bg-white rounded-[40px] shadow-[0_20px_50px_rgba(21,94,62,0.08)] border border-green-100 p-8 md:p-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-black mb-2">Login</h1>
          <p className="text-black font-bold uppercase text-[10px] tracking-widest opacity-60">Hi, Welcome back 👋</p>
        </div>

        <button className="w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-white border border-slate-300 rounded-2xl text-black text-sm font-black hover:bg-slate-50 transition-all mb-8 group">
          <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335" />
          </svg>
          Login with Google
        </button>

        <div className="relative flex items-center mb-8">
          <div className="flex-grow border-t border-slate-200"></div>
          <span className="flex-shrink mx-4 text-black text-[11px] font-black uppercase tracking-widest">or Login with Email</span>
          <div className="flex-grow border-t border-slate-200"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-black text-sm font-black mb-2 ml-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. johndoe@rigwatch.ng"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-5 text-sm text-black font-bold focus:outline-none focus:ring-4 focus:ring-green-700/5 focus:bg-white transition-all placeholder:text-slate-400"
            />
          </div>

          <div>
            <label className="block text-black text-sm font-black mb-2 ml-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-5 text-sm text-black font-bold focus:outline-none focus:ring-4 focus:ring-green-700/5 focus:bg-white transition-all placeholder:text-slate-400 pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-black hover:text-green-700 transition-colors"
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" /></svg>
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between py-1">
            <label className="flex items-center gap-2 cursor-pointer group">
              <div className="relative flex items-center">
                <input type="checkbox" className="peer sr-only" />
                <div className="w-5 h-5 bg-slate-50 border border-slate-300 rounded-md peer-checked:bg-green-700 peer-checked:border-green-700 transition-all"></div>
                <svg className="absolute w-3.5 h-3.5 text-white left-[3px] opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
              </div>
              <span className="text-xs font-black text-black group-hover:text-green-700 transition-colors">Remember Me</span>
            </label>
            <a href="#" className="text-xs font-black text-green-900 hover:text-green-700 transition-colors hover:underline underline-offset-4">
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-[#155E3E] text-white py-4 rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-green-800 transition-all shadow-xl shadow-green-900/20 active:scale-[0.98]"
          >
            Sign In
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-sm text-black font-bold">
            Not registered yet?{' '}
            <a href="#" className="text-green-900 font-black hover:text-green-700 transition-colors inline-flex items-center gap-1 group">
              Create an account
              <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </a>
          </p>
        </div>
      </div>

      <footer className="mt-12 text-black text-[11px] font-black uppercase tracking-[0.3em] opacity-80">
        @2026 RigWatch Nigeria • Secure Field Operations
      </footer>
    </div>
  );
};

export default LoginPage;
