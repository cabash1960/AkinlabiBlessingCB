import { Moon, Sun } from "lucide-react";

export function ToggleSwitch({
  theme,
  onToggle,
}: {
  theme: string;
  onToggle: () => void;
}) {
  return (
    <div className="p-4 fixed top-[16] right-[16], z-10">
      <button
        onClick={onToggle}
        type="button"
        arial-role="switch"
        arial-label="toggle button"
      >
        {theme === "dark" ? (
          <Moon size={24} color="white" strokeWidth={1} />
        ) : (
          <Sun size={24} color="black" strokeWidth={1} />
        )}
      </button>
    </div>
  );
}
