import React, { useState } from 'react';
import {
  Lightbulb,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Smartphone,
  ShieldCheck,
  Zap,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { FunnelStep, Recommendation, recommendations as allRecs } from '../../data/funnelData';

interface Props {
  step: FunnelStep;
}

const categoryIcon: Record<string, React.ReactNode> = {
  UX:        <Zap className="w-4 h-4" />,
  Technical: <AlertTriangle className="w-4 h-4" />,
  Trust:     <ShieldCheck className="w-4 h-4" />,
  Time:      <Clock className="w-4 h-4" />,
  Content:   <Lightbulb className="w-4 h-4" />,
};

const categoryColors: Record<string, string> = {
  UX:        'bg-indigo-100 text-indigo-700',
  Technical: 'bg-red-100 text-red-700',
  Trust:     'bg-emerald-100 text-emerald-700',
  Time:      'bg-amber-100 text-amber-700',
  Content:   'bg-purple-100 text-purple-700',
};

const priorityColors: Record<string, string> = {
  Critical: 'bg-red-100 text-red-700 border-red-200',
  High:     'bg-orange-100 text-orange-700 border-orange-200',
  Medium:   'bg-yellow-100 text-yellow-700 border-yellow-200',
};

const effortColors: Record<string, string> = {
  Low:    'text-green-600',
  Medium: 'text-amber-600',
  High:   'text-red-600',
};

interface RecommendationCardProps {
  rec: Recommendation;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ rec }) => {
  const [implemented, setImplemented] = useState(rec.implemented);
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`rounded-2xl border-2 p-5 transition-all duration-300 ${
        implemented
          ? 'border-green-300 bg-green-50/60'
          : 'border-gray-200 bg-white hover:border-indigo-200 hover:shadow-md'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${priorityColors[rec.priority]}`}
            >
              {rec.priority === 'Critical' && '🔴'}
              {rec.priority === 'High' && '🟠'}
              {rec.priority === 'Medium' && '🟡'}
              &nbsp;{rec.priority}
            </span>
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${categoryColors[rec.category]}`}>
              {categoryIcon[rec.category]}
              {rec.category}
            </span>
            <span className={`text-xs font-medium ${effortColors[rec.effort]}`}>
              Effort: {rec.effort}
            </span>
          </div>
          <h4 className="font-bold text-gray-900 text-sm leading-tight">{rec.title}</h4>
        </div>
        <div className="text-right shrink-0">
          <div className="text-lg font-black text-indigo-600">+{rec.impactValue}%</div>
          <div className="text-[10px] text-gray-400 leading-tight">proj. lift</div>
        </div>
      </div>

      {expanded && (
        <p className="mt-3 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
          {rec.description}
        </p>
      )}

      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1 transition-colors"
        >
          {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          {expanded ? 'Show less' : 'View details'}
        </button>
        <button
          onClick={() => setImplemented(!implemented)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
            implemented
              ? 'bg-green-500 text-white shadow-sm'
              : 'bg-gray-100 text-gray-600 hover:bg-indigo-600 hover:text-white'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          {implemented ? 'Implemented ✓' : 'Mark Implemented'}
        </button>
      </div>
    </div>
  );
};

// ─── Device Breakdown Mini Chart ─────────────────────────────

const DeviceBreakdown: React.FC<{ step: FunnelStep }> = ({ step }) => (
  <div className="space-y-3">
    {step.deviceBreakdown.map((d) => (
      <div key={d.device} className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 w-20 shrink-0">
          <Smartphone className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-xs text-gray-600 font-medium">{d.device}</span>
        </div>
        <div className="flex-1 bg-gray-100 rounded-full h-2.5">
          <div
            className="h-2.5 rounded-full transition-all duration-700"
            style={{ width: `${Math.min(d.dropOffRate * 3.5, 100)}%`, backgroundColor: d.color }}
          />
        </div>
        <span className="text-xs font-bold w-12 text-right" style={{ color: d.color }}>
          {d.dropOffRate}%
        </span>
      </div>
    ))}
  </div>
);

// ─── Drop-off Reasons ─────────────────────────────────────────

const DropOffReasons: React.FC<{ step: FunnelStep }> = ({ step }) => (
  <div className="space-y-3">
    {step.dropOffReasons.map((reason) => (
      <div key={reason.label}>
        <div className="flex items-start justify-between gap-2 mb-1">
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${categoryColors[reason.category]}`}>
              {categoryIcon[reason.category]}
              {reason.category}
            </span>
            <span className="text-xs text-gray-700 leading-tight">{reason.label}</span>
          </div>
          <span className="text-xs font-black text-gray-800 shrink-0">{reason.percentage}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-1.5">
          <div
            className="h-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-purple-500 transition-all duration-700"
            style={{ width: `${reason.percentage}%` }}
          />
        </div>
      </div>
    ))}
  </div>
);

