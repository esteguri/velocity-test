import * as React from "react";
import { HistoryItem, Metrics, TestStatus } from "@/types/speed-test";

const initialHistory: HistoryItem[] = [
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

export function useSpeedTest() {
  const [status, setStatus] = React.useState<TestStatus>("idle");
  const [progress, setProgress] = React.useState(0);
  const [metrics, setMetrics] = React.useState<Metrics>({
    ping: 0,
    download: 0,
    upload: 0,
  });
  const [history, setHistory] = React.useState<HistoryItem[]>(initialHistory);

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
        setHistory((prev) =>
          [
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
          ].slice(0, 4)
        );
      }
    }, 240);

    return () => window.clearInterval(interval);
  }, [status]);

  const handleStart = () => {
    setStatus("running");
    setProgress(6);
    setMetrics({ ping: 18, download: 140, upload: 42 });
  };

  return {
    status,
    progress,
    metrics,
    history,
    handleStart,
  };
}
