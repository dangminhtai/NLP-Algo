import React from 'react';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div 
      className="flex flex-col h-screen w-screen overflow-hidden p-4 md:p-8 bg-emerald-50 text-slate-800" 
    >
      <header className="shrink-0 flex flex-col md:flex-row md:justify-between md:items-baseline border-b border-black/10 pb-4 mb-4 md:mb-6 gap-4">
        <div className="flex flex-col">
          <h1 className="text-4xl font-black italic tracking-tighter text-emerald-600">AlgoNLP.</h1>
          <p className="text-xs uppercase tracking-widest font-sans font-bold opacity-60">The Edit Distance Laboratory</p>
        </div>
        <div className="flex gap-4 md:gap-6 text-xs md:text-sm font-sans font-semibold overflow-x-auto whitespace-nowrap pb-2 md:pb-0 custom-scrollbar">
          <span className="border-b-2 border-black pb-1">01. Levenshtein</span>
          <span className="opacity-40 hover:opacity-100 cursor-pointer pb-1 transition-opacity">02. Hamming</span>
          <span className="opacity-40 hover:opacity-100 cursor-pointer pb-1 transition-opacity">03. Jaro-Winkler</span>
        </div>
      </header>
      
      <main className="flex flex-1 gap-6 md:gap-8 overflow-hidden flex-col md:flex-row min-h-0">
        {children}
      </main>
    </div>
  );
};
