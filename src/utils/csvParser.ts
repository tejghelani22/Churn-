// ─────────────────────────────────────────────────────────────
// CSV Parser & Funnel Data Computer
// Expected CSV format (each row = one user):
//
// user_id,device,registration,email_verification,profile_setup,plan_selection,payment
// u001,mobile,1,0,0,0,0
// u002,desktop,1,1,1,0,0
// u003,mobile,1,1,1,1,1
//
// Columns registration→payment are 1 = completed that step, 0 = did not
// ─────────────────────────────────────────────────────────────

import { FunnelStep, Recommendation, funnelSteps as defaultSteps } from '../data/funnelData';

export interface ParsedRow {
  user_id: string;
  device: string;
  registration: number;
  email_verification: number;
  profile_setup: number;
  plan_selection: number;
  payment: number;
}

export interface ComputedFunnelData {
  steps: FunnelStep[];
  totalUsers: number;
  completedUsers: number;
  overallConversionRate: number;
  recommendations: Recommendation[];
}

const STEP_KEYS: (keyof ParsedRow)[] = [
  'registration',
  'email_verification',
  'profile_setup',
  'plan_selection',
  'payment',
];

const STEP_META = [
  { id: 'registration',       name: 'Registration',       icon: '👤' },
  { id: 'email-verification', name: 'Email Verification', icon: '📧' },
  { id: 'profile-setup',      name: 'Profile Setup',      icon: '🎬' },
  { id: 'plan-selection',     name: 'Plan Selection',     icon: '📋' },
  { id: 'payment',            name: 'Payment',            icon: '💳' },
  { id: 'completion',         name: 'Completion',         icon: '🎉' },
];

// ── Parse CSV text into rows ──────────────────────────────────

export function parseCSV(csvText: string): ParsedRow[] {
  const lines = csvText.trim().split('\n').map(l => l.trim()).filter(Boolean);
  if (lines.length < 2) throw new Error('CSV must have a header row and at least one data row.');

  const headers = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/\s+/g, '_'));

  const required = ['user_id', 'device', 'registration', 'email_verification', 'profile_setup', 'plan_selection', 'payment'];
  for (const req of required) {
    if (!headers.includes(req)) {
      throw new Error(`Missing required column: "${req}". Expected columns: ${required.join(', ')}`);
    }
  }

  const rows: ParsedRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim());
    const row: Record<string, string | number> = {};
    headers.forEach((h, idx) => {
      row[h] = values[idx] ?? '';
    });

    rows.push({
      user_id:            String(row['user_id'] || `u${i}`),
      device:             String(row['device'] || 'unknown').toLowerCase(),
      registration:       Number(row['registration']) || 0,
      email_verification: Number(row['email_verification']) || 0,
      profile_setup:      Number(row['profile_setup']) || 0,
      plan_selection:     Number(row['plan_selection']) || 0,
      payment:            Number(row['payment']) || 0,
    });
  }

  return rows;
}

// ── Compute funnel metrics from parsed rows ───────────────────

function getSeverity(dropOffRate: number): FunnelStep['severity'] {
  if (dropOffRate >= 20) return 'critical';
  if (dropOffRate >= 12) return 'high';
  if (dropOffRate >= 6)  return 'medium';
  return 'low';
}

