"use client";
// components/game/GameControls.tsx
import { useGame } from "@/context/GameContext";

interface GameControlsProps {
  roundOver: boolean;
  isLastRound: boolean;
}

export function GameControls({ roundOver, isLastRound }: GameControlsProps) {
  const { state, dispatch } = useGame();

  const currentPlayer = state.players[state.currentPlayerIndex];
  const allEliminated = state.players.every((p) => p.isEliminated);
  const allItemsRevealed = state.currentList?.items.every((i) => i.isRevealed) ?? false;

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
      {/* Info do turno atual */}
      {!roundOver && currentPlayer && (
        <div
          className="px-4 py-2 rounded-xl text-sm"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            color: "var(--text-secondary)",
          }}
        >
          Vez de{" "}
          <strong style={{ color: "var(--gold)" }}>
            {currentPlayer.name}
          </strong>{" "}
          •{" "}
          <span style={{ color: "var(--accent-green)" }}>
            {currentPlayer.chancesLeft} chance
            {currentPlayer.chancesLeft !== 1 ? "s" : ""}
          </span>
        </div>
      )}

      {roundOver && (
        <div
          className="px-4 py-2 rounded-xl text-sm"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            color: "var(--text-secondary)",
          }}
        >
          {allItemsRevealed
            ? "🎉 Todos os itens foram revelados!"
            : allEliminated
            ? "Todos os jogadores foram eliminados."
            : "Rodada encerrada."}
        </div>
      )}

      {/* Botões */}
      <div className="flex gap-3">
        {!roundOver && (
          <button
            onClick={() => dispatch({ type: "PASS_PLAYER" })}
            className="font-display font-bold px-6 py-3 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 text-sm"
            style={{
              background: "var(--navy-light)",
              color: "var(--text-primary)",
              border: "1px solid var(--border-strong)",
            }}
          >
            Passar jogador →
          </button>
        )}

        {roundOver && (
          <button
            onClick={() =>
              isLastRound
                ? dispatch({ type: "FINISH_GAME" })
                : dispatch({ type: "NEXT_ROUND" })
            }
            className="font-display font-bold px-8 py-3 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              background: "var(--gold)",
              color: "var(--navy)",
              boxShadow: "0 0 24px rgba(245,200,66,0.3)",
            }}
          >
            {isLastRound ? "Ver resultados 🏆" : "Próxima rodada →"}
          </button>
        )}
      </div>
    </div>
  );
}