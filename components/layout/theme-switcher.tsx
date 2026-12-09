"use client";

import { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme, type ThemePreference } from "./theme-provider";

const MODES: { id: ThemePreference; label: string; icon: typeof Sun }[] = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
];

export function ThemeSwitcher({ className }: { className?: string }) {
  const { preference, setPreference } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      role="group"
      aria-label="Color theme"
      className={cn(
        "inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--bg-canvas)] p-0.5",
        className
      )}
    >
      {MODES.map(({ id, label, icon: Icon }) => {
        const active = mounted ? preference === id : id === "light";
        return (
          <button
            key={id}
            type="button"
            aria-label={`${label} theme`}
            aria-pressed={active}
            onClick={() => setPreference(id)}
            className={cn(
              "inline-flex items-center justify-center rounded px-2 py-1 text-[11px] font-mono transition-colors",
              active
                ? "bg-[var(--bg-inverse)] text-[var(--text-on-inverse)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            )}
          >
            <Icon aria-hidden="true" className="size-3.5" />
          </button>
        );
      })}
    </div>
  );
}
