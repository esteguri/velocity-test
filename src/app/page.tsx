"use client";

import * as React from "react";
import {
  Activity,
  ArrowUpRight,
  Gauge,
  Globe,
  Radar,
  Wifi,
} from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type TestStatus = "idle" | "running" | "done";

const statusConfig: Record<
  TestStatus,
  { label: string; description: string; badge: "secondary" | "default" | "outline" }
> = {
  idle: {
    label: "Listo para medir",
    description: "Inicia una prueba demo para simular la velocidad actual.",
    badge: "secondary",
  },
  running: {
    label: "Midiendo en tiempo real",
    description: "Analizando latencia, descarga y subida en vivo.",
    badge: "default",
  },
  done: {
    label: "Prueba completada",
    description: "Resultados estimados para este entorno digital.",
    badge: "outline",
  },
};

const initialHistory = [
  {
    id: 1,
    location: "Ciudad de Mexico, MX",
    provider: "Nodo Delta",
    download: 642,
    upload: 198,
    ping: 11,
    score: "Excelente",
  },
  {
    id: 2,
    location: "Madrid, ES",
    provider: "Relay Nova",
    download: 588,
    upload: 176,
    ping: 14,
    score: "Estable",
  },
  {
    id: 3,
    location: "Bogota, CO",
    provider: "Edge Pulse",
    download: 544,
    upload: 162,
    ping: 18,
    score: "Optimo",
  },
];

export default function Home() {
  const [status, setStatus] = React.useState<TestStatus>("idle");
  const [progress, setProgress] = React.useState(0);
  const [metrics, setMetrics] = React.useState({
    ping: 0,
    download: 0,
    upload: 0,
  });
  const [history, setHistory] = React.useState(initialHistory);

  React.useEffect(() => {
    if (status !== "running") {
      return;
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current = Math.min(100, current + Math.random() * 12 + 6);
      setProgress(current);
      setMetrics({
        ping: Math.max(6, Math.round(20 - current / 10 + Math.random() * 4)),
        download: Math.round(180 + current * 4.1 + Math.random() * 18),
        upload: Math.round(40 + current * 1.6 + Math.random() * 10),
      });

      if (current >= 100) {
        window.clearInterval(interval);
        const finalMetrics = {
          ping: Math.max(6, Math.round(10 + Math.random() * 6)),
          download: Math.round(520 + Math.random() * 150),
          upload: Math.round(150 + Math.random() * 60),
        };

        setMetrics(finalMetrics);
        setProgress(100);
        setStatus("done");
        setHistory((prev) => [
          {
            id: Date.now(),
            location: "Lima, PE",
            provider: "Pulse Core",
            download: finalMetrics.download,
            upload: finalMetrics.upload,
            ping: finalMetrics.ping,
            score: "Destacado",
          },
          ...prev,
        ].slice(0, 4));
      }
    }, 240);

    return () => window.clearInterval(interval);
  }, [status]);

  const handleStart = () => {
    setStatus("running");
    setProgress(6);
    setMetrics({ ping: 18, download: 140, upload: 42 });
  };

  const displayPing = status === "idle" ? "--" : metrics.ping;
  const displayDownload = status === "idle" ? "--" : metrics.download;
  const displayUpload = status === "idle" ? "--" : metrics.upload;

  return (
    <div className="app-shell">
      <div className="absolute -top-28 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-48 w-48 rounded-full bg-chart-2/30 blur-3xl" />

      <div className="relative z-10">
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

        <main className="mx-auto grid w-full max-w-6xl gap-10 px-6 pb-16 pt-12 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-8">
            <div className="space-y-6">
              <Badge variant="secondary" className="uppercase tracking-[0.2em]">
                UI demo
              </Badge>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  Revisa la velocidad real de tu red con una experiencia moderna.
                </h1>
                <p className="text-lg text-muted-foreground">
                  Velocity Test combina indicadores visuales, estados vivos y un
                  panel de resultados claro para simular un speed test premium.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  onClick={handleStart}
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

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "Ping",
                  value: displayPing,
                  unit: "ms",
                  icon: Activity,
                },
                {
                  title: "Descarga",
                  value: displayDownload,
                  unit: "Mbps",
                  icon: Wifi,
                },
                {
                  title: "Subida",
                  value: displayUpload,
                  unit: "Mbps",
                  icon: Globe,
                },
              ].map((item) => (
                <Card
                  key={item.title}
                  className="border-border/60 bg-card/70 shadow-sm backdrop-blur"
                >
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {item.title}
                    </CardTitle>
                    <item.icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent className="flex items-end gap-2">
                    <span className="text-3xl font-semibold tracking-tight font-mono">
                      {item.value}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {item.unit}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border-border/60 bg-card/75 shadow-lg backdrop-blur">
              <CardHeader className="space-y-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Analisis de calidad</CardTitle>
                  <Badge variant={statusConfig[status].badge}>
                    {statusConfig[status].label}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {statusConfig[status].description}
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progreso</span>
                    <span className="font-semibold text-foreground">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <Progress value={progress} />
                </div>
                <Tabs defaultValue="download" className="space-y-4">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="download">Descarga</TabsTrigger>
                    <TabsTrigger value="upload">Subida</TabsTrigger>
                    <TabsTrigger value="latency">Latencia</TabsTrigger>
                  </TabsList>
                  <TabsContent value="download" className="text-sm text-muted-foreground">
                    Flujo continuo optimizado para streaming 4K, con buffers
                    adaptativos y priorizacion inteligente.
                  </TabsContent>
                  <TabsContent value="upload" className="text-sm text-muted-foreground">
                    Capacidad solida para videollamadas, backups en la nube y
                    transferencia de archivos pesados.
                  </TabsContent>
                  <TabsContent value="latency" className="text-sm text-muted-foreground">
                    Latencia estabilizada para gaming competitivo y aplicaciones
                    en tiempo real.
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </section>

          <section className="space-y-6">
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
                  {[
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
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between rounded-xl border border-border/50 bg-muted/30 px-4 py-3"
                    >
                      <span className="text-sm text-muted-foreground">
                        {item.title}
                      </span>
                      <span className="font-medium text-foreground">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/60 bg-card/70 shadow-lg backdrop-blur">
              <CardHeader>
                <CardTitle className="text-lg">Ultimos resultados</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl border border-border/50 bg-background/70 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold">{item.location}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.provider}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">
                        {item.download} / {item.upload} Mbps
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.ping} ms · {item.score}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>
        </main>
      </div>
    </div>
  );
}
