"use client";
// components/game/Top10List.tsx
import { useGame } from "@/context/GameContext";

const POSITION_COLORS = [
  "var(--gold)",       // 1 - ouro
  "#C0C0C0",           // 2 - prata
  "#CD7F32",           // 3 - bronze
  "var(--text-secondary)", // 4–10
];

function getColor(pos: number) {
  if (pos <= 3) return POSITION_COLORS[pos - 1];
  return POSITION_COLORS[3];
}

export function Top10List() {
  const { state, dispatch } = useGame();

  if (!state.currentList) return null;

  const roundOver =
    state.currentList.items.every((i) => i.isRevealed) ||
    state.players.every((p) => p.isEliminated);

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
        Lista Top 10
      </h2>

      {state.currentList.items.map((item, idx) => {
        const isRevealed = item.isRevealed;
        const owner = state.players.find(
          (p) => p.id === state.itemOwners[idx]
        );
        const accentColor = getColor(item.position);

        return (
          <button
            key={idx}
            disabled={isRevealed || roundOver}
            onClick={() =>
              !isRevealed && dispatch({ type: "MARK_ITEM", itemIndex: idx })
            }
            className={`
              w-full text-left rounded-xl px-4 py-3 flex items-center gap-3
              transition-all duration-200
              ${
                !isRevealed && !roundOver
                  ? "hover:scale-[1.01] cursor-pointer active:scale-[0.99]"
                  : "cursor-default"
              }
            `}
            style={{
              background: isRevealed
                ? "rgba(245, 200, 66, 0.08)"
                : "var(--navy-mid)",
              border: isRevealed
                ? "1px solid rgba(245,200,66,0.3)"
                : "1px solid var(--border)",
              opacity: isRevealed ? 1 : 1,
            }}
          >
            {/* Posição */}
            <span
              className="font-display text-base font-bold w-8 text-center shrink-0"
              style={{ color: accentColor }}
            >
              {item.position}
            </span>

            {/* Conteúdo */}
            <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate" style={{ color: "var(--text-primary)" }}>
                    {item.answer}
                </p>
                {isRevealed && owner && (
                    <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                    Acertado por {owner.name}
                    </p>
                )}
            </div>

            {/* Pontos */}
            <span
              className="font-display text-sm font-bold shrink-0"
              style={{ color: isRevealed ? "var(--gold)" : "var(--text-muted)" }}
            >
              {item.points}pts
            </span>
          </button>
        );
      })}
    </div>
  );
}