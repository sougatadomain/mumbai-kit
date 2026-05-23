import React, { useState } from 'react';
import { JerseyState, PatternType, ColorPreset, FontOption } from '../types';
import { 
  User, Type, Palette, Sparkles, HelpCircle, Eye, Sliders, ToggleLeft, ToggleRight, 
  Settings, Award, Sparkle, LayoutGrid, Heart, Info, RotateCcw
} from 'lucide-react';

interface ControlPanelProps {
  state: JerseyState;
  onChange: React.Dispatch<React.SetStateAction<JerseyState>>;
}

const COLOR_PRESETS: ColorPreset[] = [
  {
    name: "Classic MI Blue",
    primary: "#004b87",
    accent: "#ffd700",
    text: "#ffffff",
    textStroke: "#001a33",
    isMITheme: true
  },
  {
    name: "Premium MI Gold Edition",
    primary: "#0c2340",
    accent: "#d4af37",
    text: "#d4af37",
    textStroke: "#00050d",
    isMITheme: true
  },
  {
    name: "Cyber MI Neon",
    primary: "#051124",
    accent: "#39ff14",
    text: "#ffffff",
    textStroke: "#051124",
    isMITheme: true
  },
  {
    name: "Aqua Blue Retro",
    primary: "#0083b0",
    accent: "#ffb703",
    text: "#ffffff",
    textStroke: "#002f4c",
    isMITheme: false
  },
  {
    name: "Sleek Midnight",
    primary: "#111827",
    accent: "#ff4500",
    text: "#ffffff",
    textStroke: "#000000",
    isMITheme: false
  }
];

const FONTS: FontOption[] = [
  { id: 'athletic-bold', name: 'Varity Bold', fontFamily: 'Anton' },
  { id: 'athletic-cond', name: 'Athletic Slim', fontFamily: 'Barlow Condensed' },
  { id: 'tech', name: 'Future Tech', fontFamily: 'Orbitron' },
  { id: 'outfit', name: 'Modern Sans', fontFamily: 'Outfit' },
  { id: 'mono', name: 'Dev Mono', fontFamily: 'JetBrains Mono' }
];

const PATTERNS: { id: PatternType; name: string; description: string }[] = [
  { id: 'classic-mi', name: 'Classic MI Energy', description: 'Shoulder energy stripes + rib panels' },
  { id: 'lightning-bolt', name: 'Lightning Slash', description: 'Gleaming high-voltage gold slashes' },
  { id: 'cyber-grid', name: 'Tactical Cyber Grid', description: 'Futuristic technical mesh' },
  { id: 'v-stripes', name: 'Power Chevron', description: 'Sporty chevrons rising from base' },
  { id: 'none', name: 'Pure Minimalist', description: 'Solid sleek kit silhouette' }
];

