import { Gauge } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function SpeedTestHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
          <Gauge className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] text-muted-foreground">
            VELOCITY
          </p>
          <p className="text-lg font-semibold">Velocity Test</p>
        </div>
      </div>
      <ThemeToggle />
    </header>
  );
}
