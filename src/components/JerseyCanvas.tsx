import React, { useRef, useEffect, useImperativeHandle, forwardRef, useState } from 'react';
import { JerseyState } from '../types';
import { Shirt, HelpCircle, Download, RefreshCw, ZoomIn, Info } from 'lucide-react';

interface JerseyCanvasProps {
  state: JerseyState;
  onDownloadReady?: (url: string) => void;
}

export interface JerseyCanvasRef {
  download: () => void;
  getCanvasDataUrl: () => string;
}

export const JerseyCanvas = forwardRef<JerseyCanvasRef, JerseyCanvasProps>(
  ({ state, onDownloadReady }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isRendering, setIsRendering] = useState(false);

    // High definition internal sizing
    const WIDTH = 800;
    const HEIGHT = 900;

    // Expose download actions to parent
    useImperativeHandle(ref, () => ({
      download: () => {
        handleDownload();
      },
      getCanvasDataUrl: () => {
        if (!canvasRef.current) return '';
        return canvasRef.current.toDataURL('image/png');
      }
    }));

    useEffect(() => {
      renderJersey();
    }, [state]);

    const handleDownload = () => {
      if (!canvasRef.current) return;
      const dataUrl = canvasRef.current.toDataURL('image/png');
      const link = document.createElement('a');
      const safeName = (state.playerName || 'PLAYER').trim().toUpperCase().replace(/\s+/g, '_');
      const jNum = state.playerNumber || '00';
      link.download = `MI_Jersey_${safeName}_${jNum}_${state.view}.png`;
      link.href = dataUrl;
      link.click();
    };

    const drawJerseySilhouette = (ctx: CanvasRenderingContext2D) => {
      ctx.beginPath();
      
      // Neck Collar Start Points
      ctx.moveTo(330, 160); // Neck left
      
      // Neck loop (Collar rib)
      ctx.quadraticCurveTo(400, 215, 470, 160); // Neck right
      
      // Right Shoulder slope
      ctx.lineTo(590, 180);
      
      // Right Sleeve outer edge
      ctx.lineTo(670, 260); // Sleeve sleeve-top
      ctx.lineTo(625, 340); // Sleeve sleeve-bottom opening
      
      // Right Sleeve cuff/inlet seam joining body
      ctx.lineTo(550, 290); // Seam neck-sleeve
      ctx.lineTo(530, 340); // Armpit right
      
      // Right side torso (athletic taper)
      ctx.quadraticCurveTo(510, 560, 525, 800); // Back down to hem right
      
      // Bottom Hem
      ctx.quadraticCurveTo(400, 815, 275, 800); // Bottom hem center dip to left bottom
      
      // Left side torso (athletic taper)
      ctx.quadraticCurveTo(290, 560, 270, 340); // Up to armpit left
      
      // Left Sleeve cuff/inlet seam joining body
      ctx.lineTo(250, 290); 
      ctx.lineTo(175, 340); // Sleeve sleeve-bottom opening
      ctx.lineTo(130, 260); // Sleeve sleeve-top
      
      // Left Shoulder slope
      ctx.lineTo(210, 180);
      
      // Back to Neck left
      ctx.closePath();
    };

    const drawSleevesSeparately = (ctx: CanvasRenderingContext2D, isLeft: boolean) => {
      ctx.beginPath();
      if (isLeft) {
        ctx.moveTo(210, 180); // Shoulder left
        ctx.lineTo(130, 260); // Sleeve outer top
        ctx.lineTo(175, 340); // Sleeve outer bottom
        ctx.lineTo(250, 290); // Inner arm
        ctx.closePath();
      } else {
        ctx.moveTo(590, 180); // Shoulder right
        ctx.lineTo(670, 260); // Sleeve outer top
        ctx.lineTo(625, 340); // Sleeve outer bottom
        ctx.lineTo(550, 290); // Inner arm
        ctx.closePath();
      }
    };

    const renderJersey = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      setIsRendering(true);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Clear Canvas
      ctx.clearRect(0, 0, WIDTH, HEIGHT);

      // 1. Draw a elegant grid-blueprint sport background inside the canvas itself if desired,
      // creating an attractive stadium card context.
      const bgGrad = ctx.createRadialGradient(WIDTH / 2, HEIGHT / 2, 50, WIDTH / 2, HEIGHT / 2, 700);
      bgGrad.addColorStop(0, '#0a192f');
      bgGrad.addColorStop(0.5, '#040d1a');
      bgGrad.addColorStop(1, '#01050e');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Grid Overlay Back-Panel
      ctx.strokeStyle = 'rgba(0, 82, 162, 0.15)';
      ctx.lineWidth = 1.5;
      const gridSize = 40;
      for (let x = 0; x < WIDTH; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, HEIGHT);
        ctx.stroke();
      }
      for (let y = 0; y < HEIGHT; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(WIDTH, y);
        ctx.stroke();
      }

      // Draw subtle neon grid circles in background
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.04)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(WIDTH / 2, HEIGHT / 2, 280, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(WIDTH / 2, HEIGHT / 2, 400, 0, Math.PI * 2);
      ctx.stroke();

      // Draw a subtle "MI PREMIUM KIT BUILDER" watermark in canvas margins
      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.font = '700 13px "Orbitron", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('MUMBAI INDIANS CUSTOM APPAREL', WIDTH / 2, 45);
      ctx.fillStyle = 'rgba(212, 175, 55, 0.15)';
      ctx.fillText('⚡ PERSONALIZED SPORT ENGINE', WIDTH / 2, 70);

      // ----------------------------------------------------
      // JERSEY PRIMARY BASE RENDER inside standard clipping path
      // ----------------------------------------------------
      ctx.save();
      
      // Apply shadow for full 3D silhouette elevation
      ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
      ctx.shadowBlur = 40;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 15;
      
      // Draw path and fill base jersey color first
      drawJerseySilhouette(ctx);
      ctx.fillStyle = state.baseColor;
      ctx.fill();
      
      // Reset shadows for overlay layers
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Enable Clip
      ctx.clip();

      // Base shading gradient (gives depth to the athletic shape, light source from high-center)
      const lightGrad = ctx.createRadialGradient(WIDTH / 2, 250, 10, WIDTH / 2, 400, 600);
      lightGrad.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
      lightGrad.addColorStop(0.4, 'rgba(0, 0, 0, 0.1)');
      lightGrad.addColorStop(1, 'rgba(0, 0, 0, 0.5)');
      ctx.fillStyle = lightGrad;
      drawJerseySilhouette(ctx);
      ctx.fill();

      // Stitching seams on the ribs (side panels)
      ctx.beginPath();
      ctx.moveTo(270, 340);
      ctx.quadraticCurveTo(290, 560, 275, 800);
      ctx.moveTo(530, 340);
      ctx.quadraticCurveTo(510, 560, 525, 800);
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // ----------------------------------------------------
      // SLEEVE TRIM LAYERS
      // ----------------------------------------------------
      const drawSleeveTrim = (isLeft: boolean) => {
        ctx.save();
        ctx.beginPath();
        if (isLeft) {
          ctx.moveTo(130, 260); // top corner
          ctx.lineTo(145, 245); // slight inset
          ctx.lineTo(190, 325); // bottom inset
          ctx.lineTo(175, 340); // bottom edge
        } else {
          ctx.moveTo(670, 260); // top corner
          ctx.lineTo(655, 245); // slight inset
          ctx.lineTo(610, 325); // bottom inset
          ctx.lineTo(625, 340); // bottom edge
        }
        ctx.closePath();
        ctx.fillStyle = state.accentColor;
        ctx.fill();

        // Stitch line inside trim
        ctx.strokeStyle = 'rgba(255,255,255,0.4)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.restore();
      };
      
      drawSleeveTrim(true);
      drawSleeveTrim(false);

      // ----------------------------------------------------
      // PATTERN OVERLAYS (Mumbai Indians Athletic Vibe)
      // ----------------------------------------------------
      ctx.save();
      ctx.globalAlpha = state.patternOpacity;

      if (state.pattern === 'classic-mi') {
        // 1. Signature MI golden energy shoulder-sleeves piping
        ctx.fillStyle = state.accentColor;
        
        // Left shoulder triple stripe
        ctx.beginPath();
        ctx.moveTo(210, 180);
        ctx.lineTo(135, 255);
        ctx.lineTo(145, 265);
        ctx.lineTo(220, 190);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(225, 185);
        ctx.lineTo(155, 275);
        ctx.lineTo(162, 282);
        ctx.lineTo(232, 192);
        ctx.closePath();
        ctx.fill();

        // Right shoulder triple stripe
        ctx.beginPath();
        ctx.moveTo(590, 180);
        ctx.lineTo(665, 255);
        ctx.lineTo(655, 265);
        ctx.lineTo(580, 190);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(575, 185);
        ctx.lineTo(645, 275);
        ctx.lineTo(638, 282);
        ctx.lineTo(568, 192);
        ctx.closePath();
        ctx.fill();

        // Gold energy side-gradients (Flame panels)
        // Ribbon flames extending from bottom side upwards
        const flameGradL = ctx.createLinearGradient(200, 800, 350, 400);
        flameGradL.addColorStop(0, state.accentColor);
        flameGradL.addColorStop(1, 'transparent');
        ctx.fillStyle = flameGradL;
        
        ctx.beginPath();
        ctx.moveTo(275, 800);
        ctx.quadraticCurveTo(310, 600, 275, 450);
        ctx.lineTo(285, 450);
        ctx.quadraticCurveTo(325, 610, 295, 800);
        ctx.closePath();
        ctx.fill();

        const flameGradR = ctx.createLinearGradient(600, 800, 450, 400);
        flameGradR.addColorStop(0, state.accentColor);
        flameGradR.addColorStop(1, 'transparent');
        ctx.fillStyle = flameGradR;

        ctx.beginPath();
        ctx.moveTo(525, 800);
        ctx.quadraticCurveTo(490, 600, 525, 450);
        ctx.lineTo(515, 450);
        ctx.quadraticCurveTo(475, 610, 505, 800);
        ctx.closePath();
        ctx.fill();

      } else if (state.pattern === 'lightning-bolt') {
        // High voltage gold lightning slashes
        ctx.fillStyle = state.accentColor;
        ctx.shadowColor = state.accentColor;
        ctx.shadowBlur = 10;
        
        // Multi slashes
        const slashes = [
          { x1: 250, y1: 250, x2: 450, y2: 450, w: 25 },
          { x1: 420, y1: 420, x2: 300, y2: 550, w: 20 },
          { x1: 290, y1: 520, x2: 480, y2: 700, w: 30 },
          { x1: 400, y1: 200, x2: 550, y2: 350, w: 15 },
          { x1: 480, y1: 500, x2: 520, y2: 550, w: 12 }
        ];

        slashes.forEach(s => {
          ctx.beginPath();
          ctx.moveTo(s.x1, s.y1);
          ctx.lineTo(s.x2, s.y2);
          ctx.lineTo(s.x2 - 15, s.y2 + 5);
          ctx.lineTo(s.x1 - 15, s.y1 + 5);
          ctx.closePath();
          ctx.fill();
        });
      } else if (state.pattern === 'cyber-grid') {
        // Futuristic technological matrix lines
        ctx.strokeStyle = state.accentColor;
        ctx.lineWidth = 1.5;
        
        // Horizontal and diagonal grid overlay
        for (let i = 200; i < 800; i += 60) {
          ctx.beginPath();
          ctx.moveTo(200, i);
          ctx.lineTo(600, i + 80);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(600, i - 120);
          ctx.lineTo(200, i + 100);
          ctx.stroke();
        }

        // Cyber nodes
        ctx.fillStyle = state.accentColor;
        const nodes = [
          {x: 350, y: 320}, {x: 450, y: 380},
          {x: 310, y: 490}, {x: 480, y: 530},
          {x: 380, y: 620}, {x: 440, y: 680}
        ];
        nodes.forEach(node => {
          ctx.beginPath();
          ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (state.pattern === 'v-stripes') {
        // Powerful chevron stripes flowing downwards of V-neck
        ctx.fillStyle = state.accentColor;
        const stripePositions = [280, 360, 440, 520, 600];
        
        stripePositions.forEach((y, index) => {
          ctx.beginPath();
          ctx.moveTo(400, y);
          ctx.lineTo(250, y - 100);
          ctx.lineTo(250, y - 80);
          ctx.lineTo(400, y + 20);
          ctx.lineTo(550, y - 80);
          ctx.lineTo(550, y - 100);
          ctx.closePath();
          ctx.fill();
        });
      }
      
      ctx.restore();

      // ----------------------------------------------------
      // TRIMS & ACCENTS: COLLAR RIBBING (CRICKET NECK)
      // ----------------------------------------------------
      ctx.save();
      // Collar base layer
      ctx.beginPath();
      ctx.moveTo(330, 160);
      ctx.quadraticCurveTo(400, 215, 470, 160); // Neck curved
      ctx.lineTo(470, 175);
      // Dip down to create Cricket inner-triangle
      ctx.quadraticCurveTo(400, 235, 330, 175);
      ctx.closePath();
      ctx.fillStyle = state.trimColor;
      ctx.fill();

      // Golden V-Neck Inner Band
      ctx.beginPath();
      ctx.moveTo(330, 175);
      ctx.quadraticCurveTo(400, 235, 470, 175);
      ctx.lineTo(470, 185);
      ctx.quadraticCurveTo(400, 245, 330, 185);
      ctx.closePath();
      ctx.fillStyle = state.accentColor;
      ctx.fill();

      // V-Collar ribbing lines representing mesh fabric
      ctx.strokeStyle = 'rgba(0,0,0,0.2)';
      ctx.lineWidth = 2;
      for (let offset = -60; offset <= 60; offset += 6) {
        ctx.beginPath();
        ctx.moveTo(400 + offset, 200 + Math.abs(offset) * 0.1);
        ctx.lineTo(400 + offset, 218 + Math.abs(offset) * 0.1);
        ctx.stroke();
      }
      ctx.restore();

      // ----------------------------------------------------
      // FABRIC REALISTIC OVERLAY SHADOWS & WRINKLES (3D CLOTH EFFECT)
      // ----------------------------------------------------
      if (state.showShadows) {
        ctx.save();
        ctx.globalCompositeOperation = 'multiply';

        // 1. Draping fold shadows (using vertical translucent linear paths)
        const shadowGrads = [
          // Left side body contour
          { x1: 270, y1: 300, x2: 340, y2: 300, startCol: 'rgba(0,0,0,0.5)', endCol: 'rgba(0,0,0,0)' },
          // Right side body contour
          { x1: 530, y1: 300, x2: 460, y2: 300, startCol: 'rgba(0,0,0,0.5)', endCol: 'rgba(0,0,0,0)' },
          // Chest center shadow separation
          { x1: 360, y1: 250, x2: 400, y2: 250, startCol: 'rgba(0,0,0,0)', endCol: 'rgba(0,0,0,0.18)' },
          { x1: 440, y1: 250, x2: 400, y2: 250, startCol: 'rgba(0,0,0,0)', endCol: 'rgba(0,0,0,0.18)' }
        ];

        shadowGrads.forEach(sg => {
          const g = ctx.createLinearGradient(sg.x1, sg.y1, sg.x2, sg.y2);
          g.addColorStop(0, sg.startCol);
          g.addColorStop(1, sg.endCol);
          ctx.fillStyle = g;
          ctx.fillRect(Math.min(sg.x1, sg.x2), 150, Math.abs(sg.x2 - sg.x1) * 3, 670);
        });

        // 2. Realistic curved stomach fabric wrinkles/creases
        const wrinkles = [
          { cx: 400, cy: 450, rX: 180, rY: 15, w: 8, alpha: 0.14 },
          { cx: 400, cy: 560, rX: 160, rY: 12, w: 10, alpha: 0.18 },
          { cx: 390, cy: 680, rX: 140, rY: 9, w: 6, alpha: 0.12 },
          { cx: 410, cy: 740, rX: 130, rY: 14, w: 7, alpha: 0.15 }
        ];

        wrinkles.forEach(w => {
          ctx.beginPath();
          ctx.ellipse(w.cx, w.cy, w.rX, w.rY, 0.08, 0, Math.PI, false);
          ctx.strokeStyle = `rgba(0, 0, 0, ${w.alpha})`;
          ctx.lineWidth = w.w;
          ctx.filter = 'blur(4px)';
          ctx.stroke();
          
          ctx.beginPath();
          ctx.ellipse(w.cx, w.cy - 12, w.rX, w.rY, 0.08, 0, Math.PI, false);
          ctx.strokeStyle = `rgba(255, 255, 255, ${w.alpha * 0.4})`;
          ctx.lineWidth = w.w / 2;
          ctx.filter = 'blur(3px)';
          ctx.stroke();
        });

        // Reset filter
        ctx.filter = 'none';
        ctx.restore();
      }

      // Restore clipping context to allow overlay tags/sponsors
      ctx.restore();

      // Draw subtle sewing-stitch lines on outer neck seam
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 5]);
      drawJerseySilhouette(ctx);
      ctx.stroke();
      ctx.restore();

      // ----------------------------------------------------
      // PERSOLANIZED TEXT & BRANDING (CRITICAL GRAPHICS LAYER)
      // ----------------------------------------------------
      ctx.save();

      // Setup colors in styled theme helper
      const textFill = state.textColor;
      const strokeFill = state.textStrokeColor;
      const strokeW = state.textStrokeWidth;

      if (state.view === 'back') {
        // --- RENDERING BACK VIEW: CUSTOM NAME & BIG NUMBER ---
        
        // 1. BACK TOP SPONSOR
        if (state.hasSponsors) {
          ctx.fillStyle = state.sponsorStyle === 'gold' ? state.accentColor : '#ffffff';
          ctx.font = '900 18px "Orbitron", sans-serif';
          ctx.textAlign = 'center';
          ctx.letterSpacing = '6px';
          ctx.fillText('DHL', WIDTH / 2, 225);
          
          ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
          ctx.font = '700 8px "Orbitron", sans-serif';
          ctx.letterSpacing = '1px';
          ctx.fillText('OFFICIAL PARTNER', WIDTH / 2, 237);
        }

        // 2. PLAYER NAME (Curved or Straight depending on toggles!)
        const nameX = WIDTH / 2;
        const nameY = (state.nameYOffset / 100) * HEIGHT; // Dynamic position
        const testName = (state.playerName || 'YOUR NAME').toUpperCase().trim();

        ctx.font = `900 ${state.nameSize}px  "${state.fontFamily}"`;
        ctx.textAlign = 'center';
        ctx.fillStyle = textFill;
        
        if (strokeW > 0) {
          ctx.strokeStyle = strokeFill;
          ctx.lineWidth = strokeW;
          ctx.lineJoin = 'round';
        }

        if (state.isCurveEnabled && state.curveStrength !== 0) {
          // CURATING REAL SPORT ARCS!
          // We calculate radius from strength
          const radius = Math.max(150, 1000 - Math.abs(state.curveStrength) * 15);
          const orientation = state.curveStrength > 0 ? 1 : -1; // Arched up or down
          
          // Total arc angle dependent on text length
          const charCount = testName.length;
          const arcAngle = (charCount * 4) * (Math.PI / 180) * (50 / radius);
          
          ctx.save();
          // Move center of curve coordinates
          const curveCenterX = nameX;
          const curveCenterY = orientation > 0 ? nameY + radius : nameY - radius;
          
          ctx.translate(curveCenterX, curveCenterY);
          
          // Rotation shift
          ctx.rotate(-arcAngle / 2);

          for (let i = 0; i < charCount; i++) {
            const char = testName[i];
            ctx.save();
            // Translate to character position along circumference
            ctx.translate(0, orientation > 0 ? -radius : radius);
            
            // Re-orient character text rotation so it faces outside/inside
            if (orientation > 0) {
              // Standard arch upwards
              ctx.rotate(0);
            } else {
              // Arch inverted (requires 180 spin)
              ctx.rotate(Math.PI);
            }

            // Draw current char with outer stroke
            if (strokeW > 0) {
              ctx.strokeText(char, 0, 0);
            }
            ctx.fillText(char, 0, 0);
            ctx.restore();
            
            // Advance by proportional angle
            ctx.rotate(arcAngle / (charCount - 1 || 1));
          }
          ctx.restore();
        } else {
          // Standard rigid linear sport text
          ctx.letterSpacing = '4px';
          if (strokeW > 0) {
            ctx.strokeText(testName, nameX, nameY);
          }
          ctx.fillText(testName, nameX, nameY);
          ctx.letterSpacing = '0px'; // clear
        }

        // 3. LARGE ATHLETIC SPORTS NUMBER
        const numX = WIDTH / 2;
        const numY = (state.numberYOffset / 100) * HEIGHT;
        const testNum = String(state.playerNumber || '99').trim();

        ctx.font = `900 ${state.numberSize}px "${state.fontFamily}"`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Sports Style Dual-Strokes (Extra outlines to look professional)
        if (strokeW > 0) {
          ctx.strokeStyle = strokeFill;
          ctx.lineWidth = strokeW * 2.5;
          ctx.lineJoin = 'round';
          ctx.strokeText(testNum, numX, numY);
        }

        // Inner fill
        ctx.fillStyle = textFill;
        ctx.fillText(testNum, numX, numY);

        // Optional third inner-line detail (stitching look) inside the numbers
        ctx.strokeStyle = 'rgba(0,0,0,0.2)';
        ctx.lineWidth = Math.max(1, state.numberSize * 0.02);
        ctx.setLineDash([8, 12]);
        ctx.strokeText(testNum, numX, numY);

      } else {
        // --- RENDERING FRONT VIEW: SPONSORS, SHIELD LOGO & CHEST NUMBER ---

        // 1. PREMIUM TEAM SHIELD CREST (Left Chest)
        // Drawn programmatically to bypass image dependencies
        ctx.save();
        ctx.translate(295, 275);
        ctx.shadowColor = 'rgba(0,0,0,0.3)';
        ctx.shadowBlur = 8;
        
        // Draw elegant shield
        ctx.beginPath();
        ctx.moveTo(0, -30);
        ctx.lineTo(25, -30);
        ctx.quadraticCurveTo(30, 0, 25, 20);
        ctx.quadraticCurveTo(0, 42, 0, 45); // shield tip
        ctx.quadraticCurveTo(0, 42, -25, 20);
        ctx.quadraticCurveTo(-30, 0, -25, -30);
        ctx.closePath();
        
        ctx.fillStyle = '#0054a6'; // Official blue
        ctx.fill();
        ctx.strokeStyle = '#d4af37'; // Gold rim
        ctx.lineWidth = 3.5;
        ctx.stroke();

        // Inner details (Cricket wickets outline and MI initials)
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        // wickets left, center, right
        ctx.moveTo(-10, -10); ctx.lineTo(-10, 25);
        ctx.moveTo(0, -13); ctx.lineTo(0, 28);
        ctx.moveTo(10, -10); ctx.lineTo(10, 25);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = '900 13px "Orbitron", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MI', 0, 10);
        ctx.restore();

        // 2. SPORTS BRAND SPONSOR (Right Chest)
        ctx.save();
        ctx.translate(505, 275);
        ctx.fillStyle = state.sponsorStyle === 'gold' ? state.accentColor : '#ffffff';
        // Elegant brand vectors: Three parallel strokes (adidas style)
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = state.sponsorStyle === 'gold' ? state.accentColor : '#ffffff';
        
        ctx.beginPath();
        ctx.moveTo(12, -18); ctx.lineTo(22, 5);
        ctx.moveTo(6, -18); ctx.lineTo(16, 5);
        ctx.moveTo(0, -18); ctx.lineTo(10, 5);
        ctx.stroke();
        
        ctx.font = '900 8.5px "Outfit", sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('TRI-SPORTS', 10, 18);
        ctx.restore();

        // 3. MAIN CENTER CHEST SPONSOR (SLICE / SAMSUNG Mockup style)
        if (state.hasSponsors) {
          ctx.save();
          
          // Draw a stylized vector background plate for the central sponsor, typical in cricket kits
          const plateGrad = ctx.createLinearGradient(250, 410, 550, 410);
          plateGrad.addColorStop(0, 'rgba(0,0,0,0.3)');
          plateGrad.addColorStop(0.5, 'rgba(0,0,0,0.75)');
          plateGrad.addColorStop(1, 'rgba(0,0,0,0.3)');
          
          ctx.fillStyle = plateGrad;
          ctx.beginPath();
          ctx.roundRect(250, 380, 300, 65, 8);
          ctx.fill();
          
          // Boarder of plate
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
          ctx.stroke();

          // Main sponsor text
          ctx.fillStyle = state.sponsorStyle === 'gold' ? state.accentColor : '#ffffff';
          ctx.font = '900 48px "Orbitron", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.letterSpacing = '8px';
          ctx.fillText('SLICE', WIDTH / 2, 412);
          
          ctx.fillStyle = 'rgba(255,255,255,0.45)';
          ctx.font = '700 9px "Outfit", sans-serif';
          ctx.letterSpacing = '2px';
          ctx.fillText('INTERACTIVE SPORTS', WIDTH / 2, 434);
          
          ctx.restore();
        }

        // 4. SUB CHEST SPONSOR AT BOTTOM OF JERSEY
        if (state.hasSponsors) {
          ctx.save();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
          ctx.beginPath();
          ctx.roundRect(320, 680, 160, 30, 4);
          ctx.fill();

          ctx.fillStyle = state.sponsorStyle === 'gold' ? state.accentColor : '#ffffff';
          ctx.font = '700 13px "Outfit", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('⭐ METAVERSE', WIDTH / 2, 700);
          ctx.restore();
        }

        // 5. SMALL CHEST PLAYER NUMBER (Left or Center under shield!)
        const frontNumY = 325;
        const frontNumX = 295; // directly centered below the team shield logo!
        const testNum = String(state.playerNumber || '99').trim();

        ctx.font = `900 24px "${state.fontFamily}"`;
        ctx.textAlign = 'center';
        ctx.fillStyle = state.accentColor; // small front number always high contrast
        
        if (strokeW > 0) {
          ctx.strokeStyle = strokeFill;
          ctx.lineWidth = 1.5;
          ctx.strokeText(testNum, frontNumX, frontNumY);
        }
        ctx.fillText(testNum, frontNumX, frontNumY);
      }

      ctx.restore();
      setIsRendering(false);

      // Trigger automatic canvas reference caching for exports
      if (onDownloadReady) {
        onDownloadReady(canvas.toDataURL('image/png'));
      }
    };

    return (
      <div 
        id="jersey-display-card"
        ref={containerRef}
        className="w-full h-full relative flex flex-col items-center justify-center p-2 rounded-3xl"
      >
        {/* Decorative Grid Frame */}
        <div className="absolute inset-0 border border-white/5 rounded-3xl pointer-events-none glass-panel z-10"></div>
        
        {/* Subtle Ambient Glow based on kit configurations */}
        <div 
          className="absolute w-[280px] h-[280px] rounded-full blur-[80px] opacity-25 z-0 pointer-events-none"
          style={{
            background: state.baseColor,
            top: '25%',
            left: '25%',
          }}
        ></div>
        
        <div 
          className="absolute w-[240px] h-[240px] rounded-full blur-[80px] opacity-20 z-0 pointer-events-none"
          style={{
            background: state.accentColor,
            bottom: '20%',
            right: '25%',
          }}
        ></div>

        {/* The Graphic Canvas Container */}
        <div className="w-full relative z-20 flex flex-col items-center justify-center select-none">
          {/* Main Canvas */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-[1.01] bg-slate-950/80 border border-white/10 w-full max-w-[380px] sm:max-w-[430px]">
            <canvas
              id="kit-preview-canvas"
              ref={canvasRef}
              width={WIDTH}
              height={HEIGHT}
              className="w-full h-auto block aspect-[8/9]"
            />
            
            {/* View tag indicator absolute placement */}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/60 border border-white/10 text-white backdrop-blur-md">
              <Shirt className="w-3 h-3 text-yellow-400" />
              <span>{state.view} View</span>
            </div>

            {/* Render Overlay spinner */}
            {isRendering && (
              <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center">
                <RefreshCw className="w-8 h-8 text-yellow-400 animate-spin" />
              </div>
            )}
          </div>
          
          {/* Bottom Action bar linked under the jersey */}
          <div className="w-full max-w-[380px] sm:max-w-[430px] mt-4 flex items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <p className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                Vector Render: HD DPI
              </p>
            </div>
            
            <button
              id="canvas-action-download"
              onClick={handleDownload}
              className="px-4 py-2 text-xs md:text-sm font-semibold rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-slate-950 shadow-lg hover:shadow-yellow-500/10 flex items-center gap-1.5 active:scale-95 transition-all text-center justify-center border border-yellow-300/30"
            >
              <Download className="w-4 h-4" />
              Download Kit
            </button>
          </div>
        </div>
      </div>
    );
  }
);

JerseyCanvas.displayName = 'JerseyCanvas';
