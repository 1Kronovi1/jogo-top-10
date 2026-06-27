// app/page.tsx
"use client";
import { useGame } from "@/context/GameContext";
import { HomeScreen } from "@/components/home/HomeScreen";
import { GameScreen } from "@/components/game/GameScreen";
import { ResultsScreen } from "@/components/results/ResultsScreen";

export default function Page() {
  const { state } = useGame();

  if (state.phase === "home") return <HomeScreen />;
  if (state.phase === "playing") return <GameScreen />;
  if (state.phase === "results") return <ResultsScreen />;
  return null;
}