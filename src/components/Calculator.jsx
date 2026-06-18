import React, { useState, useEffect } from 'react';
import { 
  DollarSign, 
  Coins, 
  TrendingUp, 
  TrendingDown, 
  RefreshCw, 
  Copy, 
  Check, 
  AlertCircle, 
  Settings2, 
  ArrowRightLeft,
  Percent,
  Wallet
} from 'lucide-react';

const COIN_PRESETS = [
  { name: 'Bitcoin', symbol: 'BTC', buyPrice: 95000, sellPrice: 102500, defaultQty: 0.1 },
  { name: 'Ethereum', symbol: 'ETH', buyPrice: 2750, sellPrice: 3100, defaultQty: 1.0 },
  { name: 'Solana', symbol: 'SOL', buyPrice: 165, sellPrice: 195, defaultQty: 10 },
  { name: 'Dogecoin', symbol: 'DOGE', buyPrice: 0.24, sellPrice: 0.29, defaultQty: 2500 },
];

export default function Calculator() {
  // Inputs
  const [buyPrice, setBuyPrice] = useState('95000');
  const [sellPrice, setSellPrice] = useState('102500');
  const [quantity, setQuantity] = useState('0.1');
  
  // Advanced options (Fees)
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [buyFeePercent, setBuyFeePercent] = useState('0.1'); // Default 0.1% fee
  const [sellFeePercent, setSellFeePercent] = useState('0.1');

  // Input mode: direct quantity vs investment amount
  const [inputMode, setInputMode] = useState('quantity'); // 'quantity' | 'investment'
  const [investmentAmt, setInvestmentAmt] = useState('9500');

  // UI state
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState({});
  const [selectedCoin, setSelectedCoin] = useState('BTC');

  // Calculation Results
  const [results, setResults] = useState({
    totalInvestment: 0,
    totalReturn: 0,
    netProfit: 0,
    roi: 0,
    buyFeeAmt: 0,
    sellFeeAmt: 0,
    isProfit: true
  });

  // Handle Input mode conversion
  useEffect(() => {
    if (inputMode === 'investment') {
      const bPrice = parseFloat(buyPrice);
      const invest = parseFloat(investmentAmt);
      if (bPrice > 0 && invest > 0) {
        const qty = invest / bPrice;
        setQuantity(qty.toFixed(6));
      } else {
        setQuantity('');
      }
    }
  }, [investmentAmt, buyPrice, inputMode]);

  useEffect(() => {
    if (inputMode === 'quantity') {
      const bPrice = parseFloat(buyPrice);
      const qty = parseFloat(quantity);
      if (bPrice > 0 && qty > 0) {
        setInvestmentAmt((bPrice * qty).toFixed(2));
      } else {
        setInvestmentAmt('');
      }
    }
  }, [quantity, buyPrice, inputMode]);

  // Main Calculations (Real-time)
  useEffect(() => {
    const bPrice = parseFloat(buyPrice) || 0;
    const sPrice = parseFloat(sellPrice) || 0;
    const qty = parseFloat(quantity) || 0;
    const bFeePct = parseFloat(buyFeePercent) || 0;
    const sFeePct = parseFloat(sellFeePercent) || 0;

    // Validate inputs
    const newErrors = {};
    if (buyPrice !== '' && bPrice <= 0) newErrors.buyPrice = 'Buy price must be greater than 0';
    if (sellPrice !== '' && sPrice < 0) newErrors.sellPrice = 'Sell price cannot be negative';
    if (quantity !== '' && qty <= 0) newErrors.quantity = 'Quantity must be greater than 0';
    if (investmentAmt !== '' && parseFloat(investmentAmt) <= 0) newErrors.investmentAmt = 'Investment must be greater than 0';
    if (bFeePct < 0 || bFeePct > 100) newErrors.buyFee = 'Fee must be between 0% and 100%';
    if (sFeePct < 0 || sFeePct > 100) newErrors.sellFee = 'Fee must be between 0% and 100%';
    setErrors(newErrors);

    // If critical inputs are blank or invalid, reset results
    if (bPrice <= 0 || sPrice < 0 || qty <= 0 || Object.keys(newErrors).length > 0) {
      setResults({
        totalInvestment: 0,
        totalReturn: 0,
        netProfit: 0,
        roi: 0,
        buyFeeAmt: 0,
        sellFeeAmt: 0,
        isProfit: true
      });
      return;
    }

    // Calculations
    const initialCost = bPrice * qty;
    const buyFeeAmt = initialCost * (bFeePct / 100);
    const totalInvestment = initialCost + buyFeeAmt;

    const initialRevenue = sPrice * qty;
    const sellFeeAmt = initialRevenue * (sFeePct / 100);
    const totalReturn = initialRevenue - sellFeeAmt;

    const netProfit = totalReturn - totalInvestment;
    const roi = totalInvestment > 0 ? (netProfit / totalInvestment) * 100 : 0;
    const isProfit = netProfit >= 0;

    setResults({
      totalInvestment,
      totalReturn,
      netProfit,
      roi,
      buyFeeAmt,
      sellFeeAmt,
      isProfit
    });
  }, [buyPrice, sellPrice, quantity, buyFeePercent, sellFeePercent]);

  // Apply Coin Presets
  const applyPreset = (preset) => {
    setSelectedCoin(preset.symbol);
    setBuyPrice(preset.buyPrice.toString());
    setSellPrice(preset.sellPrice.toString());
    
    if (inputMode === 'quantity') {
      setQuantity(preset.defaultQty.toString());
    } else {
      setInvestmentAmt((preset.buyPrice * preset.defaultQty).toString());
    }
  };

  // Reset Calculator
  const handleReset = () => {
    setBuyPrice('95000');
    setSellPrice('102500');
    setQuantity('0.1');
    setInvestmentAmt('9500');
    setBuyFeePercent('0.1');
    setSellFeePercent('0.1');
    setInputMode('quantity');
    setErrors({});
    setSelectedCoin('BTC');
  };

  // Copy Results to Clipboard
  const handleCopy = () => {
    const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
    const profitSign = results.netProfit >= 0 ? '+' : '';
    
    const textToCopy = `--- Crypto Profit Calculator Results ---
Coin: ${selectedCoin}
Buy Price: ${formatter.format(parseFloat(buyPrice) || 0)}
Sell Price: ${formatter.format(parseFloat(sellPrice) || 0)}
Quantity: ${quantity} ${selectedCoin}

Total Investment: ${formatter.format(results.totalInvestment)}
Total Return: ${formatter.format(results.totalReturn)}
Profit/Loss: ${profitSign}${formatter.format(results.netProfit)}
ROI: ${results.roi.toFixed(2)}%
Fees Paid: ${formatter.format(results.buyFeeAmt + results.sellFeeAmt)}
----------------------------------------
Calculated via CryptoCalc (faizan244244@gmail.com)`;

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Helper for formatting Currency
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(val);
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 md:py-12">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        
        {/* Left Column: Input Form & Settings */}
        <div className="space-y-6 lg:col-span-7">
          <div className="glass-card rounded-3xl p-6 md:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">Calculator Inputs</h2>
                <p className="text-sm text-slate-400">Fill in prices or select a quick coin preset</p>
              </div>
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 rounded-xl border border-darkbg-700 bg-darkbg-800/50 px-3.5 py-2 text-xs font-semibold text-slate-300 transition-all hover:bg-darkbg-700 hover:text-white"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            {/* Presets Grid */}
            <div className="mb-6">
              <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Quick Preset Coins
              </label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {COIN_PRESETS.map((coin) => (
                  <button
                    key={coin.symbol}
                    onClick={() => applyPreset(coin)}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3 transition-all ${
                      selectedCoin === coin.symbol
                        ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.05)]'
                        : 'border-darkbg-700 bg-darkbg-800/30 text-slate-300 hover:border-darkbg-600 hover:bg-darkbg-800/70'
                    }`}
                  >
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-medium text-slate-400">{coin.name}</span>
                      <span className="font-bold text-sm tracking-tight">{coin.symbol}</span>
                    </div>
                    <span className="text-xs font-bold text-slate-500">${coin.buyPrice.toLocaleString()}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Input fields */}
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                {/* Buy Price */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-300">
                    Buy Price (USD)
                  </label>
                  <div className="relative rounded-2xl bg-darkbg-950 border border-darkbg-700 focus-within:border-emerald-500/60 transition-colors">
                    <span className="absolute inset-y-0 left-4 flex items-center text-slate-500">
                      <DollarSign className="h-4.5 w-4.5" />
                    </span>
                    <input
                      type="number"
                      value={buyPrice}
                      onChange={(e) => setBuyPrice(e.target.value)}
                      placeholder="0.00"
                      className="w-full bg-transparent py-3.5 pl-10 pr-4 text-white placeholder-slate-600 focus:outline-none font-semibold"
                    />
                  </div>
                  {errors.buyPrice && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.buyPrice}
                    </p>
                  )}
                </div>

                {/* Sell Price */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-300">
                    Sell Price (USD)
                  </label>
                  <div className="relative rounded-2xl bg-darkbg-950 border border-darkbg-700 focus-within:border-emerald-500/60 transition-colors">
                    <span className="absolute inset-y-0 left-4 flex items-center text-slate-500">
                      <DollarSign className="h-4.5 w-4.5" />
                    </span>
                    <input
                      type="number"
                      value={sellPrice}
                      onChange={(e) => setSellPrice(e.target.value)}
                      placeholder="0.00"
                      className="w-full bg-transparent py-3.5 pl-10 pr-4 text-white placeholder-slate-600 focus:outline-none font-semibold"
                    />
                  </div>
                  {errors.sellPrice && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.sellPrice}
                    </p>
                  )}
                </div>
              </div>

              {/* Quantity vs Investment toggle */}
              <div>
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-300">
                    {inputMode === 'quantity' ? 'Crypto Quantity' : 'Investment Amount (USD)'}
                  </span>
                  <button
                    onClick={() => setInputMode(inputMode === 'quantity' ? 'investment' : 'quantity')}
                    className="flex items-center gap-1 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <ArrowRightLeft className="h-3 w-3" />
                    Switch to {inputMode === 'quantity' ? 'Investment' : 'Quantity'}
                  </button>
                </div>

                {inputMode === 'quantity' ? (
                  <div>
                    <div className="relative rounded-2xl bg-darkbg-950 border border-darkbg-700 focus-within:border-emerald-500/60 transition-colors">
                      <span className="absolute inset-y-0 left-4 flex items-center text-slate-500">
                        <Coins className="h-4.5 w-4.5" />
                      </span>
                      <input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder="0.00"
                        className="w-full bg-transparent py-3.5 pl-10 pr-16 text-white placeholder-slate-600 focus:outline-none font-semibold"
                      />
                      <span className="absolute inset-y-0 right-4 flex items-center text-xs font-bold text-slate-500 uppercase">
                        {selectedCoin}
                      </span>
                    </div>
                    {errors.quantity && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.quantity}
                      </p>
                    )}
                  </div>
                ) : (
                  <div>
                    <div className="relative rounded-2xl bg-darkbg-950 border border-darkbg-700 focus-within:border-emerald-500/60 transition-colors">
                      <span className="absolute inset-y-0 left-4 flex items-center text-slate-500">
                        <Wallet className="h-4.5 w-4.5" />
                      </span>
                      <input
                        type="number"
                        value={investmentAmt}
                        onChange={(e) => setInvestmentAmt(e.target.value)}
                        placeholder="0.00"
                        className="w-full bg-transparent py-3.5 pl-10 pr-4 text-white placeholder-slate-600 focus:outline-none font-semibold"
                      />
                    </div>
                    {errors.investmentAmt && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.investmentAmt}
                      </p>
                    )}
                    {/* Helper text display for computed Quantity */}
                    {quantity && !errors.buyPrice && !errors.investmentAmt && (
                      <p className="mt-2 text-xs text-slate-400">
                        Computed Quantity: <span className="font-semibold text-white">{quantity} {selectedCoin}</span>
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Advanced Settings (Fees) */}
              <div className="border-t border-darkbg-800 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-slate-300 transition-colors"
                >
                  <Settings2 className={`h-4 w-4 transition-transform duration-300 ${showAdvanced ? 'rotate-90 text-emerald-400' : ''}`} />
                  Fee Options (Advanced)
                </button>

                {showAdvanced && (
                  <div className="mt-4 grid gap-4 sm:grid-cols-2 rounded-2xl bg-darkbg-950/50 p-4 border border-darkbg-800">
                    <div>
                      <label className="mb-2 block text-xs font-semibold text-slate-400">
                        Buy Fee (%)
                      </label>
                      <div className="relative rounded-xl bg-darkbg-950 border border-darkbg-700 focus-within:border-emerald-500/60 transition-colors">
                        <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-500">
                          <Percent className="h-3.5 w-3.5" />
                        </span>
                        <input
                          type="number"
                          step="0.01"
                          value={buyFeePercent}
                          onChange={(e) => setBuyFeePercent(e.target.value)}
                          placeholder="0.00"
                          className="w-full bg-transparent py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-600 focus:outline-none"
                        />
                      </div>
                      {errors.buyFee && (
                        <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-500">
                          <AlertCircle className="h-3 w-3" />
                          {errors.buyFee}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-semibold text-slate-400">
                        Sell Fee (%)
                      </label>
                      <div className="relative rounded-xl bg-darkbg-950 border border-darkbg-700 focus-within:border-emerald-500/60 transition-colors">
                        <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-500">
                          <Percent className="h-3.5 w-3.5" />
                        </span>
                        <input
                          type="number"
                          step="0.01"
                          value={sellFeePercent}
                          onChange={(e) => setSellFeePercent(e.target.value)}
                          placeholder="0.00"
                          className="w-full bg-transparent py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-600 focus:outline-none"
                        />
                      </div>
                      {errors.sellFee && (
                        <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-500">
                          <AlertCircle className="h-3 w-3" />
                          {errors.sellFee}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Output / Performance Stats */}
        <div className="space-y-6 lg:col-span-5">
          <div className={`glass-card rounded-3xl p-6 md:p-8 relative overflow-hidden transition-all duration-500 ${
            results.netProfit > 0 
              ? 'after:absolute after:inset-0 after:border-2 after:border-emerald-500/20 after:rounded-3xl after:pointer-events-none shadow-[0_0_40px_rgba(16,185,129,0.05)]' 
              : results.netProfit < 0
              ? 'after:absolute after:inset-0 after:border-2 after:border-rose-500/20 after:rounded-3xl after:pointer-events-none shadow-[0_0_40px_rgba(244,63,94,0.05)]'
              : ''
          }`}>
            
            {/* Header / Meta */}
            <div className="mb-6 flex items-center justify-between border-b border-darkbg-800 pb-4">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-white">Calculation Summary</h2>
                <div className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                  Real-time calculations active
                </div>
              </div>
              <button
                onClick={handleCopy}
                disabled={results.totalInvestment === 0}
                className="flex items-center gap-1.5 rounded-xl border border-darkbg-700 bg-darkbg-800/50 px-3.5 py-2.5 text-xs font-semibold text-slate-300 transition-all hover:bg-darkbg-700 hover:text-white disabled:opacity-30 disabled:hover:bg-darkbg-800/50"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Results
                  </>
                )}
              </button>
            </div>

            {/* Glowing Big Stat Card (Net Profit / Loss) */}
            <div className={`mb-6 rounded-2xl bg-darkbg-950/80 p-6 text-center border relative overflow-hidden ${
              results.netProfit >= 0 ? 'border-emerald-500/20' : 'border-rose-500/20'
            }`}>
              <div className="absolute top-0 right-0 w-24 h-24 translate-x-8 -translate-y-8 rounded-full blur-2xl opacity-10 bg-white" />
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-1">
                Net Profit / Loss
              </span>
              
              <div className={`text-3xl sm:text-4xl font-extrabold tracking-tight flex items-center justify-center gap-1.5 ${
                results.netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}>
                {results.netProfit >= 0 ? (
                  <TrendingUp className="h-7 w-7 text-emerald-400" />
                ) : (
                  <TrendingDown className="h-7 w-7 text-rose-400" />
                )}
                {results.netProfit >= 0 ? '+' : ''}
                {formatCurrency(results.netProfit)}
              </div>

              {/* ROI Badge */}
              <div className="mt-3.5 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold tracking-wide border uppercase bg-darkbg-900/60 ${
                results.netProfit >= 0 
                  ? 'border-emerald-500/30 text-emerald-400' 
                  : 'border-rose-500/30 text-rose-400'
              }">
                ROI: {results.roi.toFixed(2)}%
              </div>
            </div>

            {/* Details Grid */}
            <div className="space-y-4">
              <div className="flex justify-between items-center rounded-xl bg-darkbg-950/40 p-3.5 border border-darkbg-800/50">
                <span className="text-sm text-slate-400 font-medium">Total Investment</span>
                <span className="font-bold text-white tracking-tight">
                  {formatCurrency(results.totalInvestment)}
                </span>
              </div>

              <div className="flex justify-between items-center rounded-xl bg-darkbg-950/40 p-3.5 border border-darkbg-800/50">
                <span className="text-sm text-slate-400 font-medium">Total Return</span>
                <span className="font-bold text-white tracking-tight">
                  {formatCurrency(results.totalReturn)}
                </span>
              </div>

              {/* Collapsible details for Fees */}
              {(results.buyFeeAmt > 0 || results.sellFeeAmt > 0) && (
                <div className="rounded-xl border border-darkbg-800/65 bg-darkbg-950/20 p-3.5 text-xs space-y-1.5">
                  <div className="flex justify-between font-semibold text-slate-400">
                    <span>Transaction Fees Summary</span>
                    <span className="text-slate-300">
                      {formatCurrency(results.buyFeeAmt + results.sellFeeAmt)}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Buy Transaction Fee ({buyFeePercent}%)</span>
                    <span>{formatCurrency(results.buyFeeAmt)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Sell Transaction Fee ({sellFeePercent}%)</span>
                    <span>{formatCurrency(results.sellFeeAmt)}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Summary Badge for Accuracy Verification */}
            <div className="mt-6 text-center text-xs text-slate-500 border-t border-darkbg-800 pt-4 flex items-center justify-center gap-1">
              <span>Pricing Multiplier:</span>
              <span className="font-semibold text-slate-300">
                {(parseFloat(sellPrice) / (parseFloat(buyPrice) || 1)).toFixed(3)}x
              </span>
              <span className="mx-1.5">•</span>
              <span>Tokens:</span>
              <span className="font-semibold text-slate-300">
                {quantity || '0'} {selectedCoin}
              </span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
