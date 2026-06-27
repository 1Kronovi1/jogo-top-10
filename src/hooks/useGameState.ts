// hooks/useGameState.ts
"use client";
import { useGame } from "@/context/GameContext";
import { isRoundOver, isGameOver } from "@/lib/gameLogic";

export function useGameState() {
  const { state, dispatch } = useGame();

  // ─── Dados derivados ──────────────────────────────────────
  const currentPlayer = state.players[state.currentPlayerIndex] ?? null;
  const roundOver = isRoundOver(state);
  const gameOver = isGameOver(state);
  const isLastRound = state.currentRound >= state.selectedLists.length - 1;

  const revealedCount =
    state.currentList?.items.filter((i) => i.isRevealed).length ?? 0;

  const allItemsRevealed = revealedCount === 10;
  const allPlayersEliminated = state.players.every((p) => p.isEliminated);

  const activePlayers = state.players.filter((p) => !p.isEliminated);
  const eliminatedPlayers = state.players.filter((p) => p.isEliminated);

  const totalPointsInRound = state.players.reduce(
    (sum, p) => sum + p.totalPoints,
    0
  );

  const progressPercent = (revealedCount / 10) * 100;

  // ─── Ações tipadas ────────────────────────────────────────
  function markItem(itemIndex: number) {
    dispatch({ type: "MARK_ITEM", itemIndex });
  }

  function passPlayer() {
    dispatch({ type: "PASS_PLAYER" });
  }

  function nextRound() {
    dispatch({ type: "NEXT_ROUND" });
  }

  function finishGame() {
    dispatch({ type: "FINISH_GAME" });
  }

  function resetGame() {
    dispatch({ type: "RESET_GAME" });
  }

  // ─── Helpers de consulta ──────────────────────────────────
  /** Retorna o jogador que acertou determinado item, ou null */
  function getItemOwner(itemIndex: number) {
    const ownerId = state.itemOwners[itemIndex];
    if (ownerId === undefined) return null;
    return state.players.find((p) => p.id === ownerId) ?? null;
  }

  /** Retorna se o jogador atual já marcou um item neste turno */
  const currentTurnHasSelection = state.currentTurnItemSelected;

  return {
    // Estado bruto
    state,

    // Fase
    phase: state.phase,
    config: state.config,

    // Rodada
    currentRound: state.currentRound,
    totalRounds: state.selectedLists.length,
    isLastRound,
    roundOver,
    gameOver,
    allItemsRevealed,
    allPlayersEliminated,
    progressPercent,
    revealedCount,

    // Lista atual
    currentList: state.currentList,

    // Jogadores
    players: state.players,
    currentPlayer,
    currentPlayerIndex: state.currentPlayerIndex,
    activePlayers,
    eliminatedPlayers,
    totalPointsInRound,

    // Turno
    currentTurnHasSelection,
    itemOwners: state.itemOwners,
    getItemOwner,

    // Ações
    markItem,
    passPlayer,
    nextRound,
    finishGame,
    resetGame,
  };
}