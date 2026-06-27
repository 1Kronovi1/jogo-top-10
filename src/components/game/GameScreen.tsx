"use client";
// components/game/GameScreen.tsx
import { useGame } from "@/context/GameContext";
import { isRoundOver } from "@/lib/gameLogic";
import { Top10List } from "./Top10List";
import { PlayerList } from "./PlayerList";
import { TopicReveal } from "./TopicReveal";
import { GameControls } from "./GameControls";

export function GameScreen() {
  const { state } = useGame();

  if (!state.currentList) return null;

  const roundOver = isRoundOver(state);
  const isLastRound = state.currentRound >= state.selectedLists.length - 1;

  return (
    <main className="min-h-screen flex flex-col px-4 py-6">
      {/* Cabeçalho da rodada */}
      <div className="max-w-5xl mx-auto w-full mb-6">
        <TopicReveal compact />

        {/* Progress bar */}
        <div
          className="mt-4 h-1.5 rounded-full overflow-hidden"
          style={{ background: "var(--surface)" }}
        >
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${
                (state.currentList.items.filter((i) => i.isRevealed).length / 10) * 100
              }%`,
              background: "var(--gold)",
            }}
          />
        </div>
      </div>

      {/* Conteúdo principal */}
      <div className="max-w-5xl mx-auto w-full flex-1 grid md:grid-cols-2 gap-6">
        <Top10List />
        <PlayerList />
      </div>

      {/* Controles */}
      <div className="max-w-5xl mx-auto w-full mt-6">
        <GameControls roundOver={roundOver} isLastRound={isLastRound} />
      </div>
    </main>
  );
}