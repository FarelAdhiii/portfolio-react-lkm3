interface ThemeToggleProps {
  theme: "light" | "dark";
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const nextTheme = theme === "light" ? "dark" : "light";

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={`Ganti ke tema ${nextTheme === "light" ? "terang" : "gelap"}`}
      title={`Ganti ke tema ${nextTheme === "light" ? "terang" : "gelap"}`}
    >
      <span aria-hidden="true">{theme === "light" ? "◐" : "☼"}</span>
      <span>{theme === "light" ? "Dark mode" : "Light mode"}</span>
    </button>
  );
}