// ─── Main Component ───────────────────────────────────────────

const OnboardingInsights: React.FC<Props> = ({ step }) => {
  const stepRecs = allRecs.filter((r) => r.targetStep === step.id);
  const hasRecs = stepRecs.length > 0;

  const severityConfig: Record<string, { bg: string; border: string; badge: string; icon: React.ReactNode }> = {
    critical: {
      bg: 'from-red-50 to-orange-50',
      border: 'border-red-200',
      badge: 'bg-red-100 text-red-700',
      icon: <AlertTriangle className="w-5 h-5 text-red-500" />,
    },
    high: {
      bg: 'from-orange-50 to-amber-50',
      border: 'border-orange-200',
      badge: 'bg-orange-100 text-orange-700',
      icon: <AlertTriangle className="w-5 h-5 text-orange-500" />,
    },
    medium: {
      bg: 'from-yellow-50 to-amber-50',
      border: 'border-yellow-200',
      badge: 'bg-yellow-100 text-yellow-700',
      icon: <Lightbulb className="w-5 h-5 text-yellow-500" />,
    },
    low: {
      bg: 'from-green-50 to-emerald-50',
      border: 'border-green-200',
      badge: 'bg-green-100 text-green-700',
      icon: <CheckCircle2 className="w-5 h-5 text-green-500" />,
    },
  };

  const cfg = severityConfig[step.severity];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Insight Header */}
      <div className={`rounded-2xl border-2 ${cfg.border} bg-gradient-to-br ${cfg.bg} p-6`}>
        <div className="flex items-start gap-3 mb-4">
          {cfg.icon}
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg font-bold text-gray-900">{step.icon} {step.name}</h3>
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase ${cfg.badge}`}>
                {step.severity} priority
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-600">
              <span>
                <strong className="text-gray-900">{step.usersEntered.toLocaleString()}</strong> entered
              </span>
              <span>
                <strong className="text-red-600">{(step.usersEntered - step.usersCompleted).toLocaleString()}</strong> dropped off
              </span>
              <span>
                <strong className="text-gray-900">
                  {step.avgTimeSpent >= 60
                    ? `${Math.floor(step.avgTimeSpent / 60)}m ${step.avgTimeSpent % 60}s`
                    : `${step.avgTimeSpent}s`}
                </strong> avg time
              </span>
              <span>
                <strong className="text-gray-900">{step.avgErrorsEncountered}</strong> avg errors
              </span>
            </div>
          </div>
        </div>
        <div className="bg-white/70 rounded-xl p-4 border border-white">
          <div className="flex gap-2">
            <Lightbulb className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700 leading-relaxed">{step.insight}</p>
          </div>
        </div>
      </div>

      {/* Two-col: Drop-off Reasons + Device Breakdown */}
      {step.dropOffReasons.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-base">🔍</span> Why Users Leave Here
            </h4>
            <DropOffReasons step={step} />
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-base">📱</span> Drop-off by Device
            </h4>
            <DeviceBreakdown step={step} />
            <p className="mt-4 text-xs text-gray-400">
              % of users who abandoned at this specific step per device type
            </p>
          </div>
        </div>
      )}

      {/* Recommendations */}
      {hasRecs && (
        <div>
          <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-base">🎯</span> Actionable Recommendations
            <span className="ml-auto text-xs text-gray-400 font-normal">
              Click to mark as implemented
            </span>
          </h4>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {stepRecs.map((rec) => (
              <RecommendationCard key={rec.id} rec={rec} />
            ))}
          </div>
        </div>
      )}

      {!hasRecs && step.dropOffRate === 0 && (
        <div className="text-center py-8 text-gray-400">
          <CheckCircle2 className="w-10 h-10 mx-auto mb-2 text-green-400" />
          <p className="text-sm font-medium">No drop-offs at this step. Keep it up!</p>
        </div>
      )}
    </div>
  );
};

export default OnboardingInsights;
