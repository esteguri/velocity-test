import { ArrowUpRight, Radar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TestStatus } from "@/types/speed-test";

interface SpeedTestHeroProps {
  status: TestStatus;
  onStart: () => void;
}

export function SpeedTestHero({ status, onStart }: SpeedTestHeroProps) {
  return (
    <div className="space-y-6">
      <Badge variant="secondary" className="uppercase tracking-[0.2em]">
        UI demo
      </Badge>
      <div className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Revisa la velocidad real de tu red con una experiencia moderna.
        </h1>
        <p className="text-lg text-muted-foreground">
          Velocity Test combina indicadores visuales, estados vivos y un panel de
          resultados claro para simular un speed test premium.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          size="lg"
          onClick={onStart}
          disabled={status === "running"}
          className="gap-2"
        >
          <Radar className="h-4 w-4" />
          {status === "running" ? "Analizando..." : "Iniciar prueba"}
        </Button>
        <Button size="lg" variant="secondary" className="gap-2">
          Ver historial
          <ArrowUpRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
