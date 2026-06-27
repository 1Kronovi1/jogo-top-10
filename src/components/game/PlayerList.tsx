"use client";
// components/game/PlayerList.tsx
import { useGame } from "@/context/GameContext";
import { isRoundOver } from "@/lib/gameLogic";

export function PlayerList() {
  const { state } = useGame();

  const roundOver = isRoundOver(state);

  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-2"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
      }}
    >
      <h2
        className="font-display text-sm font-bold uppercase tracking-widest mb-2"
        style={{ color: "var(--text-muted)" }}
      >
        Jogadores
      </h2>

      {state.players.map((player, idx) => {
        const isActive = idx === state.currentPlayerIndex && !roundOver;
        const isEliminated = player.isEliminated;

        return (
          <div
            key={player.id}
            className="rounded-xl px-4 py-3 flex items-center gap-3 transition-all duration-200"
            style={{
              background: isActive
                ? "rgba(245,200,66,0.12)"
                : isEliminated
                ? "rgba(248,113,113,0.06)"
                : "var(--navy-mid)",
              border: isActive
                ? "1px solid rgba(245,200,66,0.5)"
                : isEliminated
                ? "1px solid rgba(248,113,113,0.2)"
                : "1px solid var(--border)",
              opacity: isEliminated ? 0.6 : 1,
            }}
          >
            {/* Avatar / número */}
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
              style={{
                background: isActive
                  ? "var(--gold)"
                  : isEliminated
                  ? "var(--accent-red)"
                  : "var(--navy-light)",
                color: isActive ? "var(--navy)" : "var(--text-primary)",
              }}
            >
              {player.id}
            </div>

            {/* Nome */}
            <div className="flex-1">
              <p
                className="text-sm font-semibold"
                style={{
                  color: isActive
                    ? "var(--gold)"
                    : isEliminated
                    ? "var(--accent-red)"
                    : "var(--text-primary)",
                }}
              >
                {player.name}
                {isActive && !isEliminated && (
                  <span
                    className="ml-2 text-xs font-normal"
                    style={{ color: "var(--gold)" }}
                  >
                    ← vez
                  </span>
                )}
                {isEliminated && (
                  <span
                    className="ml-2 text-xs font-normal"
                    style={{ color: "var(--accent-red)" }}
                  >
                    eliminado
                  </span>
                )}
              </p>
            </div>

            {/* Pontos */}
            <div className="text-right">
              <p
                className="font-display text-lg font-bold leading-none"
                style={{ color: "var(--text-primary)" }}
              >
                {player.totalPoints}
                <span className="text-xs font-normal ml-0.5" style={{ color: "var(--text-muted)" }}>
                  pts
                </span>
              </p>
              {/* Chances */}
              <div className="flex gap-0.5 justify-end mt-1">
                {Array.from({ length: state.config.chancesPerRound }).map(
                  (_, i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full"
                      style={{
                        background:
                          i < player.chancesLeft
                            ? "var(--accent-green)"
                            : "var(--text-muted)",
                        opacity: i < player.chancesLeft ? 1 : 0.3,
                      }}
                    />
                  )
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}