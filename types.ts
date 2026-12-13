import { LText } from './i18n.tsx';

export const GAME_VERSION = "1.3.0";

export interface DialogueOption {
  text: LText;
  nextId: string;
  requirement?: {
    clueId?: string;
    itemId?: string;
  };
  onSelect?: () => void;
}

export interface DialogueNode {
  id: string;
  speaker: LText;
  text: LText;
  options: DialogueOption[];
}

export interface NPC {
  id: string;
  name: LText;
  role: LText;
  description: LText;
  dialogue: Record<string, DialogueNode>;
  initialNode: string;
  imageSource: string;
}

export interface Clue {
  id: string;
  name: LText;
  description: LText;
  icon?: string;
  imageSource: string;
}

export interface SearchResult {
  id: string;
  description: LText;
  clueId?: string;
  requiresClueId?: string;
}

export interface Location {
  id: string;
  name: LText;
  description: LText;
  npcs: string[]; 
  searches: SearchResult[];
  isInitial?: boolean;
  imageSource: string;
}

export interface Level {
  id: number;
  title: LText;
  caseFile: LText;
  motives: Record<string, LText>;
  locations: Record<string, Location>;
  npcs: Record<string, NPC>;
  clues: Record<string, Clue>;
  solution: {
    killerId: string;
    motiveId: string;
    evidenceId: string;
  };
}

export interface GameState {
  currentLevelId: number;
  currentLocationId: string;
  discoveredClues: string[];
  discoveredSuspects: string[]; 
  unlockedLocations: string[];
  witnessInteractions: Record<string, string>;
  migraineLevel: number; 
  isGameOver: boolean;
  gameWon: boolean | null;
}
