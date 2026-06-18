import React from 'react';
import { Info, HelpCircle, ArrowRight, ShieldCheck, HelpCircle as HelpIcon } from 'lucide-react';

export default function InfoSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-16">
      <div className="glass-card rounded-3xl p-6 md:p-8">
        
        {/* Title */}
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-400">
            <Info className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white md:text-2xl">How It Works & Calculation Formulas</h2>
            <p className="text-sm text-slate-400">Learn how transaction fees and entry/exit prices affect your net returns</p>
          </div>
        </div>

        {/* Formulas Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Formula 1 */}
          <div className="rounded-2xl border border-darkbg-800 bg-darkbg-950/40 p-5 hover:border-darkbg-700 transition-colors">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full inline-block mb-3">
              Step 1
            </span>
            <h3 className="font-bold text-white mb-2 text-sm">Total Investment</h3>
            <div className="font-mono text-xs text-slate-300 bg-darkbg-900/50 p-2.5 rounded-xl border border-darkbg-800 mb-2">
              (Buy Price × Qty) + Buy Fee
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your initial capital outflow, including the exchange buy transaction fee.
            </p>
          </div>

          {/* Formula 2 */}
          <div className="rounded-2xl border border-darkbg-800 bg-darkbg-950/40 p-5 hover:border-darkbg-700 transition-colors">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full inline-block mb-3">
              Step 2
            </span>
            <h3 className="font-bold text-white mb-2 text-sm">Total Return</h3>
            <div className="font-mono text-xs text-slate-300 bg-darkbg-900/50 p-2.5 rounded-xl border border-darkbg-800 mb-2">
              (Sell Price × Qty) - Sell Fee
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              The gross proceeds from selling your assets, minus the exchange sell transaction fee.
            </p>
          </div>

          {/* Formula 3 */}
          <div className="rounded-2xl border border-darkbg-800 bg-darkbg-950/40 p-5 hover:border-darkbg-700 transition-colors">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full inline-block mb-3">
              Step 3
            </span>
            <h3 className="font-bold text-white mb-2 text-sm">Profit / Loss</h3>
            <div className="font-mono text-xs text-slate-300 bg-darkbg-900/50 p-2.5 rounded-xl border border-darkbg-800 mb-2">
              Total Return - Total Invest
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              The final net capital gain or loss. Negative values denote a net trading loss.
            </p>
          </div>

          {/* Formula 4 */}
          <div className="rounded-2xl border border-darkbg-800 bg-darkbg-950/40 p-5 hover:border-darkbg-700 transition-colors">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full inline-block mb-3">
              Step 4
            </span>
            <h3 className="font-bold text-white mb-2 text-sm">ROI Percentage</h3>
            <div className="font-mono text-xs text-slate-300 bg-darkbg-900/50 p-2.5 rounded-xl border border-darkbg-800 mb-2">
              (Net Profit / Invest) × 100
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Return on Investment indicates your trade's efficiency relative to the size of the initial stake.
            </p>
          </div>

        </div>

        {/* Practical Example accordion block */}
        <div className="mt-8 border-t border-darkbg-800 pt-6">
          <h3 className="text-base font-bold text-white mb-3 flex items-center gap-1.5">
            <ShieldCheck className="h-4.5 w-4.5 text-emerald-400" />
            Formula Demonstration Example
          </h3>
          <div className="rounded-2xl bg-darkbg-950/60 p-4 border border-darkbg-800 text-xs md:text-sm text-slate-300 leading-relaxed">
            <p className="mb-2">
              Suppose you buy <strong className="text-white">0.5 BTC</strong> at <strong className="text-white">$60,000</strong> per coin, and sell it later at <strong className="text-white">$70,000</strong> per coin, with <strong className="text-white">0.1%</strong> buy/sell transaction fees:
            </p>
            <ul className="list-disc pl-5 space-y-2 mt-2 font-mono text-xs text-slate-400">
              <li>
                <span className="text-slate-300">Initial Asset Cost:</span> 0.5 BTC × $60,000 = $30,000.00
              </li>
              <li>
                <span className="text-slate-300">Buy Fee:</span> $30,000.00 × 0.1% = $30.00 | <span className="text-slate-300">Total Investment:</span> $30,000.00 + $30.00 = <strong className="text-white">$30,030.00</strong>
              </li>
              <li>
                <span className="text-slate-300">Initial Asset Sale Value:</span> 0.5 BTC × $70,000 = $35,000.00
              </li>
              <li>
                <span className="text-slate-300">Sell Fee:</span> $35,000.00 × 0.1% = $35.00 | <span className="text-slate-300">Total Return:</span> $35,000.00 - $35.00 = <strong className="text-white">$34,965.00</strong>
              </li>
              <li>
                <span className="text-slate-300">Net Profit Amount:</span> $34,965.00 - $30,030.00 = <strong className="text-emerald-400 font-bold">+$4,935.00</strong>
              </li>
              <li>
                <span className="text-slate-300">ROI %:</span> ($4,935.00 / $30,030.00) × 100 = <strong className="text-emerald-400 font-bold">16.43%</strong>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
