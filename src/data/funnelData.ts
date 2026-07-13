// ─────────────────────────────────────────────────────────────
// Onboarding Funnel Data — Realistic industry-benchmark simulation
// OTT / Digital Onboarding Context
// ─────────────────────────────────────────────────────────────

export type DropOffReason = {
  label: string;
  percentage: number;
  category: 'UX' | 'Technical' | 'Trust' | 'Time' | 'Content';
};

export type DeviceBreakdown = {
  device: string;
  dropOffRate: number;
  color: string;
};

export type FunnelStep = {
  id: string;
  name: string;
  icon: string;
  usersEntered: number;
  usersCompleted: number;
  dropOffRate: number;        // percentage who left at THIS step
  avgTimeSpent: number;       // seconds
  avgErrorsEncountered: number;
  severity: 'critical' | 'high' | 'medium' | 'low';
  dropOffReasons: DropOffReason[];
  deviceBreakdown: DeviceBreakdown[];
  insight: string;
};

export type WeeklyTrend = {
  week: string;
  overallConversion: number;
  registration: number;
  emailVerification: number;
  profileSetup: number;
  planSelection: number;
  payment: number;
  completion: number;
};

export type Recommendation = {
  id: string;
  targetStep: string;
  title: string;
  description: string;
  impact: string;
  impactValue: number;   // projected % increase in conversion
  priority: 'Critical' | 'High' | 'Medium';
  effort: 'Low' | 'Medium' | 'High';
  category: 'UX' | 'Technical' | 'Trust' | 'Content' | 'Process';
  implemented: boolean;
};

// ─── Funnel Steps ────────────────────────────────────────────

