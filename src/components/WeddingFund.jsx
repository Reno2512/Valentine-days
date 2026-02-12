import React from 'react';

const WeddingFund = () => {
  return (
    <div className="glass-card rounded-xl p-6 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white">Wedding Fund</h3>
          <p className="text-xs text-slate-500">Savings & Tontine Progress</p>
        </div>
        <div className="text-right">
          <span className="text-lg font-bold text-primary">$18,450</span>
          <p className="text-[10px] text-slate-400">of $25,000</p>
        </div>
      </div>
      <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
        <div className="bg-primary h-full rounded-full" style={{ width: '73.8%' }}></div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary"></div>
          <span className="text-slate-600 dark:text-slate-400">Confirmed: 73.8%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary/30"></div>
          <span className="text-slate-600 dark:text-slate-400">Pledged: 26.2%</span>
        </div>
      </div>
    </div>
  );
};

export default WeddingFund;
