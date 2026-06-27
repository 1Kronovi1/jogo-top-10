"use client";
// components/results/ResultsScreen.tsx
import { useGame } from "@/context/GameContext";
import { Player } from "@/lib/types";

const MEDALS = ["🥇", "🥈", "🥉"];

function getRank(players: Player[]): Player[] {
  return [...players].sort((a, b) => b.totalPoints - a.totalPoints);
}

export function ResultsScreen() {
  const { state, dispatch } = useGame();

  const ranked = getRank(state.players);
  const winner = ranked[0];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Título */}
      <div className="text-center mb-10">
        <p
          className="text-xs tracking-[0.35em] uppercase font-semibold mb-2"
          style={{ color: "var(--gold)" }}
        >
          Fim de jogo
        </p>
        <h1
          className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold"
          style={{ color: "var(--text-primary)" }}
        >
          RESULTADOS
        </h1>
        {winner && (
          <p className="mt-3 text-lg" style={{ color: "var(--text-secondary)" }}>
            🏆{" "}
            <strong style={{ color: "var(--gold)" }}>{winner.name}</strong>{" "}
            venceu com{" "}
            <strong style={{ color: "var(--gold)" }}>
              {winner.totalPoints} pontos
            </strong>
            !
          </p>
        )}
      </div>

      {/* Tabela de resultados */}
      <div
        className="w-full max-w-xl rounded-2xl overflow-hidden mb-8"
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
        }}
      >
        {/* Header */}
        <div
          className="grid grid-cols-4 px-5 py-3 text-xs uppercase tracking-widest font-semibold"
          style={{
            background: "var(--navy-mid)",
            color: "var(--text-muted)",
          }}
        >
          <span>Posição</span>
          <span>Jogador</span>
          <span className="text-center">Acertos</span>
          <span className="text-right">Pontos</span>
        </div>

        {ranked.map((player, i) => {
          const isWinner = i === 0;
          return (
            <div
              key={player.id}
              className="grid grid-cols-4 px-5 py-4 items-center border-t transition-colors"
              style={{
                borderColor: "var(--border)",
                background: isWinner ? "rgba(245,200,66,0.06)" : "transparent",
              }}
            >
              {/* Posição */}
              <span
                className="font-display text-xl font-bold"
                style={{
                  color: i < 3 ? "var(--gold)" : "var(--text-muted)",
                }}
              >
                {MEDALS[i] ?? `${i + 1}º`}
              </span>

              {/* Nome */}
              <div>
                <p
                  className="font-semibold text-sm"
                  style={{ color: "var(--text-primary)" }}
                >
                  {player.name}
                </p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {player.chancesLost} chance
                  {player.chancesLost !== 1 ? "s" : ""} perdida
                  {player.chancesLost !== 1 ? "s" : ""}
                </p>
              </div>

              {/* Acertos */}
              <p
                className="font-display text-base font-bold text-center"
                style={{ color: "var(--accent-green)" }}
              >
                {player.wordsGuessed}
              </p>

              {/* Pontos */}
              <p
                className="font-display text-xl font-bold text-right"
                style={{ color: isWinner ? "var(--gold)" : "var(--text-primary)" }}
              >
                {player.totalPoints}
              </p>
            </div>
          );
        })}
      </div>

      {/* Botão finalizar */}
      <button
        onClick={() => dispatch({ type: "RESET_GAME" })}
        className="font-display text-base font-bold px-10 py-4 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
        style={{
          background: "var(--gold)",
          color: "var(--navy)",
          boxShadow: "0 0 32px rgba(245,200,66,0.25)",
        }}
      >
        Jogar de novo ↺
      </button>
    </main>
  );
}