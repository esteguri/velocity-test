import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TestStatus } from "@/types/speed-test";

interface DashboardPanelProps {
  status: TestStatus;
}

export function DashboardPanel({ status }: DashboardPanelProps) {
  const items = [
    {
      title: "Jitter",
      value: status === "idle" ? "--" : "1.2 ms",
    },
    {
      title: "Perdida",
      value: status === "idle" ? "--" : "0.2%",
    },
    {
      title: "Buffer",
      value: status === "idle" ? "--" : "Estable",
    },
  ];

  return (
    <Card className="border-border/60 bg-card/80 shadow-xl backdrop-blur">
      <CardHeader className="space-y-2">
        <CardTitle className="text-xl">Panel principal</CardTitle>
        <p className="text-sm text-muted-foreground">
          Estado de la prueba, recomendaciones y resultado final.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between rounded-2xl border border-border/60 bg-background/80 p-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Nodo activo
            </p>
            <p className="text-lg font-semibold">Pulse MX-09</p>
            <p className="text-sm text-muted-foreground">
              Ruta prioritaria: Ciudad de Mexico - 23 ms
            </p>
          </div>
          <Badge variant="outline">Seguro</Badge>
        </div>
        <div className="grid gap-4">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-between rounded-xl border border-border/50 bg-muted/30 px-4 py-3"
            >
              <span className="text-sm text-muted-foreground">
                {item.title}
              </span>
              <span className="font-medium text-foreground">{item.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
