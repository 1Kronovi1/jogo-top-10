// lib/types.ts

export interface TopItem {
  position: number; // 1–10
  answer: string;
  points: number; // 100, 90, 80... 10
  isRevealed: boolean;
}

export interface TopList {
  id: string;
  title: string;
  category: Category;
  items: TopItem[];
}

export type Category =
  | "Curiosidade"
  | "Mercado"
  | "Cultura geek/assunto nerd"
  | "Escolar"
  | "Cotidiano";

export interface Player {
  id: number;
  name: string;
  totalPoints: number;
  chancesLeft: number;
  wordsGuessed: number;
  chancesLost: number;
  isEliminated: boolean; // todas as chances perdidas
}

export interface GameConfig {
  numPlayers: number;
  numRounds: number;
  chancesPerRound: number;
}

export type GamePhase = "home" | "playing" | "results";

export interface GameState {
  phase: GamePhase;
  config: GameConfig;
  players: Player[];
  currentRound: number; // 0-indexed
  currentPlayerIndex: number;
  selectedLists: TopList[];
  currentList: TopList | null;
  // Rastreia qual jogador marcou qual item (item index -> player id)
  itemOwners: Record<number, number>;
  // Se neste turno o mestre já clicou em algum item
  currentTurnItemSelected: boolean;
}