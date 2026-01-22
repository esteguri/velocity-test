import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HistoryItem } from "@/types/speed-test";

interface HistoryPanelProps {
  history: HistoryItem[];
}

export function HistoryPanel({ history }: HistoryPanelProps) {
  return (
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
              <p className="text-xs text-muted-foreground">{item.provider}</p>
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
  );
}
