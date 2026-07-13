import { useState } from 'react';
import {
  TrendingDown,
  TrendingUp,
  Users,
  DollarSign,
  Target,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  BarChart3,
  Lightbulb,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from 'recharts';
import { funnelSteps as defaultFunnelSteps, funnelSummary as defaultSummary, weeklyTrends, recommendations, FunnelStep } from '../data/funnelData';
import { loadFunnelData, clearFunnelData } from '../utils/csvParser';

const uploadedData = loadFunnelData();
const funnelSteps = uploadedData || defaultFunnelSteps;

const funnelSummary = uploadedData ? {
  ...defaultSummary,
  overallConversionRate: ((funnelSteps[funnelSteps.length - 1].usersCompleted / funnelSteps[0].usersEntered) * 100).toFixed(1),
  totalUsersStarted: funnelSteps[0].usersEntered.toLocaleString(),
  completedUsers: funnelSteps[funnelSteps.length - 1].usersCompleted.toLocaleString(),
} : defaultSummary;

import FunnelDropoffChart from '../components/charts/FunnelDropoffChart';
import OnboardingInsights from '../components/dashboard/OnboardingInsights';

// ─── Stat Card ────────────────────────────────────────────────

interface StatCardProps {
  title: string;
  value: string;
  sub?: string;
  icon: React.ReactNode;
  color: string;
  trend?: 'up' | 'down' | 'neutral';
  trendLabel?: string;
}

const StatCard = ({ title, value, sub, icon, color, trend, trendLabel }: StatCardProps) => (
  <div className={`relative overflow-hidden rounded-2xl p-6 shadow-lg border border-white/20 bg-gradient-to-br ${color}`}>
    <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-white/10" />
    <div className="relative">
      <div className="flex items-start justify-between mb-3">
        <div className="p-2 bg-white/20 rounded-xl">{icon}</div>
        {trend && (
          <div
            className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full bg-white/20 ${
              trend === 'up' ? 'text-green-100' : trend === 'down' ? 'text-red-100' : 'text-white/70'
            }`}
          >
            {trend === 'up' ? <TrendingUp className="w-3 h-3" /> : trend === 'down' ? <TrendingDown className="w-3 h-3" /> : null}
            {trendLabel}
          </div>
        )}
      </div>
      <div className="text-3xl font-black text-white">{value}</div>
      <div className="text-sm font-medium text-white/80 mt-1">{title}</div>
      {sub && <div className="text-xs text-white/60 mt-0.5">{sub}</div>}
    </div>
  </div>
);

// ─── All Recommendations Summary ──────────────────────────────

interface AllRecsProps {
  onStepSelect: (stepId: string) => void;
}

const AllRecommendations = ({ onStepSelect }: AllRecsProps) => {
  const [implemented, setImplemented] = useState<Record<string, boolean>>({});
  const totalImpact = recommendations.reduce((s, r) => s + r.impactValue, 0);
  const implementedImpact = recommendations
    .filter((r) => implemented[r.id])
    .reduce((s, r) => s + r.impactValue, 0);

  const priorityOrder = { Critical: 0, High: 1, Medium: 2 };
  const sorted = [...recommendations].sort(
    (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
  );

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h2 className="text-xl font-black flex items-center gap-2">
              <Target className="w-6 h-6" /> Action Plan
            </h2>
            <p className="text-indigo-200 text-sm mt-1">
              All recommendations prioritised by impact
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-black">
              +{implementedImpact}<span className="text-lg font-bold">%</span>
            </div>
            <div className="text-indigo-200 text-xs">of +{totalImpact}% total possible lift implemented</div>
            <div className="mt-2 bg-white/20 rounded-full h-2 w-48">
              <div
                className="bg-white rounded-full h-2 transition-all duration-500"
                style={{ width: `${(implementedImpact / totalImpact) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="divide-y divide-gray-50">
        {sorted.map((rec) => {
          const done = implemented[rec.id];
          const step = funnelSteps.find((s) => s.id === rec.targetStep);
          return (
            <div
              key={rec.id}
              className={`flex items-start gap-4 p-5 transition-colors hover:bg-gray-50/70 ${done ? 'opacity-60' : ''}`}
            >
              <button
                onClick={() => setImplemented((prev) => ({ ...prev, [rec.id]: !prev[rec.id] }))}
                className={`mt-0.5 shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  done ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-indigo-400'
                }`}
              >
                {done && <CheckCircle2 className="w-4 h-4 text-white" />}
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      rec.priority === 'Critical'
                        ? 'bg-red-100 text-red-700'
                        : rec.priority === 'High'
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {rec.priority}
                  </span>
                  {step && (
                    <button
                      onClick={() => onStepSelect(rec.targetStep)}
                      className="text-xs text-indigo-600 hover:underline flex items-center gap-0.5"
                    >
                      {step.icon} {step.name}
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
                <p className={`text-sm font-semibold text-gray-800 ${done ? 'line-through' : ''}`}>
                  {rec.title}
                </p>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{rec.description}</p>
              </div>
              <div className="shrink-0 text-right">
                <div className="text-lg font-black text-indigo-600">+{rec.impactValue}%</div>
                <div className="text-[10px] text-gray-400">conv. lift</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── Radar Chart for Step Health ────────────────────────────

const StepHealthRadar = () => {
  const radarData = funnelSteps
    .filter((s) => s.dropOffRate > 0)
    .map((s) => ({
      step: s.name.split(' ')[0], // short name
      dropOff: s.dropOffRate,
      timeSpent: Math.min((s.avgTimeSpent / 420) * 100, 100),
      errors: Math.min(s.avgErrorsEncountered * 50, 100),
    }));

  return (
    <ResponsiveContainer width="100%" height={260}>
      <RadarChart data={radarData}>
        <PolarGrid stroke="#e5e7eb" />
        <PolarAngleAxis dataKey="step" tick={{ fontSize: 11, fill: '#6b7280', fontWeight: 600 }} />
        <Radar name="Drop-off %" dataKey="dropOff" stroke="#ef4444" fill="#ef4444" fillOpacity={0.2} strokeWidth={2} />
        <Radar name="Time Spent" dataKey="timeSpent" stroke="#6366f1" fill="#6366f1" fillOpacity={0.15} strokeWidth={2} />
        <Radar name="Error Rate" dataKey="errors" stroke="#f97316" fill="#f97316" fillOpacity={0.1} strokeWidth={2} />
        <Legend iconSize={10} wrapperStyle={{ fontSize: 11 }} />
        <Tooltip formatter={(val: number, name: string) => [`${val.toFixed(1)}${name === 'Drop-off %' ? '%' : ''}`, name]} />
      </RadarChart>
    </ResponsiveContainer>
  );
};

// ─── Main Page ────────────────────────────────────────────────

const OnboardingFunnel = () => {
  const [selectedStep, setSelectedStep] = useState<FunnelStep>(funnelSteps[1]); // default: Email Verification (critical)
  const [activeTab, setActiveTab] = useState<'funnel' | 'trends' | 'action'>('funnel');

  const handleStepClick = (step: FunnelStep) => {
    setSelectedStep(step);
    setActiveTab('funnel');
    const el = document.getElementById('insights-panel');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleStepSelectById = (id: string) => {
    const step = funnelSteps.find((s) => s.id === id);
    if (step) {
      setSelectedStep(step);
      setActiveTab('funnel');
      setTimeout(() => {
        const el = document.getElementById('insights-panel');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50">
      {/* ── Hero Banner ── */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-800 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-start justify-between flex-wrap gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
                <AlertTriangle className="w-4 h-4 text-yellow-400" />
                Problem 5: Customers Are Leaving Midway
              </div>
              <h1 className="text-4xl lg:text-5xl font-black leading-tight flex items-center gap-4">
                Onboarding Funnel{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-pink-300">
                  Drop-off Analyzer
                </span>
                {uploadedData && (
                  <span className="text-xs font-bold bg-green-500 text-white px-3 py-1 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-1 mt-2">
                    <CheckCircle2 className="w-4 h-4" /> Custom Data Loaded
                  </span>
                )}
              </h1>
              <p className="mt-3 text-indigo-200 text-lg max-w-xl">
                Identify exactly where customers abandon the journey and get AI-powered, actionable
                recommendations — not just dashboards.
              </p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <div className="text-right">
                <div className="text-6xl font-black text-white">
                  {funnelSummary.overallConversionRate}
                  <span className="text-3xl text-indigo-300">%</span>
                </div>
                <div className="text-indigo-300 text-sm">Current Completion Rate</div>
                <div className="text-indigo-400 text-xs mt-1">
                  Industry benchmark:{' '}
                  <span className="text-white font-semibold">{funnelSummary.industryBenchmark}%</span>
                </div>
              </div>
              <div className="bg-red-500/20 border border-red-400/30 rounded-xl px-4 py-2 text-sm">
                <span className="text-red-300 font-semibold">
                  −{funnelSummary.gapFromBenchmark}% below industry avg
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* ── Summary Stats ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Users Started"
            value={`${(funnelSummary.totalUsersStarted / 1000).toFixed(0)}K`}
            sub="This month"
            icon={<Users className="w-5 h-5 text-white" />}
            color="from-indigo-500 to-indigo-600"
          />
          <StatCard
            title="Completed Onboarding"
            value={`${(funnelSummary.totalUsersCompleted / 1000).toFixed(0)}K`}
            sub={`${funnelSummary.overallConversionRate}% conversion`}
            icon={<CheckCircle2 className="w-5 h-5 text-white" />}
            color="from-emerald-500 to-emerald-600"
            trend="up"
            trendLabel="+1.1% MoM"
          />
          <StatCard
            title="Biggest Drop-off"
            value={`${funnelSummary.biggestDropOffPercent}%`}
            sub={funnelSummary.biggestDropOffStep}
            icon={<TrendingDown className="w-5 h-5 text-white" />}
            color="from-red-500 to-rose-600"
            trend="down"
            trendLabel="Critical"
          />
          <StatCard
            title="Revenue at Risk"
            value={`$${(funnelSummary.estimatedMonthlyRevenueAtRisk / 1000).toFixed(0)}K`}
            sub="Monthly from drop-offs"
            icon={<DollarSign className="w-5 h-5 text-white" />}
            color="from-amber-500 to-orange-600"
          />
        </div>

        {/* ── Tabs & Controls ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white px-8 py-4 border-b border-gray-100 shadow-sm sticky top-0 z-30">
          <div className="flex gap-6 overflow-x-auto">
          {(
            [
              { id: 'funnel', label: '📊 Funnel Analysis', desc: 'Visualize & drill-down' },
              { id: 'trends', label: '📈 Trends & Health', desc: 'Weekly patterns' },
              { id: 'action', label: '🎯 Action Plan', desc: 'All recommendations' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 text-left ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <div>{tab.label}</div>
              <div className={`text-[11px] font-normal ${activeTab === tab.id ? 'text-indigo-200' : 'text-gray-400'}`}>
                {tab.desc}
              </div>
            </button>
          ))}
          </div>
          {uploadedData && (
            <button
              onClick={() => {
                clearFunnelData();
                window.location.reload();
              }}
              className="text-xs font-bold text-red-600 hover:text-red-800 bg-red-50 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors border border-red-200"
            >
              Clear Uploaded Data & Reset to Demo
            </button>
          )}
        </div>

        {/* ── Funnel Analysis Tab ── */}
        {activeTab === 'funnel' && (
          <div className="space-y-6">
            {/* Main funnel chart */}
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 lg:p-8">
              <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                <div>
                  <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                    <BarChart3 className="w-7 h-7 text-indigo-600" />
                    Conversion Funnel
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">
                    Click any step to drill into root causes &amp; recommendations
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm bg-indigo-50 text-indigo-700 font-semibold px-4 py-2 rounded-xl">
                  <Lightbulb className="w-4 h-4" />
                  Potential lift with all fixes: +{funnelSummary.projectedLiftWithAllRecs}%
                </div>
              </div>
              <FunnelDropoffChart
                steps={funnelSteps}
                onStepClick={handleStepClick}
                selectedStepId={selectedStep.id}
              />
            </div>

            {/* Selected step insights */}
            <div id="insights-panel" className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 lg:p-8">
              <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">
                <Lightbulb className="w-7 h-7 text-purple-600" />
                Deep-Dive Insights
                <span className="text-base font-medium text-gray-400 ml-2">
                  — {selectedStep.icon} {selectedStep.name}
                </span>
              </h2>
              <OnboardingInsights step={selectedStep} />
            </div>

            {/* Quick step selector */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <p className="text-sm font-semibold text-gray-500 mb-3">Jump to another step:</p>
              <div className="flex flex-wrap gap-2">
                {funnelSteps.map((step) => (
                  <button
                    key={step.id}
                    onClick={() => handleStepClick(step)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all border ${
                      selectedStep.id === step.id
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-indigo-300 hover:bg-indigo-50'
                    }`}
                  >
                    <span>{step.icon}</span>
                    <span>{step.name}</span>
                    {step.dropOffRate > 0 && (
                      <span
                        className={`text-xs font-bold ml-1 ${
                          selectedStep.id === step.id ? 'text-indigo-200' : 'text-red-500'
                        }`}
                      >
                        ↓{step.dropOffRate}%
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Trends Tab ── */}
        {activeTab === 'trends' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Weekly conversion trend */}
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 lg:col-span-2">
              <h2 className="text-xl font-black text-gray-900 mb-2">Weekly Conversion Trend</h2>
              <p className="text-gray-500 text-sm mb-6">Step-level completion rates over the last 5 weeks</p>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weeklyTrends} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#6b7280' }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 11, fill: '#9ca3af' }} tickFormatter={(v) => `${v}%`} />
                  <Tooltip formatter={(v: number) => `${v.toFixed(1)}%`} />
                  <Legend iconSize={10} wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="registration" name="Registration" stroke="#6366f1" strokeWidth={2} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="emailVerification" name="Email Verification" stroke="#ef4444" strokeWidth={2.5} dot={{ r: 3 }} strokeDasharray="4 2" />
                  <Line type="monotone" dataKey="profileSetup" name="Profile Setup" stroke="#f97316" strokeWidth={2} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="planSelection" name="Plan Selection" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="payment" name="Payment" stroke="#06b6d4" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Overall trend */}
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6">
              <h2 className="text-xl font-black text-gray-900 mb-2">Overall Completion Rate</h2>
              <p className="text-gray-500 text-sm mb-6">vs industry benchmark (62%)</p>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={weeklyTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#6b7280' }} />
                  <YAxis domain={[40, 70]} tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11, fill: '#9ca3af' }} />
                  <Tooltip formatter={(v: number) => `${v.toFixed(1)}%`} />
                  <Line
                    type="monotone"
                    dataKey="overallConversion"
                    name="Completion Rate"
                    stroke="#6366f1"
                    strokeWidth={3}
                    dot={{ r: 5, fill: '#6366f1' }}
                  />
                  {/* Benchmark reference as a flat line via constant data */}
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-3 flex items-center gap-3 text-xs text-gray-500">
                <div className="flex items-center gap-1.5">
                  <div className="w-8 h-0.5 bg-red-400 border-dashed border-t-2 border-red-400" />
                  Industry Benchmark: 62%
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-8 h-0.5 bg-indigo-600" />
                  Your Conversion
                </div>
              </div>
            </div>

            {/* Radar chart */}
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6">
              <h2 className="text-xl font-black text-gray-900 mb-2">Step Health Radar</h2>
              <p className="text-gray-500 text-sm mb-4">Drop-off, time spent &amp; errors per step</p>
              <StepHealthRadar />
            </div>
          </div>
        )}

        {/* ── Action Plan Tab ── */}
        {activeTab === 'action' && (
          <AllRecommendations onStepSelect={handleStepSelectById} />
        )}

        {/* ── Bottom CTA ── */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-3xl p-8 text-white text-center shadow-2xl">
          <h2 className="text-2xl font-black mb-2">Ready to Fix the Funnel?</h2>
          <p className="text-indigo-200 text-base mb-6 max-w-xl mx-auto">
            Implementing all recommended fixes projects a{' '}
            <strong className="text-white">+{funnelSummary.projectedLiftWithAllRecs}%</strong> improvement in onboarding
            completion — taking you from <strong className="text-white">48%</strong> to above industry benchmark.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setActiveTab('action')}
              className="px-8 py-3 bg-white text-indigo-700 font-bold rounded-xl hover:bg-indigo-50 transition-colors shadow-lg"
            >
              View Full Action Plan →
            </button>
            <button
              onClick={() => setActiveTab('funnel')}
              className="px-8 py-3 bg-white/20 text-white font-bold rounded-xl hover:bg-white/30 transition-colors border border-white/30"
            >
              Explore Funnel Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingFunnel;
