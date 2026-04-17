"use client";

import { useState } from 'react';
import axios from 'axios';
import { Search, Loader2, Target, CandlestickChart } from 'lucide-react';
import ReportDisplay from './ReportDisplay';

export const BACKEND_URL = 'http://127.0.0.1:8000';

const api = axios.create({
  baseURL: BACKEND_URL,
});


export default function DashboardInterface() {
  const [ticker, setTicker] = useState('AAPL');
  const [riskProfile, setRiskProfile] = useState('Moderate');
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState<any>(null);
  const [error, setError] = useState('');

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticker.trim()) return;

    setLoading(true);
    setError('');
    setReportData(null);

    try {
      const response = await api.post('/api/analyze', {
        ticker: ticker.trim().toUpperCase(),
        risk_profile: riskProfile
      });
      setReportData(response.data);
    } catch (err: any) {
      // console.error(err); // Removed to prevent Next.js from throwing full-screen dev overlays
      setError(err.response?.data?.detail || 'An error occurred while connecting to the AI agent.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Form Section */}
      <div className="lg:col-span-4 glass-panel rounded-2xl p-6 sm:p-8 shadow-xl">
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-white">
          <Target className="w-5 h-5 text-blue-400" />
          Configure Analysis
        </h2>

        <form onSubmit={handleAnalyze} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Stock Ticker</label>
            <div className="relative">
              <input
                type="text"
                value={ticker}
                onChange={(e) => setTicker(e.target.value.toUpperCase())}
                placeholder="e.g. AAPL, TSLA"
                className="w-full glass-input rounded-xl px-4 py-3 pl-11 text-lg font-medium tracking-wider"
                required
              />
              <CandlestickChart className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Risk Tolerance</label>
            <div className="grid grid-cols-3 gap-2">
              {['Conservative', 'Moderate', 'Aggressive'].map((profile) => (
                <button
                  key={profile}
                  type="button"
                  onClick={() => setRiskProfile(profile)}
                  className={`py-3 px-2 rounded-xl text-sm font-medium transition-all ${
                    riskProfile === profile
                      ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                      : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50 border border-slate-700/50'
                  }`}
                >
                  {profile}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !ticker}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Aggregating Data...
              </>
            ) : (
              <>
                <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Generate Strategy
              </>
            )}
          </button>
        </form>
      </div>

      {/* Results Section */}
      <div className="lg:col-span-8 min-h-[400px]">
        {error ? (
          <div className="glass-panel bg-red-500/10 border-red-500/20 text-red-400 px-6 py-4 rounded-xl flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
            {error}
          </div>
        ) : reportData ? (
          <ReportDisplay report={reportData} />
        ) : (
          <div className="glass-panel rounded-2xl p-12 h-full flex flex-col items-center justify-center text-slate-500 text-center relative overflow-hidden border-dashed border-2 border-slate-700/50">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <CandlestickChart className="w-16 h-16 mb-4 opacity-50 relative z-10" />
            <p className="text-lg relative z-10">Enter a ticker and build your AI-powered strategy.</p>
          </div>
        )}
      </div>
    </div>
  );
}
