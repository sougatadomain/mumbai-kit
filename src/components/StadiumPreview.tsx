import React, { useState } from 'react';
import { JerseyState, PlayerStats } from '../types';
import { Shield, Sparkles, TrendingUp, Zap, HelpCircle, Trophy, User, Info } from 'lucide-react';
import { motion } from 'motion/react';

interface StadiumPreviewProps {
  jerseyState: JerseyState;
  canvasDataUrl: string;
}

export const StadiumPreview: React.FC<StadiumPreviewProps> = ({ jerseyState, canvasDataUrl }) => {
  const [stats, setStats] = useState<PlayerStats>({
    role: 'All-Rounder',
    battingHand: 'Right-hand',
    bowlingStyle: 'Right-arm Fast Medium',
    overallRating: 88,
    powerScore: 92,
    timingScore: 84,
    staminaScore: 89,
  });

  const handleStatChange = (statName: keyof PlayerStats, value: any) => {
    setStats((prev) => ({
      ...prev,
      [statName]: value,
    }));
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'Batsman': return 'bg-sky-500/10 text-sky-400 border-sky-500/20';
      case 'Bowler': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'All-Rounder': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Wicketkeeper': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div id="stadium-preview-root" className="w-full mt-10 p-1 md:p-6 rounded-3xl glass-panel relative overflow-hidden border border-white/5 shadow-2xl">
      {/* Decorative fluorescent background lights */}
      <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-sky-500/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-yellow-500/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
      
      {/* Container Header */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/25">
            <Trophy className="w-5 h-5 text-yellow-400 glow-text-gold" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white font-tech uppercase tracking-widest flex items-center gap-2">
              Locker Room collectibleCard
            </h3>
            <p className="text-xs text-slate-400">
              Customize cricketer profile & render a high-impact MI match roster badge.
            </p>
          </div>
        </div>
        
        <div className="mt-3 md:mt-0 px-3 py-1.5 rounded-full border border-yellow-500/25 bg-yellow-500/5 text-yellow-400 text-[10px] font-semibold uppercase tracking-widest w-fit animate-pulse">
          ⚡ Portfolio Feature Enabled
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* LEFT COLUMN: COLLECTIBLE CARD PREVIEW */}
        <div className="col-span-1 lg:col-span-5 flex flex-col items-center justify-center">
          
          {/* Sports Match Collectible Card Frame */}
          <div 
            id="match-card-container"
            className="w-full max-w-[290px] h-[410px] rounded-[30px] border relative overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-sky-500/10"
            style={{
              background: `linear-gradient(145deg, #061121 0%, #030812 70%, ${jerseyState.baseColor}40 100%)`,
              borderColor: `${jerseyState.accentColor}33`,
            }}
          >
            {/* Holographic glowing borders */}
            <div className="absolute inset-[1px] border border-white/5 rounded-[29px] pointer-events-none z-30"></div>
            
            {/* Futuristic Top Header Bar inside Card */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-40">
              <div className="flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-slate-950/60 border border-yellow-500/40 flex items-center justify-center text-[10px] text-yellow-400 font-black">
                  MI
                </span>
                <span className="text-[9px] font-bold text-white tracking-widest uppercase font-tech">
                  PREMIUM
                </span>
              </div>
              <div className="px-2 py-0.5 rounded bg-slate-900/80 border border-white/5 text-[9px] font-semibold text-slate-300 font-mono">
                RAT: {stats.overallRating}
              </div>
            </div>

            {/* Stadium Glow overlay */}
            <div className="absolute top-[-50px] left-1/2 -translate-x-1/2 w-[200px] h-[150px] bg-gradient-to-b from-sky-400/20 to-transparent blur-3xl rounded-full"></div>

            {/* Simulated Live Jersey placement inside card */}
            <div className="absolute top-[55px] left-0 right-0 flex justify-center items-center z-10 w-full h-[220px]">
              {canvasDataUrl ? (
                <motion.img 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  src={canvasDataUrl} 
                  alt="Customized Jersey Graphic" 
                  className="h-full object-contain filter drop-shadow-[0_10px_15px_rgba(0,0,0,0.65)] hover:scale-[1.03] transition-transform" 
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-slate-500 text-xs">
                  <Shield className="w-12 h-12 stroke-1 animate-spin text-sky-400 mb-2" />
                  <span>Loading design render...</span>
                </div>
              )}
            </div>

            {/* Simulated Stats Banner on bottom half of the Card */}
            <div className="absolute bottom-[16px] left-[16px] right-[16px] p-3 rounded-2xl bg-black/60 border border-white/5 backdrop-blur-md z-20">
              {/* Profile Bio */}
              <div className="flex items-center justify-between gap-1 mb-2.5">
                <div>
                  <h4 className="text-white text-sm font-black font-athletic-cond tracking-wide truncate max-w-[150px] uppercase">
                    {jerseyState.playerName || 'YOUR NAME'}
                  </h4>
                  <p className="text-[9px] text-teal-400 font-mono uppercase tracking-widest mt-0.5 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 inline-block"></span>
                    {stats.role}
                  </p>
                </div>
                <div className="text-yellow-400 font-black text-2xl font-athletic-bold tracking-tight">
                  #{jerseyState.playerNumber || '99'}
                </div>
              </div>

              {/* Dynamic stats mini bar graph */}
              <div className="grid grid-cols-3 gap-2.5 text-center pt-2 border-t border-white/5">
                <div>
                  <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">
                    Power
                  </div>
                  <div className="text-[11px] font-bold text-yellow-400 flex items-center justify-center gap-0.5 font-mono">
                    <Zap className="w-3 h-3 text-yellow-500 inline fill-yellow-500" />
                    {stats.powerScore}
                  </div>
                </div>
                <div>
                  <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">
                    Timing
                  </div>
                  <div className="text-[11px] font-bold text-emerald-400 flex items-center justify-center gap-0.5 font-mono">
                    <TrendingUp className="w-3 h-3 text-emerald-400" />
                    {stats.timingScore}
                  </div>
                </div>
                <div>
                  <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">
                    Stamina
                  </div>
                  <div className="text-[11px] font-bold text-sky-400 flex items-center justify-center gap-0.5 font-mono">
                    <Sparkles className="w-3 h-3 text-sky-400" />
                    {stats.staminaScore}
                  </div>
                </div>
              </div>
            </div>

            {/* Stadium Spotlight Flare at Bottom */}
            <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[250px] h-[150px] bg-gradient-to-t from-sky-500/20 to-transparent blur-2xl rounded-full"></div>
          </div>
          
        </div>

        {/* RIGHT COLUMN: CONTROLS FOR ATHLETIC STATS */}
        <div className="col-span-1 lg:col-span-7 flex flex-col justify-between">
          <div className="space-y-5 p-1">
            <h4 className="text-sm font-semibold text-white/90 uppercase tracking-widest text-[#d4af37] border-b border-white/5 pb-2">
              Cricketer Bio & Attributes
            </h4>

            {/* Cricket Specialty Selection */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
              {(['Batsman', 'Bowler', 'All-Rounder', 'Wicketkeeper'] as const).map((role) => (
                <button
                  key={role}
                  type="button"
                  id={`stat-role-${role.toLowerCase()}`}
                  onClick={() => handleStatChange('role', role)}
                  className={`py-2 px-3 text-xs font-medium rounded-xl border transition-all text-center ${
                    stats.role === role
                      ? 'bg-sky-500/20 border-sky-400 text-sky-300 font-bold'
                      : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>

            {/* Sided Hand preference selection */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2 uppercase">
                  Batting Hand
                </label>
                <div className="flex gap-2">
                  {['Right-hand', 'Left-hand'].map((hand) => (
                    <button
                      key={hand}
                      type="button"
                      id={`stat-bat-${hand.toLowerCase()}`}
                      onClick={() => handleStatChange('battingHand', hand)}
                      className={`flex-1 py-1.5 px-3 text-[11px] font-medium rounded-xl border transition-all ${
                        stats.battingHand === hand
                          ? 'bg-amber-400/10 border-amber-400/30 text-amber-300 font-bold'
                          : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {hand}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2 uppercase">
                  Bowling Style
                </label>
                <select
                  id="stat-bowl-select"
                  value={stats.bowlingStyle}
                  onChange={(e) => handleStatChange('bowlingStyle', e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 text-slate-300 py-1.5 px-3 text-xs rounded-xl focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 outline-none"
                >
                  <option value="Right-arm Fast">Right-arm Fast</option>
                  <option value="Left-arm Fast">Left-arm Fast</option>
                  <option value="Right-arm Leg Break">Right-arm Leg Break</option>
                  <option value="Left-arm Off Spin">Left-arm Off Spin</option>
                  <option value="Right-arm Fast Medium">Right-arm Fast Medium</option>
                  <option value="None / Pure Bat">None / Pure Batsman</option>
                </select>
              </div>
            </div>

            {/* Slider Attributes */}
            <div className="space-y-4 pt-1">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                  <span className="uppercase">Overall Rating</span>
                  <span className="text-yellow-400 font-bold">{stats.overallRating} OVR</span>
                </div>
                <input
                  id="stat-slider-ovr"
                  type="range"
                  min="50"
                  max="99"
                  value={stats.overallRating}
                  onChange={(e) => handleStatChange('overallRating', Number(e.target.value))}
                  className="w-full accent-amber-400 bg-slate-900 h-1.5 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                  <span className="uppercase">Power Score (Bat Speed)</span>
                  <span className="text-sky-300 font-bold">{stats.powerScore}</span>
                </div>
                <input
                  id="stat-slider-pow"
                  type="range"
                  min="50"
                  max="99"
                  value={stats.powerScore}
                  onChange={(e) => handleStatChange('powerScore', Number(e.target.value))}
                  className="w-full accent-sky-400 bg-slate-900 h-1.5 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                  <span className="uppercase">Shots Timing (Precision)</span>
                  <span className="text-emerald-400 font-bold">{stats.timingScore}</span>
                </div>
                <input
                  id="stat-slider-time"
                  type="range"
                  min="50"
                  max="99"
                  value={stats.timingScore}
                  onChange={(e) => handleStatChange('timingScore', Number(e.target.value))}
                  className="w-full accent-emerald-400 bg-slate-900 h-1.5 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                  <span className="uppercase">Match Stamina</span>
                  <span className="text-purple-400 font-bold">{stats.staminaScore}</span>
                </div>
                <input
                  id="stat-slider-stamina"
                  type="range"
                  min="50"
                  max="99"
                  value={stats.staminaScore}
                  onChange={(e) => handleStatChange('staminaScore', Number(e.target.value))}
                  className="w-full accent-purple-400 bg-slate-900 h-1.5 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="mt-5 p-3 rounded-2xl bg-white/[0.02] border border-white/5 flex gap-2.5 items-start">
            <Info className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
            <p className="text-[10px] sm:text-xs text-slate-400 leading-relaxed font-sans">
              <strong>Interactive Integration:</strong> Adjusting player attributes updates the mini graph dynamically inside the NFT/Premium Match card. Perfect dynamic binding for front-end demonstration!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
