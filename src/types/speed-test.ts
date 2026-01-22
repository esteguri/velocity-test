export type TestStatus = "idle" | "running" | "done";

export interface Metrics {
  ping: number;
  download: number;
  upload: number;
}

export interface HistoryItem {
  id: number;
  location: string;
  provider: string;
  download: number;
  upload: number;
  ping: number;
  score: string;
}

export interface StatusConfigItem {
  label: string;
  description: string;
  badge: "secondary" | "default" | "outline";
}

export const STATUS_CONFIG: Record<TestStatus, StatusConfigItem> = {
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
