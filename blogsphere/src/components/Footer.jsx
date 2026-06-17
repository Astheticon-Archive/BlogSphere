import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-slate-400 text-sm">
          &copy; {new Date().getFullYear()} <span className="font-bold text-white">Blog<span className="text-amber-500">Sphere</span></span>. All rights reserved.
        </p>
        <p className="text-slate-500 text-xs mt-2">
          Empowering writers to share their voice.
        </p>
      </div>
    </footer>
  );
}