export const funnelSteps: FunnelStep[] = [
  {
    id: 'registration',
    name: 'Registration',
    icon: '👤',
    usersEntered: 100000,
    usersCompleted: 87400,
    dropOffRate: 12.6,
    avgTimeSpent: 95,
    avgErrorsEncountered: 0.4,
    severity: 'medium',
    dropOffReasons: [
      { label: 'Form too long / complex', percentage: 38, category: 'UX' },
      { label: 'Required phone number upfront', percentage: 29, category: 'Trust' },
      { label: 'No social sign-in option', percentage: 21, category: 'UX' },
      { label: 'Page load errors', percentage: 12, category: 'Technical' },
    ],
    deviceBreakdown: [
      { device: 'Mobile', dropOffRate: 16.2, color: '#f97316' },
      { device: 'Desktop', dropOffRate: 8.1, color: '#6366f1' },
      { device: 'Tablet', dropOffRate: 11.4, color: '#8b5cf6' },
    ],
    insight:
      'Mobile users drop off at 2× the rate of desktop users. The registration form is a 7-field form — industry best practice is 3 fields max at this stage.',
  },
  {
    id: 'email-verification',
    name: 'Email Verification',
    icon: '📧',
    usersEntered: 87400,
    usersCompleted: 65100,
    dropOffRate: 25.5,
    avgTimeSpent: 420,
    avgErrorsEncountered: 1.2,
    severity: 'critical',
    dropOffReasons: [
      { label: 'Email went to spam / not received', percentage: 44, category: 'Technical' },
      { label: 'Link expired before user clicked', percentage: 28, category: 'UX' },
      { label: 'No "Resend email" option visible', percentage: 18, category: 'UX' },
      { label: 'Wrong email entered by mistake', percentage: 10, category: 'Content' },
    ],
    deviceBreakdown: [
      { device: 'Mobile', dropOffRate: 31.8, color: '#f97316' },
      { device: 'Desktop', dropOffRate: 18.9, color: '#6366f1' },
      { device: 'Tablet', dropOffRate: 24.1, color: '#8b5cf6' },
    ],
    insight:
      'This is the single biggest drop-off point at 25.5%. 44% of lost users never received the verification email — likely a deliverability issue. The 7-minute link expiry is too aggressive for users switching between apps.',
  },
  {
    id: 'profile-setup',
    name: 'Profile Setup',
    icon: '🎬',
    usersEntered: 65100,
    usersCompleted: 56800,
    dropOffRate: 12.7,
    avgTimeSpent: 180,
    avgErrorsEncountered: 0.6,
    severity: 'high',
    dropOffReasons: [
      { label: 'Mandatory genre / preference selection', percentage: 42, category: 'UX' },
      { label: 'Too many options — decision fatigue', percentage: 31, category: 'Content' },
      { label: 'Progress bar not visible', percentage: 17, category: 'UX' },
      { label: 'Cannot skip step', percentage: 10, category: 'UX' },
    ],
    deviceBreakdown: [
      { device: 'Mobile', dropOffRate: 15.3, color: '#f97316' },
      { device: 'Desktop', dropOffRate: 9.8, color: '#6366f1' },
      { device: 'Tablet', dropOffRate: 12.9, color: '#8b5cf6' },
    ],
    insight:
      'Users are forced to select 5+ preferences before proceeding. Netflix\'s "Skip for now" approach recovers ~8% of users who would otherwise leave. This step can be deferred to post-signup.',
  },
  {
    id: 'plan-selection',
    name: 'Plan Selection',
    icon: '📋',
    usersEntered: 56800,
    usersCompleted: 51400,
    dropOffRate: 9.5,
    avgTimeSpent: 210,
    avgErrorsEncountered: 0.2,
    severity: 'medium',
    dropOffReasons: [
      { label: 'Price anchor too high — no free tier', percentage: 39, category: 'Content' },
      { label: 'Feature comparison unclear', percentage: 33, category: 'UX' },
      { label: 'No free trial visible prominently', percentage: 20, category: 'Trust' },
      { label: 'Currency mismatch for international users', percentage: 8, category: 'Technical' },
    ],
    deviceBreakdown: [
      { device: 'Mobile', dropOffRate: 11.2, color: '#f97316' },
      { device: 'Desktop', dropOffRate: 7.4, color: '#6366f1' },
      { device: 'Tablet', dropOffRate: 9.8, color: '#8b5cf6' },
    ],
    insight:
      'Users spend 3.5 minutes on this page — they\'re engaged but uncertain. Prominently featuring a free trial reduces hesitation-driven drop-off by an estimated 12%.',
  },
  {
    id: 'payment',
    name: 'Payment',
    icon: '💳',
    usersEntered: 51400,
    usersCompleted: 48000,
    dropOffRate: 6.6,
    avgTimeSpent: 145,
    avgErrorsEncountered: 1.8,
    severity: 'high',
    dropOffReasons: [
      { label: 'No UPI / preferred payment method', percentage: 36, category: 'UX' },
      { label: 'Payment page looks untrustworthy', percentage: 28, category: 'Trust' },
      { label: 'OTP / 2FA friction on mobile', percentage: 22, category: 'Technical' },
      { label: 'Card declined / network error', percentage: 14, category: 'Technical' },
    ],
    deviceBreakdown: [
      { device: 'Mobile', dropOffRate: 9.4, color: '#f97316' },
      { device: 'Desktop', dropOffRate: 3.8, color: '#6366f1' },
      { device: 'Tablet', dropOffRate: 6.1, color: '#8b5cf6' },
    ],
    insight:
      'Mobile payment drop-off is 2.5× desktop. UPI is the #1 requested payment method in India — not supporting it costs an estimated 36% of abandoned payment sessions.',
  },
  {
    id: 'completion',
    name: 'Completion',
    icon: '🎉',
    usersEntered: 48000,
    usersCompleted: 48000,
    dropOffRate: 0,
    avgTimeSpent: 30,
    avgErrorsEncountered: 0,
    severity: 'low',
    dropOffReasons: [],
    deviceBreakdown: [
      { device: 'Mobile', dropOffRate: 0, color: '#f97316' },
      { device: 'Desktop', dropOffRate: 0, color: '#6366f1' },
      { device: 'Tablet', dropOffRate: 0, color: '#8b5cf6' },
    ],
    insight: '48% overall completion rate. Industry average for OTT onboarding is 55–65%. Significant headroom exists.',
  },
];

// ─── Weekly Trend Data ────────────────────────────────────────

