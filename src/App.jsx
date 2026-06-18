import React from 'react';
import Navbar from './components/Navbar';
import Calculator from './components/Calculator';
import InfoSection from './components/InfoSection';

function App() {
  return (
    <div className="relative min-h-screen bg-darkbg-950 bg-grid-pattern text-slate-100 flex flex-col justify-between selection:bg-emerald-500/20 selection:text-emerald-400">
      
      {/* Background Radial Glow Blobs */}
      <div className="absolute inset-0 radial-glow-emerald pointer-events-none" />
      <div className="absolute inset-0 radial-glow-indigo pointer-events-none" />

      {/* Main Content Layout */}
      <div className="relative z-10 flex flex-col flex-grow">
        
        {/* Navbar */}
        <Navbar />

        {/* Hero Header Section */}
        <div className="text-center pt-12 md:pt-16 pb-2 px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-6">
            📈 Real-Time Profit Calculation
          </div>
          <h1 className="font-sans text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
            Crypto Profit <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-400 bg-clip-text text-transparent">Calculator</span>
          </h1>
          <p className="mt-4 text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Calculate your potential crypto returns, net profits, and Return on Investment (ROI) instantly. Adjust exchange fees and view breakdown breakdowns in real-time.
          </p>
        </div>

        {/* Calculator Widget */}
        <Calculator />

        {/* Info Formulas Section */}
        <InfoSection />

      </div>

      {/* Footer */}
      <footer className="relative z-10 w-full border-t border-darkbg-800 bg-darkbg-950 py-8 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <p className="font-medium text-slate-400">
            Built using free tools and deployable on Vercel Hobby Plan.
          </p>
          <p className="text-slate-600">
            © {new Date().getFullYear()} CryptoCalc. Developed by Faijan Anwar (faizan244244@gmail.com).
          </p>
        </div>
      </footer>

    </div>
  );
}

export default App;