export function computeFunnelSteps(rows: ParsedRow[]): FunnelStep[] {
  const total = rows.length;
  if (total === 0) return defaultSteps;

  const devices = ['mobile', 'desktop', 'tablet'];
  const deviceColors: Record<string, string> = {
    mobile: '#f97316', desktop: '#6366f1', tablet: '#8b5cf6'
  };

  // Users who entered each step = those who completed the PREVIOUS step
  // Step 0 (registration): all users entered
  // Step 1 (email_verification): users who completed registration
  // etc.

  const results: FunnelStep[] = [];

  for (let si = 0; si < STEP_KEYS.length; si++) {
    const key = STEP_KEYS[si];
    const meta = STEP_META[si];

    // Users who entered this step
    const usersEntered = si === 0
      ? total
      : rows.filter(r => r[STEP_KEYS[si - 1]] === 1).length;

    // Users who completed this step
    const usersCompleted = rows.filter(r => r[key] === 1).length;

    const dropped = usersEntered - usersCompleted;
    const dropOffRate = usersEntered > 0
      ? parseFloat(((dropped / usersEntered) * 100).toFixed(1))
      : 0;

    // Device breakdown
    const deviceBreakdown = devices.map(dev => {
      const devUsers = rows.filter(r => r.device === dev);
      const devEntered = si === 0
        ? devUsers.length
        : devUsers.filter(r => r[STEP_KEYS[si - 1]] === 1).length;
      const devCompleted = devUsers.filter(r => r[key] === 1).length;
      const devDropRate = devEntered > 0
        ? parseFloat((((devEntered - devCompleted) / devEntered) * 100).toFixed(1))
        : 0;
      return {
        device: dev.charAt(0).toUpperCase() + dev.slice(1),
        dropOffRate: devDropRate,
        color: deviceColors[dev] ?? '#888',
      };
    }).filter(d => {
      // only show devices that appear in data
      const count = rows.filter(r => r.device === d.device.toLowerCase()).length;
      return count > 0;
    });

    // Use default drop-off reasons (we can't derive WHY from a simple 0/1 CSV)
    const defaultStep = defaultSteps.find(s => s.id === meta.id);

    results.push({
      id:                    meta.id,
      name:                  meta.name,
      icon:                  meta.icon,
      usersEntered,
      usersCompleted,
      dropOffRate,
      avgTimeSpent:          defaultStep?.avgTimeSpent ?? 120,
      avgErrorsEncountered:  defaultStep?.avgErrorsEncountered ?? 0.5,
      severity:              getSeverity(dropOffRate),
      dropOffReasons:        defaultStep?.dropOffReasons ?? [],
      deviceBreakdown:       deviceBreakdown.length > 0 ? deviceBreakdown : (defaultStep?.deviceBreakdown ?? []),
      insight:               generateInsight(meta.name, dropOffRate, deviceBreakdown),
    });
  }

  // Add completion step
  const lastKey = STEP_KEYS[STEP_KEYS.length - 1];
  const completedAll = rows.filter(r => r[lastKey] === 1).length;
  results.push({
    id: 'completion', name: 'Completion', icon: '🎉',
    usersEntered: completedAll, usersCompleted: completedAll,
    dropOffRate: 0, avgTimeSpent: 30, avgErrorsEncountered: 0,
    severity: 'low', dropOffReasons: [], deviceBreakdown: [],
    insight: `${((completedAll / total) * 100).toFixed(1)}% overall completion rate from your uploaded data.`,
  });

  return results;
}

function generateInsight(stepName: string, dropRate: number, deviceBreakdown: { device: string; dropOffRate: number }[]): string {
  const worstDevice = [...deviceBreakdown].sort((a, b) => b.dropOffRate - a.dropOffRate)[0];
  const bestDevice  = [...deviceBreakdown].sort((a, b) => a.dropOffRate - b.dropOffRate)[0];

  if (dropRate === 0) return `No users dropped off at this step.`;

  let base = `${dropRate}% of users dropped off at the ${stepName} step.`;

  if (worstDevice && bestDevice && worstDevice.device !== bestDevice.device) {
    const ratio = bestDevice.dropOffRate > 0
      ? (worstDevice.dropOffRate / bestDevice.dropOffRate).toFixed(1)
      : worstDevice.dropOffRate.toFixed(1);
    base += ` ${worstDevice.device} users drop off at ${ratio}× the rate of ${bestDevice.device} users (${worstDevice.dropOffRate}% vs ${bestDevice.dropOffRate}%).`;
  }

  if (dropRate >= 20) base += ' This is a critical bottleneck that should be addressed immediately.';
  else if (dropRate >= 12) base += ' This step has high friction and should be simplified.';

  return base;
}

// ── Generate sample CSV content ───────────────────────────────

export function generateSampleCSV(): string {
  const header = 'user_id,device,registration,email_verification,profile_setup,plan_selection,payment';
  const rows = [
    'u001,mobile,1,0,0,0,0',
    'u002,desktop,1,1,1,0,0',
    'u003,mobile,1,1,0,0,0',
    'u004,tablet,1,1,1,1,0',
    'u005,desktop,1,1,1,1,1',
    'u006,mobile,1,0,0,0,0',
    'u007,mobile,1,1,0,0,0',
    'u008,desktop,1,1,1,1,1',
    'u009,mobile,1,1,1,0,0',
    'u010,desktop,1,1,1,1,0',
    'u011,tablet,1,0,0,0,0',
    'u012,mobile,1,1,1,1,1',
    'u013,mobile,1,0,0,0,0',
    'u014,desktop,1,1,1,1,1',
    'u015,mobile,1,1,0,0,0',
  ];
  return [header, ...rows].join('\n');
}

// ── LocalStorage helpers ──────────────────────────────────────

const STORAGE_KEY = 'funnel_uploaded_data';

export function saveFunnelData(steps: FunnelStep[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(steps));
}

export function loadFunnelData(): FunnelStep[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearFunnelData(): void {
  localStorage.removeItem(STORAGE_KEY);
}
