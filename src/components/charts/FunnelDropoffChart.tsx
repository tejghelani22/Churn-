import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ResponsiveContainer,
  ReferenceLine,
  LabelList,
} from 'recharts';
import { FunnelStep } from '../../data/funnelData';

interface Props {
  steps: FunnelStep[];
  onStepClick?: (step: FunnelStep) => void;
  selectedStepId?: string | null;
}

const severityColors: Record<string, string> = {
  critical: '#ef4444',
  high:     '#f97316',
  medium:   '#eab308',
  low:      '#22c55e',
};

const severityGradients: Record<string, [string, string]> = {
  critical: ['#fca5a5', '#ef4444'],
  high:     ['#fed7aa', '#f97316'],
  medium:   ['#fef08a', '#ca8a04'],
  low:      ['#bbf7d0', '#16a34a'],
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: { payload: FunnelStep }[];
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const step = payload[0].payload;
  return (
    <div className="bg-gray-900 text-white rounded-xl p-4 shadow-2xl border border-white/10 max-w-xs">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-2xl">{step.icon}</span>
        <span className="font-bold text-lg">{step.name}</span>
      </div>
      <div className="space-y-1 text-sm">
        <div className="flex justify-between gap-4">
          <span className="text-gray-400">Users Entered</span>
          <span className="font-semibold">{step.usersEntered.toLocaleString()}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-gray-400">Users Completed</span>
          <span className="font-semibold text-green-400">{step.usersCompleted.toLocaleString()}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-gray-400">Drop-off</span>
          <span
            className="font-bold"
            style={{ color: severityColors[step.severity] }}
          >
            {step.dropOffRate}%
          </span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-gray-400">Avg Time Spent</span>
          <span className="font-semibold">
            {step.avgTimeSpent >= 60
              ? `${Math.floor(step.avgTimeSpent / 60)}m ${step.avgTimeSpent % 60}s`
              : `${step.avgTimeSpent}s`}
          </span>
        </div>
      </div>
    </div>
  );
};

// Custom bar shape that renders as a trapezoid / funnel slice
const TrapezoidBar = (props: {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  fill?: string;
  index?: number;
  opacity?: number;
}) => {
  const { x = 0, y = 0, width = 0, height = 0, fill = '#6366f1', opacity = 1 } = props;
  const taper = width * 0.07;
  const d = `M ${x + taper},${y} L ${x + width - taper},${y} L ${x + width},${y + height} L ${x},${y + height} Z`;
  return <path d={d} fill={fill} opacity={opacity} rx={4} />;
};

const FunnelDropoffChart: React.FC<Props> = ({ steps, onStepClick, selectedStepId }) => {
  // Build chart data — show usersCompleted as bar height
  const data = steps.map((step) => ({
    ...step,
    completionRate: parseFloat(((step.usersCompleted / step.usersEntered) * 100).toFixed(1)),
  }));

  return (
    <div className="w-full">
      {/* Gradient defs */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          {steps.map((step) => {
            const [from, to] = severityGradients[step.severity];
            return (
              <linearGradient
                key={`grad-${step.id}`}
                id={`grad-${step.id}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={from} />
                <stop offset="100%" stopColor={to} />
              </linearGradient>
            );
          })}
        </defs>
      </svg>

      {/* Top-level funnel metric strip */}
      <div className="flex items-stretch gap-1 mb-6 overflow-x-auto pb-2">
        {steps.map((step, idx) => {
          const pct = ((step.usersCompleted / steps[0].usersEntered) * 100).toFixed(1);
          const isSelected = selectedStepId === step.id;
          return (
            <React.Fragment key={step.id}>
              <div
                className={`flex-1 min-w-[110px] cursor-pointer rounded-xl p-3 transition-all duration-200 border-2 ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-50 shadow-lg scale-105'
                    : 'border-transparent bg-white/60 hover:bg-white hover:border-gray-200 hover:shadow-md'
                }`}
                onClick={() => onStepClick?.(step)}
              >
                <div className="text-2xl mb-1">{step.icon}</div>
                <div className="text-xs font-medium text-gray-500 leading-tight">{step.name}</div>
                <div className="text-xl font-black text-gray-900 mt-1">{pct}%</div>
                {idx > 0 && step.dropOffRate > 0 && (
                  <div
                    className="text-xs font-bold mt-1 px-1.5 py-0.5 rounded-full inline-block"
                    style={{
                      backgroundColor: severityColors[step.severity] + '22',
                      color: severityColors[step.severity],
                    }}
                  >
                    ↓ {step.dropOffRate}% lost
                  </div>
                )}
              </div>
              {idx < steps.length - 1 && (
                <div className="flex items-center text-gray-300 text-xl font-light select-none">›</div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Main bar chart */}
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 20, right: 20, left: 10, bottom: 5 }} barCategoryGap="20%">
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: '#6b7280', fontWeight: 600 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => `${v.toLocaleString()}`}
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
            width={70}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(99,102,241,0.05)' }} />
          <ReferenceLine
            y={steps[0].usersEntered}
            stroke="#6366f1"
            strokeDasharray="4 4"
            label={{ value: 'Started', fill: '#6366f1', fontSize: 11, position: 'right' }}
          />
          <Bar
            dataKey="usersCompleted"
            name="Users Completed"
            shape={<TrapezoidBar />}
            radius={[6, 6, 0, 0]}
            isAnimationActive
            animationDuration={800}
          >
            {data.map((entry) => (
              <Cell
                key={entry.id}
                fill={`url(#grad-${entry.id})`}
                stroke={selectedStepId === entry.id ? '#6366f1' : 'transparent'}
                strokeWidth={2}
                style={{ cursor: 'pointer' }}
                onClick={() => onStepClick?.(entry as FunnelStep)}
              />
            ))}
            <LabelList
              dataKey="usersCompleted"
              position="top"
              formatter={(v: number) => v.toLocaleString()}
              style={{ fontSize: 11, fontWeight: 700, fill: '#374151' }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-4 justify-center">
        {Object.entries(severityColors).map(([sev, color]) => (
          <div key={sev} className="flex items-center gap-1.5 text-xs text-gray-500">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
            <span className="capitalize">{sev} drop-off</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FunnelDropoffChart;
