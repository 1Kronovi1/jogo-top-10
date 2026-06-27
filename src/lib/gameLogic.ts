// lib/gameLogic.ts
import { GameState, Player, TopList, GameConfig } from "./types";
import { ALL_LISTS } from "./data/lists";

/** Embaralha um array (Fisher-Yates) */
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Cria os jogadores iniciais */
export function createPlayers(numPlayers: number, chances: number): Player[] {
  return Array.from({ length: numPlayers }, (_, i) => ({
    id: i + 1,
    name: `Jogador ${i + 1}`,
    totalPoints: 0,
    chancesLeft: chances,
    wordsGuessed: 0,
    chancesLost: 0,
    isEliminated: false,
  }));
}

/** Seleciona N listas aleatórias */
export function selectLists(numRounds: number): TopList[] {
  return shuffle(ALL_LISTS).slice(0, numRounds).map((list) => ({
    ...list,
    items: list.items.map((item) => ({ ...item, isRevealed: false })),
  }));
}

/** Inicializa o estado do jogo */
export function initGameState(config: GameConfig): GameState {
  const players = createPlayers(config.numPlayers, config.chancesPerRound);
  const selectedLists = selectLists(config.numRounds);

  return {
    phase: "playing",
    config,
    players,
    currentRound: 0,
    currentPlayerIndex: 0,
    selectedLists,
    currentList: { ...selectedLists[0] },
    itemOwners: {},
    currentTurnItemSelected: false,
  };
}

/** Retorna o próximo índice de jogador válido (não eliminado) */
export function getNextPlayerIndex(
  current: number,
  players: Player[]
): number {
  const total = players.length;
  let next = (current + 1) % total;
  let tries = 0;
  while (players[next].isEliminated && tries < total) {
    next = (next + 1) % total;
    tries++;
  }
  // Se todos eliminados, retorna o atual (não deve acontecer normalmente)
  return tries >= total ? current : next;
}

/** Verifica se a rodada deve terminar:
 * - todos os itens foram marcados, OU
 * - todos os jogadores estão eliminados
 */
export function isRoundOver(state: GameState): boolean {
  const allItemsRevealed =
    state.currentList?.items.every((i) => i.isRevealed) ?? false;
  const allEliminated = state.players.every((p) => p.isEliminated);
  return allItemsRevealed || allEliminated;
}

/** Verifica se o jogo acabou completamente */
export function isGameOver(state: GameState): boolean {
  return state.currentRound >= state.selectedLists.length - 1 && isRoundOver(state);
}

/** Reinicia as chances dos jogadores para uma nova rodada */
export function resetChancesForNewRound(
  players: Player[],
  chances: number
): Player[] {
  return players.map((p) => ({
    ...p,
    chancesLeft: chances,
    isEliminated: false,
  }));
}