export const ControlPanel: React.FC<ControlPanelProps> = ({ state, onChange }) => {
  const [activeTab, setActiveTab] = useState<'identity' | 'style' | 'layout'>('identity');

  const updateState = <K extends keyof JerseyState>(key: K, value: JerseyState[K]) => {
    onChange((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  const handleApplyPreset = (preset: ColorPreset) => {
    onChange((prev) => ({
      ...prev,
      baseColor: preset.primary,
      accentColor: preset.accent,
      textColor: preset.text,
      textStrokeColor: preset.textStroke,
      trimColor: preset.primary === "#111827" ? "#1f2937" : preset.primary
    }));
  };

  const handleResetToDefaults = () => {
    onChange({
      view: 'back',
      playerName: 'POLLARD',
      playerNumber: '55',
      baseColor: '#004b87',
      accentColor: '#ffd700',
      trimColor: '#002f6c',
      pattern: 'classic-mi',
      patternOpacity: 0.85,
      fontFamily: 'Anton',
      textColor: '#ffffff',
      textStrokeColor: '#001c3d',
      textStrokeWidth: 6,
      hasSponsors: true,
      isCurveEnabled: true,
      curveStrength: 25,
      nameYOffset: 34,
      numberYOffset: 52,
      nameSize: 42,
      numberSize: 175,
      showShadows: true,
      sponsorStyle: 'gold'
    });
  };

  return (
    <div id="controls-root" className="w-full flex flex-col h-full rounded-3xl glass-panel border border-white/10 overflow-hidden shadow-2xl">
      
      {/* Tab select headers */}
      <div className="flex bg-slate-950/70 border-b border-white/5 p-1.5 gap-1 shrink-0">
        <button
          type="button"
          id="tab-identity-btn"
          onClick={() => setActiveTab('identity')}
          className={`flex-1 py-3 px-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'identity'
              ? 'bg-[#004b87] text-[#ffd700] shadow-md border border-[#ffd700]/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Personalization</span>
        </button>
        <button
          type="button"
          id="tab-style-btn"
          onClick={() => setActiveTab('style')}
          className={`flex-1 py-3 px-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'style'
              ? 'bg-[#004b87] text-[#ffd700] shadow-md border border-[#ffd700]/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Palette className="w-4 h-4" />
          <span>Colors & Style</span>
        </button>
        <button
          type="button"
          id="tab-layout-btn"
          onClick={() => setActiveTab('layout')}
          className={`flex-1 py-3 px-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'layout'
              ? 'bg-[#004b87] text-[#ffd700] shadow-md border border-[#ffd700]/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>Dimension Hud</span>
        </button>
      </div>

      {/* VIEW SWAP BAR */}
      <div className="px-5 py-3.5 bg-slate-900/40 border-b border-white/5 flex items-center justify-between gap-3 shadow-inner">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-sky-400" />
          <span className="text-xs font-bold text-slate-300 uppercase tracking-widest leading-none">
            Perspective Toggle
          </span>
        </div>
        <div className="flex bg-slate-950 p-1 rounded-xl border border-white/5">
          <button
            type="button"
            id="view-toggle-front"
            onClick={() => updateState('view', 'front')}
            className={`px-3.5 py-1.5 text-[10px] md:text-xs font-bold rounded-lg uppercase tracking-wider transition-all ${
              state.view === 'front'
                ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Jersey Front
          </button>
          <button
            type="button"
            id="view-toggle-back"
            onClick={() => updateState('view', 'back')}
            className={`px-3.5 py-1.5 text-[10px] md:text-xs font-bold rounded-lg uppercase tracking-wider transition-all ${
              state.view === 'back'
                ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Jersey Back
          </button>
        </div>
      </div>

      {/* CORE CONTROLS BODY PANEL */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">

        {/* ==================== TAB 1: IDENTITY ==================== */}
        {activeTab === 'identity' && (
          <div className="space-y-5 animate-fadeIn">
            
            {/* Input Name & Number fields */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="col-span-1 md:col-span-8">
                <label className="block text-xs font-semibold text-[#ffd700] uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  <span>Custom player name</span>
                </label>
                <input
                  type="text"
                  id="input-player-name"
                  value={state.playerName}
                  maxLength={15}
                  onChange={(e) => updateState('playerName', e.target.value)}
                  placeholder="E.g. POLLARD"
                  className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 outline-none text-sm focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all font-semibold uppercase"
                />
              </div>

              <div className="col-span-1 md:col-span-4">
                <label className="block text-xs font-semibold text-[#ffd700] uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  <span>Number</span>
                </label>
                <input
                  type="text"
                  id="input-player-number"
                  value={state.playerNumber}
                  maxLength={2}
                  onChange={(e) => {
                    const filteredVal = e.target.value.replace(/[^0-9]/g, '');
                    updateState('playerNumber', filteredVal);
                  }}
                  placeholder="55"
                  className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 outline-none text-sm text-center focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all font-semibold"
                />
              </div>
            </div>

            {/* Typography Selection (Sports standard athletic types) */}
            <div>
              <label className="block text-xs font-semibold text-[#ffd700] uppercase tracking-widest mb-2 flex items-center gap-1.5">
                <Type className="w-3.5 h-3.5" />
                <span>Athletic Font Family</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {FONTS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    id={`font-select-${f.id}`}
                    onClick={() => updateState('fontFamily', f.fontFamily)}
                    className={`py-2 px-1 text-[11px] font-bold rounded-xl border text-center transition-all truncate ${
                      state.fontFamily === f.fontFamily
                        ? 'bg-amber-400 border-amber-500 text-slate-950 shadow-md'
                        : 'bg-white/[0.02] border-white/5 text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                    style={{ fontFamily: f.fontFamily }}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Arched Curving parameters (Highly unique back-kit features) */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkle className="w-4 h-4 text-yellow-400 animate-spin-slow" />
                    <span>Back-Name Curve (circular arch)</span>
                  </h4>
                  <p className="text-[10px] text-slate-400">Arches the player nameplate beautifully over the shoulder loop</p>
                </div>
                
                <button
                  type="button"
                  id="toggle-curve-btn"
                  onClick={() => updateState('isCurveEnabled', !state.isCurveEnabled)}
                  className="outline-none"
                >
                  {state.isCurveEnabled ? (
                    <span className="text-yellow-400 text-xs font-bold uppercase flex items-center gap-1">
                      <span>ON</span>
                      <ToggleRight className="w-7 h-7" />
                    </span>
                  ) : (
                    <span className="text-slate-500 text-xs font-bold uppercase flex items-center gap-1">
                      <span>OFF</span>
                      <ToggleLeft className="w-7 h-7" />
                    </span>
                  )}
                </button>
              </div>

              {state.isCurveEnabled && (
                <div className="space-y-2 pt-1">
                  <div className="flex justify-between text-[11px] font-mono text-slate-400">
                    <span>Inward / Outward Arch Depth</span>
                    <span className="text-yellow-400 font-bold">{state.curveStrength} pt</span>
                  </div>
                  <input
                    id="slider-curve-strength"
                    type="range"
                    min="-50"
                    max="50"
                    value={state.curveStrength}
                    onChange={(e) => updateState('curveStrength', Number(e.target.value))}
                    className="w-full accent-yellow-400 bg-slate-950 h-1 rounded pointer-events-auto"
                  />
                </div>
              )}
            </div>

            {/* Sponsor Style Selection */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded bg-[#004b87] border border-[#ffd700]"></span>
                    <span>Franchise Sponsors Overlay</span>
                  </h4>
                  <p className="text-[10px] text-slate-400">Injects official sponsors like DHL / SLICE into vectors</p>
                </div>
                
                <button
                  type="button"
                  id="toggle-sponsors-btn"
                  onClick={() => updateState('hasSponsors', !state.hasSponsors)}
                  className="outline-none"
                >
                  {state.hasSponsors ? (
                    <ToggleRight className="w-7 h-7 text-yellow-500" />
                  ) : (
                    <ToggleLeft className="w-7 h-7 text-slate-500" />
                  )}
                </button>
              </div>

              {state.hasSponsors && (
                <div className="space-y-2 pt-1 border-t border-white/5">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Sponsor Color Style
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {([
                      { id: 'gold', label: 'Gold Metallic' },
                      { id: 'white', label: 'Solid White' },
                      { id: 'original', label: 'Mixed Original' }
                    ] as const).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        id={`sponsor-style-${s.id}`}
                        onClick={() => updateState('sponsorStyle', s.id)}
                        className={`py-1.5 px-2 text-[10px] font-semibold rounded-lg border text-center transition-all ${
                          state.sponsorStyle === s.id
                            ? 'bg-amber-400 border-amber-500 text-slate-900 font-bold'
                            : 'bg-slate-950 border-white/5 text-slate-400 hover:text-white'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 2: COLORS & STYLE ==================== */}
        {activeTab === 'style' && (
          <div className="space-y-5 animate-fadeIn">
            
            {/* Quick Presets section */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold text-[#ffd700] uppercase tracking-widest">
                  Match Day Presets
                </label>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-400/25 uppercase tracking-wider">
                  Official MI
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {COLOR_PRESETS.map((preset, index) => (
                  <button
                    key={index}
                    type="button"
                    id={`preset-${index}`}
                    onClick={() => handleApplyPreset(preset)}
                    className="p-2.5 rounded-xl border border-white/5 bg-slate-950/60 hover:bg-slate-900 transition-all flex items-center justify-between text-left group"
                  >
                    <div>
                      <span className="block text-xs font-bold text-white group-hover:text-[#ffd700] transition-colors">
                        {preset.name}
                      </span>
                      <span className="block text-[9px] text-slate-500 font-mono mt-0.5">
                        {preset.primary} | {preset.accent}
                      </span>
                    </div>
                    
                    <div className="flex gap-1 items-center">
                      <span className="w-3.5 h-3.5 rounded-full border border-white/20 block" style={{ backgroundColor: preset.primary }}></span>
                      <span className="w-3.5 h-3.5 rounded-full border border-white/20 block" style={{ backgroundColor: preset.accent }}></span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Color Pickers */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4">
              <span className="block text-xs font-bold text-white uppercase tracking-wider">
                Custom Color Adjustments
              </span>
              
              <div className="grid grid-cols-2 gap-4">
                {/* 1. Base color picker */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                    Jersey Base color
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="color-picker-base"
                      type="color"
                      value={state.baseColor}
                      onChange={(e) => updateState('baseColor', e.target.value)}
                      className="w-8 h-8 rounded border border-white/10 overflow-hidden cursor-pointer bg-transparent"
                    />
                    <input
                      id="color-hex-base"
                      type="text"
                      value={state.baseColor}
                      onChange={(e) => updateState('baseColor', e.target.value)}
                      className="flex-1 bg-slate-950 border border-white/10 rounded-lg px-2 text-xs font-mono text-slate-300 outline-none uppercase"
                    />
                  </div>
                </div>

                {/* 2. Accent gold picker */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                    Accents & Patterns
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="color-picker-accent"
                      type="color"
                      value={state.accentColor}
                      onChange={(e) => updateState('accentColor', e.target.value)}
                      className="w-8 h-8 rounded border border-white/10 overflow-hidden cursor-pointer bg-transparent"
                    />
                    <input
                      id="color-hex-accent"
                      type="text"
                      value={state.accentColor}
                      onChange={(e) => updateState('accentColor', e.target.value)}
                      className="flex-1 bg-slate-950 border border-white/10 rounded-lg px-2 text-xs font-mono text-slate-300 outline-none uppercase"
                    />
                  </div>
                </div>

                {/* 3. Collar trim piping color */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                    Collar piping
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="color-picker-trim"
                      type="color"
                      value={state.trimColor}
                      onChange={(e) => updateState('trimColor', e.target.value)}
                      className="w-8 h-8 rounded border border-white/10 overflow-hidden cursor-pointer bg-transparent"
                    />
                    <input
                      id="color-hex-trim"
                      type="text"
                      value={state.trimColor}
                      onChange={(e) => updateState('trimColor', e.target.value)}
                      className="flex-1 bg-slate-950 border border-white/10 rounded-lg px-2 text-xs font-mono text-slate-300 outline-none uppercase"
                    />
                  </div>
                </div>

                {/* 4. Text color picker */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                    Text / Font Fill
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="color-picker-text"
                      type="color"
                      value={state.textColor}
                      onChange={(e) => updateState('textColor', e.target.value)}
                      className="w-8 h-8 rounded border border-white/10 overflow-hidden cursor-pointer bg-transparent"
                    />
                    <input
                      id="color-hex-text"
                      type="text"
                      value={state.textColor}
                      onChange={(e) => updateState('textColor', e.target.value)}
                      className="flex-1 bg-slate-950 border border-white/10 rounded-lg px-2 text-xs font-mono text-slate-300 outline-none uppercase"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Pattern Overlays */}
            <div>
              <label className="block text-xs font-semibold text-[#ffd700] uppercase tracking-widest mb-1.5">
                Kit Background Geometry Patterns
              </label>
              <div className="space-y-2">
                {PATTERNS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    id={`pattern-select-${p.id}`}
                    onClick={() => updateState('pattern', p.id)}
                    className={`w-full p-2.5 rounded-xl border text-left flex items-center gap-3 transition-all ${
                      state.pattern === p.id
                        ? 'bg-slate-900 border-amber-500 text-white'
                        : 'bg-slate-950 border-white/5 text-slate-400 hover:bg-slate-900 hover:text-white'
                    }`}
                  >
                    <span 
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        state.pattern === p.id ? 'border-yellow-400 bg-yellow-400/40' : 'border-slate-700'
                      }`}
                    >
                      {state.pattern === p.id && <span className="w-1.5 h-1.5 bg-slate-950 rounded-full"></span>}
                    </span>
                    <div>
                      <span className="block text-xs font-bold leading-none">{p.name}</span>
                      <span className="block text-[9px] text-slate-500 font-mono mt-1 uppercase">{p.description}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Pattern Opacity Control */}
            {state.pattern !== 'none' && (
              <div className="px-1 space-y-2">
                <div className="flex justify-between text-xs font-mono text-slate-400">
                  <span>Pattern Overlay Opacity</span>
                  <span className="text-yellow-400 font-bold">{Math.round(state.patternOpacity * 100)}%</span>
                </div>
                <input
                  id="slider-pattern-opacity"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={state.patternOpacity}
                  onChange={(e) => updateState('patternOpacity', Number(e.target.value))}
                  className="w-full accent-yellow-400 bg-slate-950 h-1 rounded pointer-events-auto"
                />
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 3: DIMENSIONS & SLIDERS ==================== */}
        {activeTab === 'layout' && (
          <div className="space-y-5 animate-fadeIn">
            
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex gap-2.5 items-start">
              <Sliders className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
              <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                Fine-tune lettering sizes, vertical spacing, and outline boundaries. These controls reflect in real-time onto the HTML5 Canvas coordinate formulas.
              </p>
            </div>

            {/* Nameplate configuration */}
            <div className="space-y-4">
              <span className="block text-xs font-bold text-[#ffd700] uppercase tracking-wider border-b border-white/5 pb-1">
                Nameplate Details
              </span>

              {/* Name Size Slider */}
              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                  <span>Name Font Size</span>
                  <span className="text-yellow-400 font-bold">{state.nameSize} px</span>
                </div>
                <input
                  id="slider-name-size"
                  type="range"
                  min="24"
                  max="60"
                  value={state.nameSize}
                  onChange={(e) => updateState('nameSize', Number(e.target.value))}
                  className="w-full accent-yellow-400 bg-slate-950 h-1.5 rounded cursor-pointer"
                />
              </div>

              {/* Name Y Placement Offset */}
              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                  <span>Name Vertical Height (Y-Axis)</span>
                  <span className="text-yellow-400 font-bold">{state.nameYOffset}% of fabric</span>
                </div>
                <input
                  id="slider-name-y"
                  type="range"
                  min="24"
                  max="44"
                  value={state.nameYOffset}
                  onChange={(e) => updateState('nameYOffset', Number(e.target.value))}
                  className="w-full accent-yellow-400 bg-slate-950 h-1.5 rounded cursor-pointer"
                />
              </div>
            </div>

            {/* Number configurations */}
            <div className="space-y-4 pt-2">
              <span className="block text-xs font-bold text-[#ffd700] uppercase tracking-wider border-b border-white/5 pb-1">
                Jersey Big Numbers
              </span>

              {/* Number size slider */}
              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                  <span>Number Font Size</span>
                  <span className="text-yellow-400 font-bold">{state.numberSize} px</span>
                </div>
                <input
                  id="slider-number-size"
                  type="range"
                  min="110"
                  max="220"
                  value={state.numberSize}
                  onChange={(e) => updateState('numberSize', Number(e.target.value))}
                  className="w-full accent-yellow-400 bg-slate-950 h-1.5 rounded cursor-pointer"
                />
              </div>

              {/* Number Y Offset slider */}
              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                  <span>Number Vertical Placement (Y-Axis)</span>
                  <span className="text-yellow-400 font-bold">{state.numberYOffset}% of fabric</span>
                </div>
                <input
                  id="slider-number-y"
                  type="range"
                  min="45"
                  max="65"
                  value={state.numberYOffset}
                  onChange={(e) => updateState('numberYOffset', Number(e.target.value))}
                  className="w-full accent-yellow-400 bg-slate-950 h-1.5 rounded cursor-pointer"
                />
              </div>
            </div>

            {/* Font outlines / strokes */}
            <div className="space-y-4 pt-2">
              <span className="block text-xs font-bold text-[#ffd700] uppercase tracking-wider border-b border-white/5 pb-1">
                Outlines and Stitch Shadows
              </span>

              {/* Outer Stroke Outline Depth */}
              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                  <span>Dual Outline Thickness</span>
                  <span className="text-yellow-400 font-bold">{state.textStrokeWidth} px</span>
                </div>
                <input
                  id="slider-text-stroke"
                  type="range"
                  min="0"
                  max="12"
                  value={state.textStrokeWidth}
                  onChange={(e) => updateState('textStrokeWidth', Number(e.target.value))}
                  className="w-full accent-yellow-400 bg-slate-950 h-1.5 rounded cursor-pointer"
                />
              </div>

              {/* Text outline color picker */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-widest mb-1.5">
                  Dual Outline Color
                </label>
                <div className="flex gap-2">
                  <input
                    id="color-picker-stroke"
                    type="color"
                    value={state.textStrokeColor}
                    onChange={(e) => updateState('textStrokeColor', e.target.value)}
                    className="w-8 h-8 rounded border border-white/10 overflow-hidden cursor-pointer bg-transparent"
                  />
                  <input
                    id="color-hex-stroke"
                    type="text"
                    value={state.textStrokeColor}
                    onChange={(e) => updateState('textStrokeColor', e.target.value)}
                    className="flex-1 bg-slate-950 border border-white/10 rounded-lg px-2 text-xs font-mono text-slate-300 outline-none uppercase"
                  />
                </div>
              </div>

              {/* Fabric folding shadows layer toggle */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/80 border border-white/5">
                <div>
                  <span className="block text-xs font-bold text-white uppercase tracking-wider">
                    Realistic Apparel Folds
                  </span>
                  <span className="block text-[9px] text-slate-500 uppercase">Simulates linear compositing wrinkle layers</span>
                </div>
                
                <button
                  type="button"
                  id="toggle-shadows-btn"
                  onClick={() => updateState('showShadows', !state.showShadows)}
                  className="outline-none"
                >
                  {state.showShadows ? (
                    <span className="text-green-400 text-xs font-bold uppercase flex items-center gap-1">
                      <span>Shadows ON</span>
                      <ToggleRight className="w-7 h-7 text-green-400" />
                    </span>
                  ) : (
                    <span className="text-slate-500 text-xs font-bold uppercase flex items-center gap-1">
                      <span>Shadows OFF</span>
                      <ToggleLeft className="w-7 h-7 text-slate-500" />
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* LOWER FOOTER ACTION BAR */}
      <div className="px-5 py-4 bg-slate-950 border-t border-white/5 flex items-center justify-between shrink-0">
        <div className="text-[10px] text-slate-500 font-medium">
           मुंबई इंडियन्स क्रिकेट क्लब
        </div>
        
        <button
          type="button"
          id="reset-dashboard-btn"
          onClick={handleResetToDefaults}
          className="flex items-center gap-1 px-3 py-1.5 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-white/5 hover:border-slate-800 border border-transparent transition-all active:scale-95 uppercase font-semibold font-mono"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>
    </div>
  );
};