export const weeklyTrends: WeeklyTrend[] = [
  { week: 'W1 Jun', overallConversion: 44.2, registration: 86.1, emailVerification: 71.4, profileSetup: 85.2, planSelection: 89.6, payment: 91.8, completion: 44.2 },
  { week: 'W2 Jun', overallConversion: 45.8, registration: 87.0, emailVerification: 72.8, profileSetup: 86.1, planSelection: 90.2, payment: 92.4, completion: 45.8 },
  { week: 'W3 Jun', overallConversion: 46.5, registration: 87.8, emailVerification: 73.5, profileSetup: 86.9, planSelection: 90.8, payment: 93.1, completion: 46.5 },
  { week: 'W4 Jun', overallConversion: 47.1, registration: 88.2, emailVerification: 74.1, profileSetup: 87.4, planSelection: 91.1, payment: 93.5, completion: 47.1 },
  { week: 'W1 Jul', overallConversion: 48.0, registration: 87.4, emailVerification: 74.5, profileSetup: 87.3, planSelection: 90.5, payment: 93.4, completion: 48.0 },
];

// ─── Recommendations ─────────────────────────────────────────

export const recommendations: Recommendation[] = [
  {
    id: 'rec-1',
    targetStep: 'email-verification',
    title: 'Fix Email Deliverability & Extend Link Expiry',
    description:
      'Switch email provider or configure SPF/DKIM/DMARC to reduce spam classification. Extend verification link expiry from 7 min to 48 hours. Add a visible "Resend Email" button with countdown.',
    impact: '+11% overall conversion',
    impactValue: 11,
    priority: 'Critical',
    effort: 'Medium',
    category: 'Technical',
    implemented: false,
  },
  {
    id: 'rec-2',
    targetStep: 'registration',
    title: 'Reduce Registration to 3 Fields + Add Social Login',
    description:
      'Cut registration form from 7 fields to Name, Email, Password. Defer phone number collection to post-signup. Add Google and Apple sign-in options to reduce friction.',
    impact: '+5% registration completion',
    impactValue: 5,
    priority: 'High',
    effort: 'Low',
    category: 'UX',
    implemented: false,
  },
  {
    id: 'rec-3',
    targetStep: 'profile-setup',
    title: 'Make Profile Setup Optional with "Skip for Now"',
    description:
      'Add a prominent "Skip & Explore" button on the preference selection screen. Use first-session viewing behavior to auto-populate preferences. Show a progress bar across all steps.',
    impact: '+4% profile step completion',
    impactValue: 4,
    priority: 'High',
    effort: 'Low',
    category: 'UX',
    implemented: false,
  },
  {
    id: 'rec-4',
    targetStep: 'payment',
    title: 'Add UPI & Wallet Payment Options',
    description:
      'Integrate UPI, PayTM, PhonePe, and Google Pay. Add security badges (SSL, PCI-DSS) visibly on the payment page. Implement retry flow for failed payments with alternative method suggestion.',
    impact: '+6% payment completion on mobile',
    impactValue: 6,
    priority: 'Critical',
    effort: 'Medium',
    category: 'UX',
    implemented: false,
  },
  {
    id: 'rec-5',
    targetStep: 'plan-selection',
    title: 'Prominently Feature Free Trial + Simplify Plan Comparison',
    description:
      'Move the "30-day free trial" badge to the hero position. Reduce plan tiers from 4 to 3 and use a comparison table with checkmarks. Highlight the most popular plan.',
    impact: '+3% plan selection rate',
    impactValue: 3,
    priority: 'Medium',
    effort: 'Low',
    category: 'Content',
    implemented: false,
  },
  {
    id: 'rec-6',
    targetStep: 'email-verification',
    title: 'Introduce SMS / WhatsApp OTP as Alternative Verification',
    description:
      'Offer phone-based OTP verification alongside email. This is particularly effective for users who provide incorrect email addresses or have deliverability issues.',
    impact: '+7% email step completion',
    impactValue: 7,
    priority: 'High',
    effort: 'High',
    category: 'Process',
    implemented: false,
  },
];

// ─── Summary Stats ────────────────────────────────────────────

export const funnelSummary = {
  totalUsersStarted: 100000,
  totalUsersCompleted: 48000,
  overallConversionRate: 48.0,
  industryBenchmark: 62.0,
  gapFromBenchmark: 14.0,
  biggestDropOffStep: 'Email Verification',
  biggestDropOffPercent: 25.5,
  projectedLiftWithAllRecs: 36, // % improvement if all recommendations implemented
  estimatedMonthlyRevenueAtRisk: 284000, // USD
};
