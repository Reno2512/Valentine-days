import React from 'react';

const LoveNote = () => {
  return (
    <div className="relative overflow-hidden rounded-xl bg-dusty-rose/20 dark:bg-dusty-rose/10 p-6 border border-dusty-rose/30">
      <div className="absolute -right-4 -top-4 opacity-10">
        <span className="material-icons-round text-8xl text-primary">format_quote</span>
      </div>
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60 mb-2">Note of the day</p>
      <p className="font-handwritten text-2xl text-slate-800 dark:text-slate-200 leading-relaxed">
        "Noella, every moment with you is a beautiful adventure I never want to end."
      </p>
      <div className="mt-4 flex items-center gap-2">
        <div className="h-[1px] w-8 bg-primary/30"></div>
        <span className="text-xs italic font-serif text-primary">Forever yours, R.</span>
      </div>
    </div>
  );
};

export default LoveNote;
