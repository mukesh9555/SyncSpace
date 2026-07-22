import { create } from 'zustand';

interface UIState {
  theme: 'dark' | 'light';
  autoRefreshInterval: number; // in milliseconds (0 = disabled)
  isSidebarOpen: boolean;
  activeTab: 'overview' | 'telemetry' | 'database' | 'architecture';
  setTheme: (theme: 'dark' | 'light') => void;
  setAutoRefreshInterval: (interval: number) => void;
  toggleSidebar: () => void;
  setActiveTab: (tab: 'overview' | 'telemetry' | 'database' | 'architecture') => void;
}

export const useUIStore = create<UIState>((set) => ({
  theme: 'dark',
  autoRefreshInterval: 5000, // 5 seconds default auto polling
  isSidebarOpen: false,
  activeTab: 'overview',

  setTheme: (theme) => set({ theme }),
  setAutoRefreshInterval: (autoRefreshInterval) => set({ autoRefreshInterval }),
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  setActiveTab: (activeTab) => set({ activeTab }),
}));
