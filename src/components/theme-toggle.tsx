"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";

  return (
    <div className="flex items-center gap-2 rounded-full border border-border/60 bg-background/70 px-3 py-2 shadow-sm backdrop-blur">
      <Sun
        className={cn(
          "h-4 w-4 transition-colors",
          isDark ? "text-muted-foreground" : "text-foreground"
        )}
      />
      <Switch
        aria-label="Cambiar tema"
        checked={mounted ? isDark : false}
        disabled={!mounted}
        onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
      />
      <Moon
        className={cn(
          "h-4 w-4 transition-colors",
          isDark ? "text-foreground" : "text-muted-foreground"
        )}
      />
    </div>
  );
}
