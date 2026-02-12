import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import LoveNote from './components/LoveNote';
import WeddingFund from './components/WeddingFund';
import Milestones from './components/Milestones';
import FAB from './components/FAB';
import BottomNav from './components/BottomNav';

function App() {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 min-h-screen pb-24">
      {/* Top Header */}
      <Header />

      <main className="px-6 space-y-6">
        {/* Hero Section: Progress & Countdown */}
        <Hero />

        {/* Love Notes Widget */}
        <LoveNote />

        {/* Financial Snapshot / Tontine */}
        <WeddingFund />

        {/* Upcoming Milestones */}
        <Milestones />
      </main>

      {/* Floating Action Button */}
      <FAB />

      {/* Bottom Navigation Bar */}
      <BottomNav />
    </div>
  );
}

export default App;
