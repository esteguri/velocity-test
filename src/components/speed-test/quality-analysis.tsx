import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { STATUS_CONFIG, TestStatus } from "@/types/speed-test";

interface QualityAnalysisProps {
  status: TestStatus;
  progress: number;
}

export function QualityAnalysis({ status, progress }: QualityAnalysisProps) {
  const config = STATUS_CONFIG[status];

  return (
    <Card className="border-border/60 bg-card/75 shadow-lg backdrop-blur">
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Analisis de calidad</CardTitle>
          <Badge variant={config.badge}>{config.label}</Badge>
        </div>
        <p className="text-sm text-muted-foreground">{config.description}</p>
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
          <TabsContent
            value="download"
            className="text-sm text-muted-foreground"
          >
            Flujo continuo optimizado para streaming 4K, con buffers adaptativos
            y priorizacion inteligente.
          </TabsContent>
          <TabsContent value="upload" className="text-sm text-muted-foreground">
            Capacidad solida para videollamadas, backups en la nube y
            transferencia de archivos pesados.
          </TabsContent>
          <TabsContent
            value="latency"
            className="text-sm text-muted-foreground"
          >
            Latencia estabilizada para gaming competitivo y aplicaciones en
            tiempo real.
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
