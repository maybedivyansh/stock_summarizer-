"use client";

import { motion } from 'framer-motion';
import AudioPlayer from './AudioPlayer';
import { BACKEND_URL } from './DashboardInterface';


interface ReportProps {
  report: {
    ticker: string;
    risk_profile: string;
    sentiment_score: number;
    report: string;
    audio_url: string;
    cached?: boolean;
  };
}

export default function ReportDisplay({ report }: ReportProps) {
  // Determine sentiments
  const isBullish = report.sentiment_score >= 60;
  const isBearish = report.sentiment_score <= 40;
  
  const sentimentColor = isBullish 
    ? 'text-emerald-400' 
    : isBearish 
      ? 'text-red-400' 
      : 'text-amber-400';

  const gaugeRotation = (report.sentiment_score / 100) * 180 - 90;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="glass-panel rounded-2xl p-6 sm:p-8 relative overflow-hidden"
    >
      {/* Background glow based on sentiment */}
      <div 
        className={`absolute -top-32 -right-32 w-64 h-64 rounded-full blur-[100px] opacity-20 pointer-events-none
          ${isBullish ? 'bg-emerald-500' : isBearish ? 'bg-red-500' : 'bg-amber-500'}
        `}
      />

      <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
        
        {/* Sentiment Gauge */}
        <div className="flex-shrink-0 flex flex-col items-center justify-center bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 min-w-[200px] w-full md:w-auto">
          <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-4">Sentiment Score</h3>
          
          <div className="relative w-32 h-16 overflow-hidden mb-2">
            <div className="absolute top-0 left-0 w-32 h-32 rounded-full border-[12px] border-slate-700" />
            <div className="absolute top-0 left-0 w-32 h-32 rounded-full border-[12px] border-transparent border-t-emerald-500 border-r-emerald-500 transform rotate-45" />
            
            {/* Needle */}
            <motion.div 
              initial={{ rotate: -90 }}
              animate={{ rotate: gaugeRotation }}
              transition={{ duration: 1, type: "spring", bounce: 0.4 }}
              className="absolute left-1/2 bottom-0 w-[4px] h-14 bg-white origin-bottom rounded-t-full -ml-[2px]"
            />
            {/* Center dot */}
            <div className="absolute left-1/2 bottom-0 w-4 h-4 bg-white rounded-full transform -translate-x-1/2 translate-y-1/2 shadow-lg" />
          </div>

          <div className={`text-4xl font-bold ${sentimentColor}`}>
            {report.sentiment_score}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            {isBullish ? 'BULLISH' : isBearish ? 'BEARISH' : 'NEUTRAL'}
          </div>
        </div>

        {/* Text Area */}
        <div className="flex-grow">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              Investment Brief: <span className="bg-slate-800 px-3 py-1 rounded-lg text-blue-400">{report.ticker}</span>
            </h2>
            {report.cached && (
              <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded border border-emerald-400/20">
                Cached Result
              </span>
            )}
          </div>
          
          <div className="prose prose-invert prose-slate max-w-none">
            {report.report.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="text-slate-300 leading-relaxed text-lg mb-4 last:mb-0">
                {paragraph}
              </p>
            ))}
          </div>

          <AudioPlayer audioUrl={`${BACKEND_URL}${report.audio_url}`} />
        </div>
      </div>
    </motion.div>
  );
}
