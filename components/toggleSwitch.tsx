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
        className={`${btn} border border-[var(--border)] rounded-full  `}
      >
        {theme === undefined ? (
          <Circle size={22} color="white" strokeWidth={1} />
        ) : theme === "dark" ? (
          <Moon size={22} color="white" strokeWidth={1} />
        ) : (
          <Sun size={22} color="black" strokeWidth={1} />
        )}
      </button>
    </div>
  );
}
