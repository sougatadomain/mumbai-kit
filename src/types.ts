export type JerseyView = 'front' | 'back';

export type PatternType = 'classic-mi' | 'lightning-bolt' | 'cyber-grid' | 'v-stripes' | 'none';

export interface FontOption {
  id: string;
  name: string;
  fontFamily: string;
}

export interface ColorPreset {
  name: string;
  primary: string;
  accent: string;
  text: string;
  textStroke: string;
  isMITheme?: boolean;
}

export interface JerseyState {
  view: JerseyView;
  playerName: string;
  playerNumber: string;
  baseColor: string;
  accentColor: string;
  trimColor: string; // Color for collar/sleeves piping
  pattern: PatternType;
  patternOpacity: number;
  fontFamily: string;
  textColor: string;
  textStrokeColor: string;
  textStrokeWidth: number;
  hasSponsors: boolean;
  isCurveEnabled: boolean;
  curveStrength: number; // Curve arc depth for player name
  nameYOffset: number; // vertical percentage position
  numberYOffset: number; // vertical percentage position
  nameSize: number;
  numberSize: number;
  showShadows: boolean;
  sponsorStyle: 'gold' | 'white' | 'original';
}

export interface PlayerStats {
  role: 'Batsman' | 'Bowler' | 'All-Rounder' | 'Wicketkeeper';
  battingHand: 'Right-hand' | 'Left-hand';
  bowlingStyle: string;
  overallRating: number;
  powerScore: number;
  timingScore: number;
  staminaScore: number;
}
