import { Activity, Globe, Wifi } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Metrics, TestStatus } from "@/types/speed-test";

interface MetricCardsProps {
  metrics: Metrics;
  status: TestStatus;
}

export function MetricCards({ metrics, status }: MetricCardsProps) {
  const displayPing = status === "idle" ? "--" : metrics.ping;
  const displayDownload = status === "idle" ? "--" : metrics.download;
  const displayUpload = status === "idle" ? "--" : metrics.upload;

  const items = [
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
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {items.map((item) => (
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
            <span className="text-sm text-muted-foreground">{item.unit}</span>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
