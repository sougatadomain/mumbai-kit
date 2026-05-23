import React, { useState, useRef, useEffect } from 'react';
import { JerseyState } from './types';
import { JerseyCanvas, JerseyCanvasRef } from './components/JerseyCanvas';
import { ControlPanel } from './components/ControlPanel';
import { StadiumPreview } from './components/StadiumPreview';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FolderTree, Share2, Award, Zap, Palette, Info, HelpCircle, 
  Github, Layers, Code, Play, CheckCircle2, Trophy, Star
} from 'lucide-react';

export default function App() {
  const [jerseyState, setJerseyState] = useState<JerseyState>({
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

  const [canvasDataUrl, setCanvasDataUrl] = useState<string>('');
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [showArchDetails, setShowArchDetails] = useState<boolean>(true);
  const canvasRef = useRef<JerseyCanvasRef>(null);

  const handleDownload = () => {
    if (canvasRef.current) {
      canvasRef.current.download();
    }
  };

  const handleShareMockup = () => {
    // Write dynamic configuration status into clipboard as a mock share code
    const mockCode = `MI-KIT-${jerseyState.playerName.toUpperCase()}-${jerseyState.playerNumber}-${jerseyState.view}`;
    navigator.clipboard.writeText(mockCode);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  // Keep background matching the jersey primary selection dynamically
  useEffect(() => {
    document.title = `${jerseyState.playerName || 'Player'} #${jerseyState.playerNumber || '00'} | Mumbai Indians kit Customizer`;
  }, [jerseyState.playerName, jerseyState.playerNumber]);

  return (
    <div className="min-h-screen bg-[#020813] text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-900 relative pb-16 overflow-x-hidden">
      
      {/* ----------------------------------------------------
          AMBIENT BACKGROUND LUMINESCENCE (GLOW LIGHTS)
          ---------------------------------------------------- */}
      <div className="absolute top-0 left-0 w-full h-[600px] pointer-events-none overflow-hidden z-0">
        <div className="absolute w-[600px] h-[300px] rounded-full bg-blue-600/10 blur-[140px] top-[-50px] left-[-100px] animate-pulse"></div>
        <div className="absolute w-[500px] h-[300px] rounded-full bg-amber-500/5 blur-[120px] top-[-50px] right-[-100px]"></div>
      </div>

      {/* ----------------------------------------------------
          HEADER BAR: Sleek T20 Franchise Branding
          ---------------------------------------------------- */}
      <header id="app-header" className="w-full border-b border-white/5 bg-slate-950/65 backdrop-blur-md relative z-40 shrink-0 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Slogan */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center">
              {/* Outer rotating neon crest */}
              <div className="absolute w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-amber-500 animate-spin-slow opacity-80 blur-[2px]"></div>
              <div className="relative w-10 h-10 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-center font-bold text-yellow-400 font-tech shadow-lg z-10 text-lg">
                MI
              </div>
            </div>
            
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-black tracking-widest text-white uppercase font-tech">
                  Mumbai Indians
                </h1>
                <span className="text-[9px] font-black font-mono tracking-widest px-1.5 py-0.5 rounded bg-amber-500 text-slate-950">
                  BUILDER v2.4
                </span>
              </div>
              <p className="text-[10px] md:text-xs text-slate-400 font-medium">
                Dynamic 2D Canvas Cricket customization Playground
              </p>
            </div>
          </div>

          {/* Social Links & Sharing */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={handleShareMockup}
              className="px-4 py-2 text-xs font-bold rounded-xl border border-white/10 hover:border-amber-500/30 bg-white/[0.02] hover:bg-white/[0.06] text-slate-300 hover:text-white transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{isCopied ? 'Code Copied!' : 'Copy Kit Code'}</span>
            </button>
            <a 
              href="#stadium-preview-root" 
              className="px-4 py-2 text-xs font-bold rounded-xl bg-[#004b87] hover:bg-[#005c9e] text-yellow-300 hover:text-yellow-200 shadow-md flex items-center gap-2 active:scale-95 transition-all"
            >
              <Award className="w-3.5 h-3.5" />
              <span>View Roster Card</span>
            </a>
          </div>
        </div>
      </header>

      {/* ----------------------------------------------------
          MAIN SCREEN CONTAINER
          ---------------------------------------------------- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 relative z-20 space-y-8">
        
        {/* Welcome Pitch Board banner */}
        <div className="rounded-3xl border border-white/[0.04] p-6 relative overflow-hidden bg-gradient-to-r from-blue-950/40 via-slate-950/40 to-slate-950/40 backdrop-blur-md">
          <div className="absolute top-0 right-[-100px] w-80 h-80 bg-[#ffd700]/5 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-yellow-500/10 border border-yellow-500/20 text-yellow-400">
                <Star className="w-3 h-3 fill-yellow-400" />
                Senior Front-End Engineering Portfolio Showcase
              </span>
              <h2 className="text-xl md:text-3xl font-black text-white uppercase tracking-tight font-tech">
                Next-Gen Cricket Customizer
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                This utility leverages the <strong>HTML5 Canvas API</strong> and <strong>Varia-DPI Vector formula coordinates</strong> to draw high-resolution cricket jerseys with exact geometry patterns. All rendering, fabric wrinkling, name arcs, and sponsor brand plates are computed in real-time inside the browser, allowing zero-latency static downloads.
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <div className="px-4 py-3 rounded-2xl bg-black/40 border border-white/5 text-center min-w-[70px]">
                <span className="block text-lg font-black text-yellow-400 font-tech">100%</span>
                <span className="text-[9px] text-slate-500 font-mono uppercase">Offline Safe</span>
              </div>
              <div className="px-4 py-3 rounded-2xl bg-black/40 border border-white/5 text-center min-w-[70px]">
                <span className="block text-lg font-black text-sky-400 font-tech">2D</span>
                <span className="text-[9px] text-slate-500 font-mono uppercase">Apparel Paths</span>
              </div>
            </div>
          </div>
        </div>

        {/* ----------------------------------------------------
            TWO COLUMN SPLIT WORKSPACE
            ---------------------------------------------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* THE CANVAS CONTAINER PANEL (Left 5 cols on lg screens) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <JerseyCanvas 
              ref={canvasRef}
              state={jerseyState} 
              onDownloadReady={setCanvasDataUrl}
            />
          </div>

          {/* THE CONTROLS DASHBOARD (Right 7 cols on lg screens) */}
          <div className="lg:col-span-7 h-[680px]">
            <ControlPanel 
              state={jerseyState} 
              onChange={setJerseyState} 
            />
          </div>

        </div>

        {/* ----------------------------------------------------
            PORTFOLIO HIGHLIGHT: COLLECTIBLE TRADING CARD & SQUAD GENERATOR
            ---------------------------------------------------- */}
        <StadiumPreview 
          jerseyState={jerseyState} 
          canvasDataUrl={canvasDataUrl} 
        />

        {/* ----------------------------------------------------
            PORTFOLIO TECH SPEC: Ideal Folder Architecture & Details
            ---------------------------------------------------- */}
        <div id="technical-spec-root" className="rounded-3xl glass-panel p-6 border border-white/5 shadow-2xl relative overflow-hidden">
          
          <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-sky-500/10 border border-sky-500/25">
                <Code className="w-5 h-5 text-sky-400" />
              </div>
              <div>
                <h3 className="text-md sm:text-lg font-bold text-white uppercase tracking-widest font-tech">
                  Senior Front-end Architecture Spec
                </h3>
                <p className="text-xs text-slate-400">
                  Clean modular structure design of this high-performance sports apparel applet.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowArchDetails(!showArchDetails)}
              className="text-xs font-semibold px-3.5 py-1.5 rounded-xl border border-white/10 hover:bg-white/5 text-slate-300 transition-all font-mono"
            >
              {showArchDetails ? 'HIDE SPEC' : 'SHOW SPEC'}
            </button>
          </div>

          <AnimatePresence>
            {showArchDetails && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2">
                  
                  {/* DIRECTORY GRAPHIC PANEL */}
                  <div className="md:col-span-5 p-4 rounded-2xl bg-slate-950 border border-white/5 font-mono text-[11px] sm:text-xs text-slate-300 space-y-1.5 leading-relaxed overflow-x-auto select-all">
                    <p className="text-yellow-400 font-bold mb-3 flex items-center gap-1 text-[11px] uppercase tracking-wider">
                      <FolderTree className="w-3.5 h-3.5" />
                      <span>Recommended Folder Tree</span>
                    </p>
                    <p className="text-[#ffd700]">mumbai-indians-sports-builder/</p>
                    <p>├── <span className="text-purple-400">public/</span> <span className="text-slate-600 font-sans"># Fallbacks, vectors & logos if needed</span></p>
                    <p>├── <span className="text-purple-400">src/</span></p>
                    <p>│   ├── <span className="text-purple-400">components/</span> <span className="text-slate-600 font-sans"># Pure UI units</span></p>
                    <p>│   │   ├── <span className="text-[#a6e22e]">JerseyCanvas.tsx</span> <span className="text-slate-500 font-sans"># Mathematical canvas engine</span></p>
                    <p>│   │   ├── <span className="text-[#a6e22e]">ControlPanel.tsx</span> <span className="text-slate-500 font-sans"># Glassmorphism inputs</span></p>
                    <p>│   │   └── <span className="text-[#a6e22e]">StadiumPreview.tsx</span> <span className="text-slate-500 font-sans"># Collectible card stat manager</span></p>
                    <p>│   ├── <span className="text-purple-400">types/</span></p>
                    <p>│   │   └── <span className="text-[#a6e22e]">index.ts</span> <span className="text-slate-500 font-sans"># Application state enums</span></p>
                    <p>│   ├── <span className="text-[#a6e22e]">App.tsx</span> <span className="text-slate-500 font-sans"># Core layout manager</span></p>
                    <p>│   ├── <span className="text-[#66d9ef]">index.css</span> <span className="text-slate-500 font-sans"># Tailwind imports + font loaders</span></p>
                    <p>│   └── <span className="text-[#a6e22e]">main.tsx</span> <span className="text-slate-500 font-sans"># Applet compiler entry-point</span></p>
                    <p>├── <span className="text-sky-400">package.json</span> <span className="text-slate-600 font-sans"># Configuration manifests</span></p>
                    <p>├── <span className="text-sky-400">vite.config.ts</span> <span className="text-slate-600 font-sans"># Fast build pipelines</span></p>
                    <p>└── <span className="text-sky-400">index.html</span> <span className="text-slate-600 font-sans"># Static entry envelope</span></p>
                  </div>

                  {/* HIGH ARCHITECTURAL DISCIPLINE EXPLANATION */}
                  <div className="md:col-span-7 space-y-4 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    <p>
                      An ideal portfolio architecture demands highly partitioned separation of concerns, ensuring high layout performance during immediate slider updates:
                    </p>
                    
                    <ul className="space-y-3 pl-1.5 pt-1">
                      <li className="flex gap-2.5 items-start">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>
                          <strong>Vector Rendering vs Bitmaps:</strong> Drawing complex geometries (e.g. Sleeves, Collar ribbing, Rib side stitch lines) programmatically inside the Canvas ensures that letters, numbers, and stripes scale perfectly without anti-aliased blurring.
                        </span>
                      </li>
                      <li className="flex gap-2.5 items-start">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>
                          <strong>Responsive Ref canvas sizes:</strong> The Canvas is configured in solid 800x900 pixels for HD PNG exports, while styled with responsive fluid properties CSS matching the layout container. This completely eliminates resizing lag.
                        </span>
                      </li>
                      <li className="flex gap-2.5 items-start">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>
                          <strong>CORS-Bypass Architecture:</strong> Because no external bitmap images are fetched across external URLs, the canvas is never tarnished as <em>dirty/infected</em>. This allows immediate export triggers with zero security blockage.
                        </span>
                      </li>
                    </ul>
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </main>

      {/* ----------------------------------------------------
          GLOBAL ATHLETIC FOOTER
          ---------------------------------------------------- */}
      <footer className="w-full mt-12 py-10 border-t border-white/5 relative z-10 bg-slate-950/40 text-center">
        <div className="max-w-7xl mx-auto px-4 text-slate-500 font-medium text-xs space-y-3">
          <p className="tracking-widest uppercase">
            MUMBAI INDIANS SPORTS DIGITAL LABORATORY
          </p>
          <div className="flex items-center justify-center gap-4 text-[11px] font-mono">
            <span>🏟️ PALESTRA INDIA</span>
            <span>⚡ POWERED BY REACT 19 & CANVAS API</span>
            <span>🏏 CRICKET CLUBS ASSOCIATE</span>
          </div>
          <p className="text-[10px] text-slate-600 max-w-md mx-auto">
            This cricket sports design hub is a static interactive concept constructed solely for front-end programming displays. All trademark and franchise references belong to the Mumbai Indians IPL cricket club.
          </p>
        </div>
      </footer>
    </div>
  );
}
