import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';

export const AppShell: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#090D16]">
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-white/5 py-6 text-center text-xs text-slate-500">
        SyncSpace Phase 1 — React + Vite + Express + TypeScript + MongoDB
      </footer>
    </div>
  );
};
