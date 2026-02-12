import React from 'react';

const BottomNav = () => {
  return (
    <nav className="fixed bottom-6 left-6 right-6 h-20 glass-card rounded-full shadow-2xl flex items-center justify-around px-4 z-50">
      <a className="flex flex-col items-center gap-1 text-primary" href="#">
        <span className="material-icons-round">dashboard</span>
        <span className="text-[10px] font-bold uppercase tracking-tighter">Dashboard</span>
      </a>
      <a className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500" href="#">
        <span className="material-icons-round">payments</span>
        <span className="text-[10px] font-bold uppercase tracking-tighter">Finances</span>
      </a>
      <a className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500" href="#">
        <span className="material-icons-round">temple_hindu</span>
        <span className="text-[10px] font-bold uppercase tracking-tighter">Tradition</span>
      </a>
      <a className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500" href="#">
        <span className="material-icons-round">auto_awesome</span>
        <span className="text-[10px] font-bold uppercase tracking-tighter">Memories</span>
      </a>
    </nav>
  );
};

export default BottomNav;
