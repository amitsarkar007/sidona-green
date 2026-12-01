import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme, type ThemePref } from "@/lib/theme";

const opts: { v: ThemePref; label: string; Icon: typeof Sun }[] = [
  { v: "light", label: "Light theme", Icon: Sun },
  { v: "dark", label: "Dark theme", Icon: Moon },
  { v: "system", label: "Use system theme", Icon: Monitor },
];

const ThemeToggle = () => {
  const { pref, setPref } = useTheme();
  return (
    <div className="sg-theme" role="group" aria-label="Colour theme">
      {opts.map(({ v, label, Icon }) => (
        <button key={v} type="button" onClick={() => setPref(v)} aria-pressed={pref === v} aria-label={label} title={label}>
          <Icon size={17} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
};
export default ThemeToggle;
