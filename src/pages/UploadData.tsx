import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Upload,
  FileSpreadsheet,
  AlertTriangle,
  CheckCircle2,
  Download,
  ChevronRight,
  Info,
  GitMerge,
  Trash2,
} from 'lucide-react';
import {
  parseCSV,
  computeFunnelSteps,
  saveFunnelData,
  clearFunnelData,
  generateSampleCSV,
  loadFunnelData,
} from '../utils/csvParser';

const COLUMN_DOCS = [
  { col: 'user_id',            desc: 'Unique identifier for each user (e.g. u001, usr_abc)',   example: 'u001' },
  { col: 'device',             desc: 'Device type: mobile, desktop, or tablet',                example: 'mobile' },
  { col: 'registration',       desc: '1 = completed registration, 0 = did not',                example: '1' },
  { col: 'email_verification', desc: '1 = verified email, 0 = did not',                        example: '0' },
  { col: 'profile_setup',      desc: '1 = completed profile, 0 = did not',                     example: '0' },
  { col: 'plan_selection',     desc: '1 = selected a plan, 0 = did not',                       example: '0' },
  { col: 'payment',            desc: '1 = completed payment (onboarding done), 0 = did not',   example: '0' },
];

const UploadData: React.FC = () => {
  const navigate = useNavigate();
  const [file, setFile]           = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [parsing, setParsing]     = useState(false);
  const [error, setError]         = useState<string | null>(null);
  const [preview, setPreview]     = useState<{ rows: number; users: number } | null>(null);
  const [done, setDone]           = useState(false);
  const hasExisting               = !!loadFunnelData();

  // ── Drag & Drop ──────────────────────────────────────────────

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation();
    setDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation();
    setDragActive(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFileSelect(f);
  };

  const handleFileSelect = (f: File) => {
    if (!f.name.endsWith('.csv')) {
      setError('Please upload a .csv file.');
      return;
    }
    setFile(f);
    setError(null);
    setPreview(null);
    setDone(false);
  };

  // ── Parse & Compute ──────────────────────────────────────────

  const handleProcess = useCallback(async () => {
    if (!file) return;
    setParsing(true);
    setError(null);

    try {
      const text = await file.text();
      const rows = parseCSV(text);
      const steps = computeFunnelSteps(rows);
      saveFunnelData(steps);
      setPreview({ rows: rows.length, users: rows.length });
      setDone(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to parse CSV. Check the format and try again.');
    } finally {
      setParsing(false);
    }
  }, [file]);

  // ── Download Sample ──────────────────────────────────────────

  const downloadSample = () => {
    const csv = generateSampleCSV();
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'sample_onboarding_data.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClearData = () => {
    clearFunnelData();
    setFile(null);
    setDone(false);
    setPreview(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50">

      {/* ── Hero ── */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-800 text-white py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm font-medium mb-4 w-fit">
            <FileSpreadsheet className="w-4 h-4 text-indigo-300" />
            Upload Your Own Data
          </div>
          <h1 className="text-4xl font-black mb-3">
            Analyze Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-pink-300">
              Onboarding Funnel
            </span>
          </h1>
          <p className="text-indigo-200 text-lg max-w-xl">
            Upload a CSV with your real user data and instantly see where customers
            drop off — with actionable recommendations.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">

        {/* ── Existing data banner ── */}
        {hasExisting && !done && (
          <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-green-800">You already have uploaded data loaded</p>
                <p className="text-xs text-green-600">Upload a new file to replace it, or view the current analysis.</p>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => navigate('/onboarding-funnel')}
                className="px-4 py-2 bg-green-600 text-white text-sm font-semibold rounded-xl hover:bg-green-700 transition-colors"
              >
                View Analysis →
              </button>
              <button
                onClick={handleClearData}
                className="px-3 py-2 text-green-700 text-sm rounded-xl hover:bg-green-100 transition-colors flex items-center gap-1"
              >
                <Trash2 className="w-4 h-4" /> Clear
              </button>
            </div>
          </div>
        )}

        {/* ── CSV Format Guide ── */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6">
          <div className="flex items-start justify-between flex-wrap gap-4 mb-5">
            <div>
              <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
                <Info className="w-5 h-5 text-indigo-600" />
                Required CSV Format
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Your CSV must have exactly these 7 columns (1 = completed, 0 = not completed)
              </p>
            </div>
            <button
              onClick={downloadSample}
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-md"
            >
              <Download className="w-4 h-4" />
              Download Sample CSV
            </button>
          </div>

          {/* Column table */}
          <div className="overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-sm">
              <thead className="bg-indigo-50">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-indigo-800">Column</th>
                  <th className="text-left px-4 py-3 font-semibold text-indigo-800">Description</th>
                  <th className="text-left px-4 py-3 font-semibold text-indigo-800">Example Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {COLUMN_DOCS.map(({ col, desc, example }, i) => (
                  <tr key={col} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                    <td className="px-4 py-3 font-mono text-indigo-700 font-semibold text-xs">{col}</td>
                    <td className="px-4 py-3 text-gray-600">{desc}</td>
                    <td className="px-4 py-3 font-mono text-gray-500 text-xs">{example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Sample preview */}
          <div className="mt-4 bg-gray-900 rounded-xl p-4 overflow-x-auto">
            <p className="text-gray-400 text-xs mb-2">Sample CSV preview:</p>
            <pre className="text-green-400 text-xs leading-relaxed font-mono whitespace-pre">{`user_id,device,registration,email_verification,profile_setup,plan_selection,payment
u001,mobile,1,0,0,0,0
u002,desktop,1,1,1,0,0
u003,mobile,1,1,1,1,1`}</pre>
          </div>
        </div>

        {/* ── Upload Box ── */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-xl font-black text-gray-900 mb-5 flex items-center gap-2">
            <Upload className="w-5 h-5 text-purple-600" />
            Upload Your CSV File
          </h2>

          {/* Drop zone */}
          <div
            className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-200 cursor-pointer
              ${dragActive ? 'border-indigo-500 bg-indigo-50 scale-[1.01]' : 'border-gray-300 hover:border-indigo-400 hover:bg-indigo-50/30'}
              ${file && !error ? 'border-green-400 bg-green-50' : ''}
            `}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => document.getElementById('csv-file-input')?.click()}
          >
            <input
              id="csv-file-input"
              type="file"
              accept=".csv"
              className="hidden"
              onChange={e => { const f = e.target.files?.[0]; if (f) handleFileSelect(f); }}
            />

            {file && !error ? (
              <>
                <CheckCircle2 className="w-12 h-12 mx-auto mb-3 text-green-500" />
                <p className="text-green-700 font-bold text-lg">{file.name}</p>
                <p className="text-green-500 text-sm mt-1">{(file.size / 1024).toFixed(1)} KB — ready to process</p>
              </>
            ) : (
              <>
                <FileSpreadsheet className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p className="text-gray-700 font-semibold text-lg">
                  Drop your CSV here or <span className="text-indigo-600 underline">browse</span>
                </p>
                <p className="text-gray-400 text-sm mt-1">.csv files only</p>
              </>
            )}
          </div>

          {/* Error */}
          {error && (
            <div className="mt-4 flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4">
              <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-700">Upload Error</p>
                <p className="text-sm text-red-600 mt-0.5">{error}</p>
              </div>
            </div>
          )}

          {/* Success */}
          {done && preview && (
            <div className="mt-4 flex items-start gap-3 bg-green-50 border border-green-200 rounded-xl p-4">
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-green-800">
                  ✅ Successfully processed {preview.users} users
                </p>
                <p className="text-sm text-green-600 mt-0.5">
                  Funnel metrics computed. Click below to view your analysis.
                </p>
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            {!done ? (
              <button
                onClick={handleProcess}
                disabled={!file || parsing}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:from-indigo-500 hover:to-purple-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {parsing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <GitMerge className="w-5 h-5" />
                    Compute Funnel Analysis
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={() => navigate('/onboarding-funnel')}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-xl hover:from-green-500 hover:to-emerald-500 transition-all shadow-lg"
              >
                <ChevronRight className="w-5 h-5" />
                View Your Funnel Analysis
              </button>
            )}
            <button
              onClick={() => navigate('/onboarding-funnel')}
              className="px-6 py-3 border-2 border-gray-200 text-gray-600 font-semibold rounded-xl hover:border-indigo-300 hover:text-indigo-600 transition-all"
            >
              Use Demo Data Instead
            </button>
          </div>
        </div>

        {/* ── How it works ── */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-xl font-black text-gray-900 mb-5">How It Works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                step: '1',
                icon: '📥',
                title: 'Upload CSV',
                desc: 'Upload a CSV where each row is a user and columns show which onboarding steps they completed (1 or 0).',
              },
              {
                step: '2',
                icon: '⚙️',
                title: 'Auto-Compute',
                desc: 'The system instantly calculates drop-off rates, device breakdowns, and severity for each step.',
              },
              {
                step: '3',
                icon: '🎯',
                title: 'Get Insights',
                desc: 'View your personalized funnel with actionable recommendations prioritised by impact.',
              },
            ].map(item => (
              <div key={item.step} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-700 font-black text-lg">
                  {item.step}
                </div>
                <div>
                  <div className="text-2xl mb-1">{item.icon}</div>
                  <h3 className="font-bold text-gray-900 text-sm">{item.title}</h3>
                  <p className="text-gray-500 text-xs mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default UploadData;
