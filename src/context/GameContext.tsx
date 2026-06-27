"use client";
// context/GameContext.tsx
import React, {
  createContext,
  useContext,
  useReducer,
  ReactNode,
} from "react";
import {
  GameState,
  GameConfig,
  Player,
  TopList,
} from "@/lib/types";
import {
  initGameState,
  getNextPlayerIndex,
  isRoundOver,
  resetChancesForNewRound,
  selectLists,
  createPlayers,
} from "@/lib/gameLogic";

// ─── Action Types ────────────────────────────────────────────
type Action =
  | { type: "START_GAME"; config: GameConfig }
  | { type: "MARK_ITEM"; itemIndex: number }
  | { type: "PASS_PLAYER" }
  | { type: "NEXT_ROUND" }
  | { type: "FINISH_GAME" }
  | { type: "RESET_GAME" };

// ─── Reducer ─────────────────────────────────────────────────
function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "START_GAME": {
      return initGameState(action.config);
    }

    case "MARK_ITEM": {
      if (!state.currentList) return state;

      const idx = action.itemIndex;
      const item = state.currentList.items[idx];
      if (!item || item.isRevealed) return state;

      const currentPlayer = state.players[state.currentPlayerIndex];
      const pointsEarned = item.points;

      // Atualiza a lista
      const updatedItems = state.currentList.items.map((it, i) =>
        i === idx ? { ...it, isRevealed: true } : it
      );

      // Atualiza o jogador
      const updatedPlayers = state.players.map((p) =>
        p.id === currentPlayer.id
          ? {
              ...p,
              totalPoints: p.totalPoints + pointsEarned,
              wordsGuessed: p.wordsGuessed + 1,
            }
          : p
      );

      return {
        ...state,
        currentList: { ...state.currentList, items: updatedItems },
        players: updatedPlayers,
        itemOwners: { ...state.itemOwners, [idx]: currentPlayer.id },
        currentTurnItemSelected: true,
      };
    }

    case "PASS_PLAYER": {
      const currentPlayer = state.players[state.currentPlayerIndex];

      // Se não marcou item neste turno → perde uma chance
      let updatedPlayers = state.players.map((p) => {
        if (p.id === currentPlayer.id && !state.currentTurnItemSelected) {
          const newChances = p.chancesLeft - 1;
          return {
            ...p,
            chancesLeft: newChances,
            chancesLost: p.chancesLost + 1,
            isEliminated: newChances <= 0,
          };
        }
        return p;
      });

      const nextIdx = getNextPlayerIndex(
        state.currentPlayerIndex,
        updatedPlayers
      );

      return {
        ...state,
        players: updatedPlayers,
        currentPlayerIndex: nextIdx,
        currentTurnItemSelected: false,
      };
    }

    case "NEXT_ROUND": {
      const nextRound = state.currentRound + 1;
      if (nextRound >= state.selectedLists.length) {
        // Jogo acabou
        return { ...state, phase: "results" };
      }

      const resetPlayers = resetChancesForNewRound(
        state.players,
        state.config.chancesPerRound
      );

      return {
        ...state,
        currentRound: nextRound,
        currentList: { ...state.selectedLists[nextRound] },
        players: resetPlayers,
        currentPlayerIndex: 0,
        itemOwners: {},
        currentTurnItemSelected: false,
      };
    }

    case "FINISH_GAME": {
      return { ...state, phase: "results" };
    }

    case "RESET_GAME": {
      return {
        ...state,
        phase: "home",
        players: [],
        currentRound: 0,
        currentPlayerIndex: 0,
        selectedLists: [],
        currentList: null,
        itemOwners: {},
        currentTurnItemSelected: false,
      };
    }

    default:
      return state;
  }
}

// ─── Initial State ────────────────────────────────────────────
const initialState: GameState = {
  phase: "home",
  config: { numPlayers: 4, numRounds: 3, chancesPerRound: 3 },
  players: [],
  currentRound: 0,
  currentPlayerIndex: 0,
  selectedLists: [],
  currentList: null,
  itemOwners: {},
  currentTurnItemSelected: false,
};

// ─── Context ──────────────────────────────────────────────────
interface GameContextValue {
  state: GameState;
  dispatch: React.Dispatch<Action>;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used inside GameProvider");
  return ctx;
}