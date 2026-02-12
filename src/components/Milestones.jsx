import React from 'react';

const Milestones = () => {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center px-1">
        <h3 className="font-bold text-lg">Next Steps</h3>
        <button className="text-primary text-xs font-bold uppercase tracking-wide">View All</button>
      </div>
      <div className="space-y-3">
        {/* Task 1 */}
        <div className="flex items-center gap-4 bg-white dark:bg-white/5 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-transparent">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-icons-round text-xl">restaurant</span>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-sm">Catering Tasting</p>
            <p className="text-xs text-slate-500">In 3 days • Blue Bayou</p>
          </div>
          <span className="material-icons-round text-slate-300">chevron_right</span>
        </div>
        {/* Task 2 */}
        <div className="flex items-center gap-4 bg-white dark:bg-white/5 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-transparent">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-icons-round text-xl">auto_fix_high</span>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-sm">Florist Deposit</p>
            <p className="text-xs text-slate-500">Pending payment</p>
          </div>
          <span className="material-icons-round text-slate-300">chevron_right</span>
        </div>
      </div>
    </div>
  );
};

export default Milestones;
