import React from 'react';
import { Activity, ShieldCheck, Github } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="border-b border-white/10 glass-panel sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-600 to-indigo-400 flex items-center justify-center text-white shadow-lg shadow-primary-600/30">
            <Activity size={22} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-white tracking-tight text-lg">SyncSpace</span>
              <span className="text-xs px-2 py-0.5 rounded-md bg-primary-500/10 text-primary-400 font-semibold border border-primary-500/20">
                Phase 1
              </span>
            </div>
            <p className="text-[10px] text-slate-400">Enterprise React + Express + TypeScript Stack</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <ShieldCheck size={14} />
            <span>Architecture Verified</span>
          </div>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all"
            title="View Codebase"
          >
            <Github size={18} />
          </a>
        </div>
      </div>
    </header>
  );
};
