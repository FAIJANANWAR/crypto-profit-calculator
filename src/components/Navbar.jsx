import React from 'react';
import { Mail, User, ExternalLink, Activity } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-darkbg-800 bg-darkbg-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          
          {/* Logo / Brand */}
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)] text-emerald-400">
              <Activity className="h-6 w-6 animate-pulse" />
            </div>
            <div>
              <span className="font-sans text-xl font-bold tracking-tight text-white sm:text-2xl">
                Crypto<span className="text-emerald-500">Calc</span>
              </span>
              <div className="hidden text-[10px] text-slate-400 sm:block uppercase tracking-widest font-semibold">
                Profit Optimizer
              </div>
            </div>
          </div>

          {/* Developer Credentials Card */}
          <div className="hidden lg:flex items-center gap-4 rounded-xl border border-darkbg-700 bg-darkbg-900/40 p-2 pr-4 text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 border border-indigo-500/25 text-indigo-400">
              <User className="h-5 w-5" />
            </div>
            <div className="text-xs">
              <div className="font-semibold text-slate-200">Faijan Anwar</div>
              <div className="flex items-center gap-1.5 text-slate-400 hover:text-indigo-400 transition-colors">
                <Mail className="h-3 w-3" />
                <a href="mailto:faizan244244@gmail.com">faizan244244@gmail.com</a>
              </div>
            </div>
          </div>

          {/* Action Button & Responsive Info */}
          <div className="flex items-center gap-3">
            {/* Mobile/Tablet Developer Dropdown or Inline Info */}
            <div className="flex flex-col text-right text-xs lg:hidden">
              <span className="font-medium text-slate-300">Faijan Anwar</span>
              <span className="text-[10px] text-slate-500">faizan244244@gmail.com</span>
            </div>

            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-2.5 text-sm font-semibold text-darkbg-950 transition-all duration-300 hover:from-emerald-400 hover:to-teal-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            >
              <span className="relative z-10 font-bold uppercase tracking-wide">
                Built for Digital Heroes
              </span>
              <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

        </div>
      </div>
    </header>
  );
}
