import React, { useState, useEffect } from 'react';

const Hero = () => {
  // Set a target date 124 days from now for demonstration
  const [daysToGo, setDaysToGo] = useState(124);

  useEffect(() => {
    const calculateDays = () => {
        // You can set a specific wedding date here
        const weddingDate = new Date();
        weddingDate.setDate(weddingDate.getDate() + 124);

        const today = new Date();
        const diffTime = Math.abs(weddingDate - today);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        setDaysToGo(diffDays);
    };

    // calculateDays(); // Uncomment to use real date logic
  }, []);

  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Happiness Readiness Index */}
      <div className="glass-card rounded-xl p-5 flex flex-col items-center justify-center text-center shadow-sm">
        <div className="relative w-24 h-24 mb-3">
          <svg className="w-full h-full">
            <circle className="text-primary/10" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
            <circle
              className="text-primary progress-ring-circle"
              cx="48" cy="48"
              fill="transparent"
              r="40"
              stroke="currentColor"
              strokeDasharray="251.32"
              strokeDashoffset="62.83"
              strokeLinecap="round"
              strokeWidth="8"
            ></circle>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-bold">75%</span>
          </div>
        </div>
        <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Happiness Readiness</h3>
      </div>

      {/* Countdown Timer */}
      <div className="bg-primary/5 dark:bg-primary/20 border border-primary/10 rounded-xl p-5 flex flex-col items-center justify-center text-center">
        <span className="material-icons-round text-primary mb-2">favorite</span>
        <div className="text-3xl font-serif text-slate-900 dark:text-white">{daysToGo}</div>
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Days to Go</p>
        <div className="mt-2 h-1 w-8 bg-primary rounded-full"></div>
      </div>
    </div>
  );
};

export default Hero;
