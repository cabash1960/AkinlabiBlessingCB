import { Circle, Moon, Sun } from "lucide-react";

const btn =
  "pointer-events-auto min-h-11 min-w-11 cursor-pointer bg-transparent px-3  transition-colors hover:text-[var(--ink)]";

export function ToggleSwitch({
  theme,
  onToggle,
}: {
  theme: string | undefined;
  onToggle: () => void;
}) {
  return (
    <div>
      <button
        onClick={onToggle}
        type="button"
        arial-role="switch"
        arial-label="toggle button"
        className={`${btn} ${theme === "dark" ? "pl-3" : ""} border border-[--border)] rounded-full px-2 `}
      >
        {theme === undefined ? (
          <Circle size={24} color="white" strokeWidth={1} />
        ) : theme === "dark" ? (
          <Moon size={24} color="white" strokeWidth={1} />
        ) : (
          <Sun size={24} color="black" strokeWidth={1} />
        )}
      </button>
    </div>
  );
}
