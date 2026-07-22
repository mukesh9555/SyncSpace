import React from 'react';
import {
  Activity,
  Database,
  Cpu,
  Clock,
  Server,
  RefreshCw,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Code2,
  Box,
} from 'lucide-react';
import { useHealthStatus } from '../hooks/useHealthStatus';
import { useUIStore } from '../../../store/useUIStore';
import { HealthMetricCard } from '../components/HealthMetricCard';
import { HealthStatusBadge } from '../components/HealthStatusBadge';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Spinner } from '../../../components/ui/Spinner';
import { env } from '../../../core/config/env';

export const HealthDashboardPage: React.FC = () => {
  const { data: health, isLoading, isError, refetch, isFetching, dataUpdatedAt } = useHealthStatus();
  const { autoRefreshInterval, setAutoRefreshInterval, activeTab, setActiveTab } = useUIStore();

  const formatUptime = (seconds?: number): string => {
    if (!seconds) return '0s';
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) return `${hrs}h ${mins}m ${secs}s`;
    if (mins > 0) return `${mins}m ${secs}s`;
    return `${secs}s`;
  };

  return (
    <div className="space-y-8">
      {/* Top Banner & Control Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6 rounded-2xl">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-white tracking-tight">SyncSpace Architecture Monitor</h1>
            <HealthStatusBadge status={health?.status} isError={isError} />
          </div>
          <p className="text-xs text-slate-400">
            Phase 1 Infrastructure Telemetry & Full-Stack System Health Diagnostics
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Polling Selector */}
          <div className="flex items-center gap-2 bg-surface-100 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-300">
            <Clock size={14} className="text-slate-400" />
            <span>Poll:</span>
            <select
              value={autoRefreshInterval}
              onChange={(e) => setAutoRefreshInterval(Number(e.target.value))}
              className="bg-transparent text-primary-400 font-semibold focus:outline-none cursor-pointer"
            >
              <option value={2000} className="bg-surface-100 text-slate-200">2s</option>
              <option value={5000} className="bg-surface-100 text-slate-200">5s</option>
              <option value={10000} className="bg-surface-100 text-slate-200">10s</option>
              <option value={0} className="bg-surface-100 text-slate-200">Manual</option>
            </select>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={() => refetch()}
            isLoading={isFetching}
          >
            <RefreshCw size={14} className={isFetching ? 'animate-spin' : ''} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-2">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl transition-all ${
            activeTab === 'overview'
              ? 'bg-primary-600/20 text-primary-400 border border-primary-500/30'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Activity size={16} /> Overview
        </button>
        <button
          onClick={() => setActiveTab('telemetry')}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl transition-all ${
            activeTab === 'telemetry'
              ? 'bg-primary-600/20 text-primary-400 border border-primary-500/30'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Cpu size={16} /> Telemetry
        </button>
        <button
          onClick={() => setActiveTab('database')}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl transition-all ${
            activeTab === 'database'
              ? 'bg-primary-600/20 text-primary-400 border border-primary-500/30'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Database size={16} /> Database
        </button>
        <button
          onClick={() => setActiveTab('architecture')}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl transition-all ${
            activeTab === 'architecture'
              ? 'bg-primary-600/20 text-primary-400 border border-primary-500/30'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Layers size={16} /> Architecture
        </button>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Spinner size="lg" className="mb-4" />
          <p className="text-sm text-slate-400">Connecting to SyncSpace Express Backend...</p>
        </div>
      ) : isError ? (
        <Card variant="glass" className="border-rose-500/30 bg-rose-500/5 p-8 text-center">
          <AlertTriangle size={40} className="text-rose-400 mx-auto mb-4 animate-bounce" />
          <h3 className="text-xl font-bold text-slate-100 mb-2">Backend Connection Failed</h3>
          <p className="text-sm text-slate-400 max-w-lg mx-auto mb-6">
            Unable to reach the backend health service at <code className="text-rose-300 bg-black/40 px-2 py-0.5 rounded">{env.VITE_API_BASE_URL}/health</code>. Ensure the server is running and the API URL is configured correctly.
          </p>
          <Button variant="danger" onClick={() => refetch()}>
            Retry Connection
          </Button>
        </Card>
      ) : (
        <>
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <HealthMetricCard
                  title="System Status"
                  value={health?.status || 'UNKNOWN'}
                  subtitle={`Environment: ${health?.environment}`}
                  icon={<Activity size={22} />}
                  trend={health?.status === 'HEALTHY' ? 'Optimal' : 'Degraded'}
                  trendType={health?.status === 'HEALTHY' ? 'positive' : 'negative'}
                />
                <HealthMetricCard
                  title="Server Uptime"
                  value={formatUptime(health?.telemetry.uptimeSeconds)}
                  subtitle={`Node ${health?.telemetry.nodeVersion}`}
                  icon={<Clock size={22} />}
                  trend="Active Process"
                  trendType="positive"
                />
                <HealthMetricCard
                  title="Memory (Heap Used)"
                  value={health?.telemetry.memoryUsage.heapUsed || '0 MB'}
                  subtitle={`Total RSS: ${health?.telemetry.memoryUsage.rss}`}
                  icon={<Cpu size={22} />}
                  trend="Stable"
                  trendType="neutral"
                />
                <HealthMetricCard
                  title="MongoDB Cluster"
                  value={health?.database.isConnected ? 'Connected' : 'Disconnected'}
                  subtitle={`State: ${health?.database.readyState}`}
                  icon={<Database size={22} />}
                  trend={health?.database.isConnected ? 'Connected' : 'No DB Connection'}
                  trendType={health?.database.isConnected ? 'positive' : 'negative'}
                />
              </div>

              {/* Service Matrix */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card variant="glass">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Server size={18} className="text-primary-400" /> Express Pipeline Diagnostics
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-surface-50 border border-white/5">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 size={18} className="text-emerald-400" />
                        <div>
                          <p className="text-sm font-medium text-slate-200">HTTP REST Router</p>
                          <p className="text-xs text-slate-400">Express 4.x Engine with Helmet & CORS</p>
                        </div>
                      </div>
                      <Badge variant="success">ACTIVE</Badge>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-xl bg-surface-50 border border-white/5">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 size={18} className="text-emerald-400" />
                        <div>
                          <p className="text-sm font-medium text-slate-200">Structured Winston Logger</p>
                          <p className="text-xs text-slate-400">Piped Morgan HTTP request stream</p>
                        </div>
                      </div>
                      <Badge variant="success">LOGGING</Badge>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-xl bg-surface-50 border border-white/5">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 size={18} className="text-emerald-400" />
                        <div>
                          <p className="text-sm font-medium text-slate-200">Global Error Middleware</p>
                          <p className="text-xs text-slate-400">ApiError taxonomy & unhandled rejection safety</p>
                        </div>
                      </div>
                      <Badge variant="success">READY</Badge>
                    </div>
                  </div>
                </Card>

                <Card variant="glass">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Zap size={18} className="text-emerald-400" /> Frontend Client Stack
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-surface-50 border border-white/5">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 size={18} className="text-emerald-400" />
                        <div>
                          <p className="text-sm font-medium text-slate-200">@tanstack/react-query</p>
                          <p className="text-xs text-slate-400">Automated polling & cache revalidation</p>
                        </div>
                      </div>
                      <Badge variant="success">POLLING</Badge>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-xl bg-surface-50 border border-white/5">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 size={18} className="text-emerald-400" />
                        <div>
                          <p className="text-sm font-medium text-slate-200">Zustand State Engine</p>
                          <p className="text-xs text-slate-400">Decoupled UI state management</p>
                        </div>
                      </div>
                      <Badge variant="success">ACTIVE</Badge>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-xl bg-surface-50 border border-white/5">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 size={18} className="text-emerald-400" />
                        <div>
                          <p className="text-sm font-medium text-slate-200">Axios Interceptors</p>
                          <p className="text-xs text-slate-400">Type-safe envelope API client</p>
                        </div>
                      </div>
                      <Badge variant="success">CONNECTED</Badge>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* TELEMETRY TAB */}
          {activeTab === 'telemetry' && (
            <Card variant="glass">
              <h3 className="text-lg font-semibold text-white mb-4">Node.js Process Telemetry Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-mono">
                <div className="p-4 bg-black/40 rounded-xl border border-white/5 space-y-2">
                  <p><span className="text-slate-400">Heap Total:</span> <span className="text-emerald-400">{health?.telemetry.memoryUsage.heapTotal}</span></p>
                  <p><span className="text-slate-400">Heap Used:</span> <span className="text-emerald-400">{health?.telemetry.memoryUsage.heapUsed}</span></p>
                  <p><span className="text-slate-400">RSS Memory:</span> <span className="text-emerald-400">{health?.telemetry.memoryUsage.rss}</span></p>
                  <p><span className="text-slate-400">External:</span> <span className="text-emerald-400">{health?.telemetry.memoryUsage.external}</span></p>
                </div>
                <div className="p-4 bg-black/40 rounded-xl border border-white/5 space-y-2">
                  <p><span className="text-slate-400">Node Version:</span> <span className="text-primary-400">{health?.telemetry.nodeVersion}</span></p>
                  <p><span className="text-slate-400">Platform:</span> <span className="text-primary-400">{health?.telemetry.platform}</span></p>
                  <p><span className="text-slate-400">Architecture:</span> <span className="text-primary-400">{health?.telemetry.cpuArchitecture}</span></p>
                  <p><span className="text-slate-400">Last Telemetry Ping:</span> <span className="text-slate-300">{new Date(dataUpdatedAt).toLocaleTimeString()}</span></p>
                </div>
              </div>
            </Card>
          )}

          {/* DATABASE TAB */}
          {activeTab === 'database' && (
            <Card variant="glass">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Database size={20} className="text-emerald-400" /> Mongoose MongoDB Cluster Health
              </h3>
              <div className="p-4 bg-black/40 rounded-xl border border-white/5 space-y-3 font-mono text-sm">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-slate-400">Connection State:</span>
                  <Badge variant={health?.database.isConnected ? 'success' : 'danger'}>
                    {health?.database.readyState.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-slate-400">MongoDB Host:</span>
                  <span className="text-slate-200">{health?.database.host || 'localhost'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Database Name:</span>
                  <span className="text-slate-200">{health?.database.name || 'syncspace_db'}</span>
                </div>
              </div>
            </Card>
          )}

          {/* ARCHITECTURE TAB */}
          {activeTab === 'architecture' && (
            <Card variant="glass" className="space-y-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <Layers size={20} className="text-primary-400" /> Enterprise Phase 1 Architecture
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-surface-100 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-primary-400 font-bold">
                    <Code2 size={18} /> Frontend Core
                  </div>
                  <p className="text-xs text-slate-400">
                    React 18 + Vite + TypeScript. Uses React Query for server data synchronization and Zustand for UI state. Styled with Tailwind CSS.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-surface-100 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <Server size={18} /> Backend Module
                  </div>
                  <p className="text-xs text-slate-400">
                    Express + TypeScript. Features Zod env validation, Winston structured JSON logger, correlation headers (`x-request-id`), and ApiError hierarchy.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-surface-100 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-sky-400 font-bold">
                    <Box size={18} /> Persistence Layer
                  </div>
                  <p className="text-xs text-slate-400">
                    MongoDB with Mongoose ORM. Implements connection pooling, state listeners, and graceful shutdown handlers (`SIGINT`/`SIGTERM`).
                  </p>
                </div>
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
};
