"use client";
// components/home/HomeScreen.tsx
import { useState } from "react";
import { useGame } from "@/context/GameContext";
import { GameConfig } from "@/lib/types";
import { Button } from "@/components/ui/button";

export function HomeScreen() {
  const { dispatch } = useGame();
  const [config, setConfig] = useState<GameConfig>({
    numPlayers: 4,
    numRounds: 3,
    chancesPerRound: 3,
  });

  function handleStart() {
    dispatch({ type: "START_GAME", config });
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <p
          className="text-xs tracking-[0.35em] uppercase mb-3 font-semibold"
          style={{ color: "var(--gold)" }}
        >
          Jogo de perguntas
        </p>
        <h1
          className="font-display text-3xl sm:text-5xl md:text-7xl font-extrabold leading-none mb-4"
          style={{ color: "var(--text-primary)" }}
        >
          ADIVINHE O{" "}
          <span style={{ color: "var(--gold)" }}>TOP 10</span>
        </h1>
        <p className="text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
          O desafio que vai testar o conhecimento geral da galera
        </p>
      </div>

      {/* Config Card */}
      <div
        className="w-full max-w-lg rounded-2xl p-8 mb-8"
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
        }}
      >
        <h2
          className="font-display text-xl font-bold mb-6 tracking-wide"
          style={{ color: "var(--gold)" }}
        >
          Configurar partida
        </h2>

        <div className="flex flex-col gap-6">
          {/* Jogadores */}
          <ConfigRow
            label="Número de jogadores"
            value={config.numPlayers}
            min={1}
            max={11}
            onChange={(v) => setConfig((c) => ({ ...c, numPlayers: v }))}
          />

          {/* Rodadas */}
          <ConfigRow
            label="Número de rodadas"
            value={config.numRounds}
            min={1}
            max={10}
            onChange={(v) => setConfig((c) => ({ ...c, numRounds: v }))}
          />

          {/* Chances */}
          <ConfigRow
            label="Tentativas por jogador / rodada"
            value={config.chancesPerRound}
            min={1}
            max={10}
            onChange={(v) => setConfig((c) => ({ ...c, chancesPerRound: v }))}
          />
        </div>
      </div>

      {/* Regras */}
      <div
        className="w-full max-w-lg rounded-2xl p-6 mb-8"
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
        }}
      >
        <h2
          className="font-display text-base font-bold mb-3 tracking-wide uppercase"
          style={{ color: "var(--text-secondary)" }}
        >
          Como jogar
        </h2>
        <ul className="flex flex-col gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
          <li className="flex gap-2">
            <span style={{ color: "var(--gold)" }}>①</span>
            O <strong style={{ color: "var(--text-primary)" }}>mestre</strong> revela o tema de um Top 10 secreto.
          </li>
          <li className="flex gap-2">
            <span style={{ color: "var(--gold)" }}>②</span>
            Cada jogador, na ordem, diz o que acha que está na lista.
          </li>
          <li className="flex gap-2">
            <span style={{ color: "var(--gold)" }}>③</span>
            Se acertar, o mestre <strong style={{ color: "var(--text-primary)" }}>marca o item</strong> — o jogador ganha os pontos daquele top.
          </li>
          <li className="flex gap-2">
            <span style={{ color: "var(--gold)" }}>④</span>
            Se errar, o mestre clica em <strong style={{ color: "var(--text-primary)" }}>Passar jogador</strong> e o jogador perde uma tentativa.
          </li>
          <li className="flex gap-2">
            <span style={{ color: "var(--gold)" }}>⑤</span>
            Quem perder todas as tentativas sai da rodada. Quem acertar mais vence!
          </li>
        </ul>
      </div>

      {/* Pontuação */}
      <div
        className="w-full max-w-lg rounded-2xl p-6 mb-8"
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
        }}
      >
        <h2
          className="font-display text-base font-bold mb-3 tracking-wide uppercase"
          style={{ color: "var(--text-secondary)" }}
        >
          Pontuação
        </h2>
        <div className="grid grid-cols-5 gap-2">
          {[
            ["Top 1", 100],
            ["Top 2", 90],
            ["Top 3", 80],
            ["Top 4", 70],
            ["Top 5", 60],
            ["Top 6", 50],
            ["Top 7", 40],
            ["Top 8", 30],
            ["Top 9", 20],
            ["Top 10", 10],
          ].map(([label, pts]) => (
            <div
              key={label}
              className="rounded-lg p-2 text-center"
              style={{
                background: "var(--navy-mid)",
                border: "1px solid var(--border)",
              }}
            >
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                {label}
              </p>
              <p
                className="font-display text-base font-bold"
                style={{ color: "var(--gold)" }}
              >
                {pts}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Start Button */}
      <button
        onClick={handleStart}
        className="font-display text-lg font-bold px-12 py-4 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
        style={{
          background: "var(--gold)",
          color: "var(--navy)",
          boxShadow: "0 0 32px rgba(245,200,66,0.3)",
        }}
      >
        INICIAR JOGO →
      </button>
    </main>
  );
}

// ─── Sub-componente: linha de configuração ────────────────────
interface ConfigRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}

function ConfigRow({ label, value, min, max, onChange }: ConfigRowProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm flex-1" style={{ color: "var(--text-secondary)" }}>
        {label}
      </span>
      <div className="flex items-center gap-3">
        <button
          onClick={() => onChange(Math.max(min, value - 1))}
          className="w-8 h-8 rounded-lg text-lg font-bold flex items-center justify-center transition-colors"
          style={{
            background: "var(--navy-mid)",
            color: "var(--gold)",
            border: "1px solid var(--border-strong)",
          }}
        >
          −
        </button>
        <span
          className="font-display text-xl font-bold w-8 text-center"
          style={{ color: "var(--text-primary)" }}
        >
          {value}
        </span>
        <button
          onClick={() => onChange(Math.min(max, value + 1))}
          className="w-8 h-8 rounded-lg text-lg font-bold flex items-center justify-center transition-colors"
          style={{
            background: "var(--navy-mid)",
            color: "var(--gold)",
            border: "1px solid var(--border-strong)",
          }}
        >
          +
        </button>
      </div>
    </div>
  );
}