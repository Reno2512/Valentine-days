import React from 'react';

const Header = () => {
  return (
    <header className="px-6 pt-12 pb-6 flex justify-between items-center">
      <div>
        <h1 className="text-xs uppercase tracking-[0.2em] font-bold text-primary/60 dark:text-primary/80">Wedding Journey</h1>
        <p className="text-2xl font-serif italic text-slate-900 dark:text-white">Robert & Noella</p>
      </div>
      <div className="w-12 h-12 rounded-full border-2 border-primary/20 p-1">
        <img
          alt="Profile"
          className="w-full h-full object-cover rounded-full"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJo-iK-t3VZt0VAAxmlCGFB-8H_KUzU0odBs91fSJ-E7znxbFB9suuJsqYwr0HiNkl4-eEPzq7moLYWYpJjlorV-NZRPQzG6EZzinscQtdEbFznR-2_HdsehrUARcn5iR14zWAbIKaSLtzO-h_qtnB9wOruVmainfXZbP6paCE7F7kDkyEt6AMX9nO0bsGlruo8yJ6jk7H5NJ558lwDbDzigzv7l0jeQjCqSDRBeWm2n8AXquGjF5ydFTkLpe9UEQCGy6jROJERlYc"
        />
      </div>
    </header>
  );
};

export default Header;
