"use client";
// components/game/TopicReveal.tsx
import { useEffect, useState } from "react";
import { useGameState } from "@/hooks/useGameState";

interface TopicRevealProps {
  /** Se true, exibe apenas o cabeçalho compacto (sem animação de entrada) */
  compact?: boolean;
}

export function TopicReveal({ compact = false }: TopicRevealProps) {
  const { currentList, currentRound, totalRounds } = useGameState();
  const [visible, setVisible] = useState(false);

  // Animação de entrada ao montar / trocar de rodada
  useEffect(() => {
    setVisible(false);
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, [currentRound]);

  if (!currentList) return null;

  if (compact) {
    return (
      <div
        className="transition-all duration-500"
        style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(-6px)" }}
      >
        <p
          className="text-xs tracking-[0.3em] uppercase font-semibold mb-0.5"
          style={{ color: "var(--gold)" }}
        >
          Rodada {currentRound + 1} de {totalRounds} · {currentList.category}
        </p>
        <h1
          className="font-display text-2xl md:text-3xl font-extrabold leading-tight"
          style={{ color: "var(--text-primary)" }}
        >
          {currentList.title}
        </h1>
      </div>
    );
  }

  // Versão completa — usada como splash no início da rodada
  return (
    <div
      className="flex flex-col items-center justify-center text-center px-6 py-16 transition-all duration-700"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(20px)",
      }}
    >
      {/* Badge de categoria */}
      <span
        className="text-xs tracking-[0.3em] uppercase font-semibold px-4 py-1.5 rounded-full mb-6"
        style={{
          background: "rgba(245,200,66,0.12)",
          color: "var(--gold)",
          border: "1px solid rgba(245,200,66,0.3)",
        }}
      >
        {currentList.category}
      </span>

      {/* Indicador de rodada */}
      <p
        className="text-sm mb-3 font-medium"
        style={{ color: "var(--text-muted)" }}
      >
        Rodada {currentRound + 1} de {totalRounds}
      </p>

      {/* Título do tema */}
      <h1
        className="font-display text-3xl md:text-5xl font-extrabold leading-tight max-w-xl mb-8"
        style={{ color: "var(--text-primary)" }}
      >
        {currentList.title}
      </h1>

      {/* Dots de progresso de rodadas */}
      <div className="flex gap-2">
        {Array.from({ length: totalRounds }).map((_, i) => (
          <div
            key={i}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === currentRound ? "24px" : "8px",
              height: "8px",
              background:
                i < currentRound
                  ? "var(--gold)"
                  : i === currentRound
                  ? "var(--gold)"
                  : "var(--surface-raised, #1e3252)",
              border: i > currentRound ? "1px solid var(--border-strong)" : "none",
              opacity: i < currentRound ? 0.5 : 1,
            }}
          />
        ))}
      </div>
    </div>
  );
}